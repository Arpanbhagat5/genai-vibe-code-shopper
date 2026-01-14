import { z } from "zod";

// Product Offer Schema (per portal)
export const productOfferSchema = z.object({
  url: z.string(),
  price_jpy: z.number(),
  asin: z.string().optional(),
});

export type ProductOffer = z.infer<typeof productOfferSchema>;

// Product Schema (for static ads catalog)
export const productSchema = z.object({
  asahi_id: z.string(),
  name_ja: z.string(),
  name_en: z.string().optional(),
  tags: z.array(z.string()),
  image_url: z.string().optional(),
  offers: z.object({
    amazon: productOfferSchema.optional(),
    rakuten: productOfferSchema.optional(),
    lohaco: productOfferSchema.optional(),
  }),
});

export type Product = z.infer<typeof productSchema>;

// External Product Schema (for GPT-generated recommendations)
export const externalProductSchema = z.object({
  name: z.string(),
  name_en: z.string().optional(),
  description: z.string().optional(),
  brand: z.string().optional(),
  image_url: z.string().optional(),
  portal: z.enum(["amazon", "rakuten"]),
  portal_url: z.string(),
  price: z.number(),
  quantity_info: z.string().optional(),
});

export type ExternalProduct = z.infer<typeof externalProductSchema>;

// Bundle Item Schema (supports both static and external products)
export const bundleItemSchema = z.object({
  product: productSchema.optional(),
  external_product: externalProductSchema.optional(),
  quantity: z.number(),
  portal: z.enum(["amazon", "rakuten", "lohaco"]),
  price: z.number(),
});

export type BundleItem = z.infer<typeof bundleItemSchema>;

// Bundle Schema
export const bundleSchema = z.object({
  id: z.string(),
  items: z.array(bundleItemSchema),
  total_price: z.number(),
  savings: z.number().optional(),
  occasion: z.string().optional(),
  tag: z.string().optional(),
  reason: z.string().optional(),
});

export type Bundle = z.infer<typeof bundleSchema>;

// Category Intent Schema (detected from user request)
export const categoryIntentSchema = z.enum(["beer", "soft_drink", "low_alc", "mixed", "snacks"]);
export type CategoryIntent = z.infer<typeof categoryIntentSchema>;

// Order Details Schema (for order messages in chat)
export const orderDetailsSchema = z.object({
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
});

export type OrderDetails = z.infer<typeof orderDetailsSchema>;

// Chat Message Schema
export const chatMessageSchema = z.object({
  id: z.string(),
  role: z.enum(["user", "assistant"]),
  content: z.string(),
  timestamp: z.number(),
  bundle: bundleSchema.optional(),
  bundles: z.array(bundleSchema).optional(),
  category_intent: categoryIntentSchema.optional(),
  message_type: z.enum(["text", "order"]).optional(),
  order_details: orderDetailsSchema.optional(),
});

export type ChatMessage = z.infer<typeof chatMessageSchema>;

// Delivery Context Schema (persisted for continuity)
export const deliveryContextSchema = z.object({
  date: z.string().optional(),
  time: z.string().optional(),
  occasion: z.string().optional(),
  guest_count: z.number().optional(),
  budget: z.number().optional(),
  spent_amount: z.number().optional(),
});

export type DeliveryContext = z.infer<typeof deliveryContextSchema>;

// Chat Session Schema
export const chatSessionSchema = z.object({
  id: z.string(),
  messages: z.array(chatMessageSchema),
  created_at: z.number(),
  age_verified: z.boolean(),
  user_context: z.object({
    use_case: z.enum(["personal", "business"]).optional(),
    occasion: z.string().optional(),
    guest_count: z.number().optional(),
    budget: z.number().optional(),
    preferences: z.array(z.string()).optional(),
  }).optional(),
  delivery_context: deliveryContextSchema.optional(),
  current_category_intent: categoryIntentSchema.optional(),
});

export type ChatSession = z.infer<typeof chatSessionSchema>;

// Use Case Chip Schema
export const useCaseChipSchema = z.object({
  id: z.string(),
  label_ja: z.string(),
  label_en: z.string(),
  icon: z.string(),
  category: z.enum(["personal", "business"]),
});

export type UseCaseChip = z.infer<typeof useCaseChipSchema>;

// API Request/Response Schemas
export const chatRequestSchema = z.object({
  session_id: z.string(),
  message: z.string(),
  language: z.enum(["ja", "en"]).optional(),
});

export type ChatRequest = z.infer<typeof chatRequestSchema>;

export const chatResponseSchema = z.object({
  message: chatMessageSchema,
  session: chatSessionSchema,
});

export type ChatResponse = z.infer<typeof chatResponseSchema>;

// Product Catalog Response
export const productCatalogSchema = z.object({
  products: z.array(productSchema),
});

export type ProductCatalog = z.infer<typeof productCatalogSchema>;
