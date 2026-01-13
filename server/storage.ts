import type { ChatSession, ChatMessage, Product } from "@shared/schema";
import { products, useCaseChips } from "./data/products";
import { randomUUID } from "crypto";

export interface IStorage {
  createSession(): Promise<ChatSession>;
  getSession(id: string): Promise<ChatSession | undefined>;
  addMessage(sessionId: string, message: ChatMessage): Promise<void>;
  getProducts(): Promise<Product[]>;
  getUseCaseChips(): Promise<typeof useCaseChips>;
}

export class MemStorage implements IStorage {
  private sessions: Map<string, ChatSession>;

  constructor() {
    this.sessions = new Map();
  }

  async createSession(): Promise<ChatSession> {
    const id = randomUUID();
    const welcomeMessage: ChatMessage = {
      id: `welcome-${id}`,
      role: "assistant",
      content: "こんにちは！アサヒコンシェルジュです。パーティーの準備、ビジネス用の在庫補充、ギフト選びなど、アサヒグループ製品に関することならなんでもお気軽にご相談ください。\n\nどのようなことでお手伝いしましょうか？",
      timestamp: Date.now(),
    };

    const session: ChatSession = {
      id,
      messages: [welcomeMessage],
      created_at: Date.now(),
      age_verified: true,
      user_context: {},
    };
    
    this.sessions.set(id, session);
    return session;
  }

  async getSession(id: string): Promise<ChatSession | undefined> {
    return this.sessions.get(id);
  }

  async addMessage(sessionId: string, message: ChatMessage): Promise<void> {
    const session = this.sessions.get(sessionId);
    if (session) {
      session.messages.push(message);
    }
  }

  async getProducts(): Promise<Product[]> {
    return products;
  }

  async getUseCaseChips(): Promise<typeof useCaseChips> {
    return useCaseChips;
  }
}

export const storage = new MemStorage();
