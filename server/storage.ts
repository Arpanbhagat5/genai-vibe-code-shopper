import type { ChatSession, ChatMessage, Product, DeliveryContext, CategoryIntent } from "@shared/schema";
import { products, useCaseChips } from "./data/products";
import { randomUUID } from "crypto";

export interface IStorage {
  createSession(): Promise<ChatSession>;
  getSession(id: string): Promise<ChatSession | undefined>;
  addMessage(sessionId: string, message: ChatMessage): Promise<void>;
  updateDeliveryContext(sessionId: string, deliveryContext: DeliveryContext): Promise<void>;
  addSpentAmount(sessionId: string, amount: number): Promise<void>;
  updateCategoryIntent(sessionId: string, intent: CategoryIntent | undefined): Promise<void>;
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

    const session: ChatSession = {
      id,
      messages: [],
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

  async updateDeliveryContext(sessionId: string, deliveryContext: DeliveryContext): Promise<void> {
    const session = this.sessions.get(sessionId);
    if (session) {
      session.delivery_context = deliveryContext;
    }
  }

  async addSpentAmount(sessionId: string, amount: number): Promise<void> {
    const session = this.sessions.get(sessionId);
    if (session) {
      if (!session.delivery_context) {
        session.delivery_context = {};
      }
      const currentSpent = session.delivery_context.spent_amount || 0;
      session.delivery_context.spent_amount = currentSpent + amount;
    }
  }

  async updateCategoryIntent(sessionId: string, intent: CategoryIntent | undefined): Promise<void> {
    const session = this.sessions.get(sessionId);
    if (session) {
      session.current_category_intent = intent;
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
