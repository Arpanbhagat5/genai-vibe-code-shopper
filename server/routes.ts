import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateChatResponse, isOpenAIConfigured } from "./openai";
import { chatRequestSchema, type ChatMessage } from "@shared/schema";
import { z } from "zod";

// Detect if user wants to modify parameters without specifying new values
function detectModificationIntent(message: string, language: "ja" | "en"): { 
  isModification: boolean; 
  type: "budget" | "headcount" | "preference" | null;
  hasValue: boolean;
} {
  const lowerMsg = message.toLowerCase();
  
  // Japanese patterns
  const jaPatterns = {
    budget: [
      /予算.*(変|上|下|増|減|変更)/,
      /(変|上|下|増|減|変更).*予算/,
      /もっと高い/,
      /もっと安い/,
      /金額.*(変|上|下)/,
    ],
    headcount: [
      /人数.*(変|増|減|変更)/,
      /(変|増|減|変更).*人数/,
      /もっと多い人/,
      /人を増やし/,
      /人を減らし/,
    ],
    preference: [
      /好み.*(変|変更)/,
      /条件.*(変|変更)/,
      /内容.*(変|変更)/,
    ],
  };
  
  // English patterns  
  const enPatterns = {
    budget: [
      /change.*budget/,
      /budget.*change/,
      /increase.*budget/,
      /decrease.*budget/,
      /raise.*budget/,
      /lower.*budget/,
      /more.*money/,
      /less.*money/,
      /higher.*budget/,
      /lower.*budget/,
    ],
    headcount: [
      /change.*(people|headcount|guests)/,
      /(people|headcount|guests).*change/,
      /more people/,
      /fewer people/,
      /increase.*(people|headcount)/,
    ],
    preference: [
      /change.*preference/,
      /change.*options/,
      /modify.*conditions/,
    ],
  };
  
  // Patterns indicating a specific value is included
  const valuePatterns = {
    ja: [
      /\d+円/,
      /\d+,\d+円/,
      /\d+人/,
      /5000|5,000|1万|10000|10,000|2万|20000|20,000|3万/,
    ],
    en: [
      /¥\d+/,
      /\d+ yen/,
      /\d+ people/,
      /5000|5,000|10000|10,000|20000|20,000/,
    ],
  };
  
  const patterns = language === "ja" ? jaPatterns : enPatterns;
  const valPatterns = valuePatterns[language];
  
  // Check if message contains a specific value
  const hasValue = valPatterns.some(p => p.test(message));
  
  // Check for modification intent by type
  for (const [type, typePatterns] of Object.entries(patterns)) {
    if (typePatterns.some(p => p.test(language === "ja" ? message : lowerMsg))) {
      return { 
        isModification: true, 
        type: type as "budget" | "headcount" | "preference",
        hasValue 
      };
    }
  }
  
  return { isModification: false, type: null, hasValue: false };
}

// Generate clarification response based on modification type
function getClarificationResponse(type: "budget" | "headcount" | "preference", language: "ja" | "en"): string {
  const responses = {
    ja: {
      budget: "かしこまりました。新しいご予算はいくらくらいをお考えですか？\n\n例えば：\n• 5,000円以内\n• 10,000円以内\n• 20,000円以内\n• 予算なし\n\nご希望をお聞かせください。",
      headcount: "かしこまりました。何人くらいを想定されていますか？\n\n例えば：\n• 2-3人\n• 4-6人\n• 7-10人\n• 10人以上\n\nご希望をお聞かせください。",
      preference: "かしこまりました。どのような変更をご希望ですか？\n\n例えば：\n• ビール中心\n• ノンアルも欲しい\n• おつまみも追加\n• バランスよく\n\nご希望をお聞かせください。",
    },
    en: {
      budget: "Of course! What's your new budget range?\n\nFor example:\n• Up to ¥5,000\n• Up to ¥10,000\n• Up to ¥20,000\n• No limit\n\nPlease let me know your preference.",
      headcount: "Of course! How many people are you planning for?\n\nFor example:\n• 2-3 people\n• 4-6 people\n• 7-10 people\n• 10+ people\n\nPlease let me know.",
      preference: "Of course! What changes would you like to make?\n\nFor example:\n• Mostly beer\n• Include non-alcoholic options\n• Add snacks\n• Balanced mix\n\nPlease let me know.",
    },
  };
  
  return responses[language][type];
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post("/api/session", async (req, res) => {
    try {
      const session = await storage.createSession();
      const products = await storage.getProducts();
      const useCaseChips = await storage.getUseCaseChips();
      
      res.json({
        session,
        products,
        useCaseChips,
      });
    } catch (error) {
      console.error("Session creation error:", error);
      res.status(500).json({ error: "Failed to create session" });
    }
  });
  
  app.get("/api/products", async (req, res) => {
    try {
      const products = await storage.getProducts();
      res.json({ products });
    } catch (error) {
      console.error("Products fetch error:", error);
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });
  
  app.get("/api/health", async (req, res) => {
    res.json({
      status: "ok",
      openai_configured: isOpenAIConfigured(),
    });
  });
  
  app.post("/api/chat", async (req, res) => {
    try {
      if (!isOpenAIConfigured()) {
        return res.status(503).json({ 
          error: "AI service is not configured. Please set OPENAI_API_KEY environment variable." 
        });
      }
      
      const parsed = chatRequestSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid request", details: parsed.error });
      }
      
      const { session_id, message, language = "ja" } = parsed.data;
      
      const session = await storage.getSession(session_id);
      if (!session) {
        return res.status(404).json({ error: "Session not found" });
      }
      
      const userMessage: ChatMessage = {
        id: `user-${Date.now()}`,
        role: "user",
        content: message,
        timestamp: Date.now(),
      };
      
      await storage.addMessage(session_id, userMessage);
      
      const products = await storage.getProducts();
      
      // Check for modification intent without specific values
      const modIntent = detectModificationIntent(message, language);
      
      if (modIntent.isModification && !modIntent.hasValue && modIntent.type) {
        // User wants to modify but didn't specify a value - return clarification
        const clarificationContent = getClarificationResponse(modIntent.type, language);
        
        const assistantMessage: ChatMessage = {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content: clarificationContent,
          timestamp: Date.now(),
        };
        
        await storage.addMessage(session_id, assistantMessage);
        const updatedSession = await storage.getSession(session_id);
        
        return res.json({
          message: assistantMessage,
          session: updatedSession,
          showFollowUpChips: modIntent.type, // Signal frontend to show chips
        });
      }
      
      const conversationHistory = session.messages.map((m) => ({
        role: m.role,
        content: m.content,
      }));
      conversationHistory.push({ role: "user", content: message });
      
      const aiResponse = await generateChatResponse(conversationHistory, products, language);
      
      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: aiResponse.content,
        timestamp: Date.now(),
        bundle: aiResponse.bundles.length === 1 ? aiResponse.bundles[0] : undefined,
        bundles: aiResponse.bundles.length > 1 ? aiResponse.bundles : undefined,
      };
      
      await storage.addMessage(session_id, assistantMessage);
      
      const updatedSession = await storage.getSession(session_id);
      
      res.json({
        message: assistantMessage,
        session: updatedSession,
      });
    } catch (error) {
      console.error("Chat error:", error);
      const errorMessage = error instanceof Error ? error.message : "Failed to process chat message";
      res.status(500).json({ error: errorMessage });
    }
  });

  return httpServer;
}
