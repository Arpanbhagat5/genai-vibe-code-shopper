import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateChatResponse, isOpenAIConfigured } from "./openai";
import { chatRequestSchema, deliveryContextSchema, type ChatMessage } from "@shared/schema";
import { z } from "zod";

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
      
      const conversationHistory = session.messages.map((m) => ({
        role: m.role,
        content: m.content,
      }));
      conversationHistory.push({ role: "user", content: message });
      
      const aiResponse = await generateChatResponse(
        conversationHistory, 
        language, 
        session.delivery_context,
        session.current_category_intent
      );
      
      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: aiResponse.content,
        timestamp: Date.now(),
        bundle: aiResponse.bundles.length === 1 ? aiResponse.bundles[0] : undefined,
        bundles: aiResponse.bundles.length > 1 ? aiResponse.bundles : undefined,
        category_intent: aiResponse.category_intent,
      };
      
      await storage.addMessage(session_id, assistantMessage);
      
      if (aiResponse.category_intent) {
        await storage.updateCategoryIntent(session_id, aiResponse.category_intent);
      }
      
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

  app.post("/api/session/:id/delivery-context", async (req, res) => {
    try {
      const { id } = req.params;
      const parsed = deliveryContextSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid delivery context", details: parsed.error });
      }

      const session = await storage.getSession(id);
      if (!session) {
        return res.status(404).json({ error: "Session not found" });
      }

      await storage.updateDeliveryContext(id, parsed.data);
      const updatedSession = await storage.getSession(id);

      res.json({ session: updatedSession });
    } catch (error) {
      console.error("Delivery context update error:", error);
      res.status(500).json({ error: "Failed to update delivery context" });
    }
  });

  const spentAmountSchema = z.object({
    amount: z.number().positive(),
  });

  app.post("/api/session/:id/spent", async (req, res) => {
    try {
      const { id } = req.params;
      const parsed = spentAmountSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid spent amount", details: parsed.error });
      }

      const session = await storage.getSession(id);
      if (!session) {
        return res.status(404).json({ error: "Session not found" });
      }

      await storage.addSpentAmount(id, parsed.data.amount);
      const updatedSession = await storage.getSession(id);

      res.json({ session: updatedSession });
    } catch (error) {
      console.error("Spent amount update error:", error);
      res.status(500).json({ error: "Failed to update spent amount" });
    }
  });

  app.post("/api/session/:id/clear-category", async (req, res) => {
    try {
      const { id } = req.params;

      const session = await storage.getSession(id);
      if (!session) {
        return res.status(404).json({ error: "Session not found" });
      }

      await storage.updateCategoryIntent(id, undefined);
      const updatedSession = await storage.getSession(id);

      res.json({ session: updatedSession });
    } catch (error) {
      console.error("Clear category error:", error);
      res.status(500).json({ error: "Failed to clear category" });
    }
  });

  const orderMessageSchema = z.object({
    order_details: z.object({
      orderNumbers: z.array(z.object({
        portal: z.string(),
        orderNumber: z.string(),
      })),
      items: z.array(z.object({
        name: z.string(),
        portal: z.string(),
        price: z.number(),
        quantity: z.number(),
      })),
      totalPrice: z.number(),
      deliveryDate: z.string(),
      deliveryTime: z.string(),
    }),
  });

  app.post("/api/session/:id/order", async (req, res) => {
    try {
      const { id } = req.params;
      const parsed = orderMessageSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid order data", details: parsed.error });
      }

      const session = await storage.getSession(id);
      if (!session) {
        return res.status(404).json({ error: "Session not found" });
      }

      const orderMessage: ChatMessage = {
        id: `order-${Date.now()}`,
        role: "assistant",
        content: "",
        timestamp: Date.now(),
        message_type: "order",
        order_details: parsed.data.order_details,
      };

      await storage.addMessage(id, orderMessage);
      const updatedSession = await storage.getSession(id);

      res.json({ message: orderMessage, session: updatedSession });
    } catch (error) {
      console.error("Order save error:", error);
      res.status(500).json({ error: "Failed to save order" });
    }
  });

  return httpServer;
}
