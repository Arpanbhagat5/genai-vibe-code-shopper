# Agentic Shopping Concierge - Demo

## Overview
An AI-powered agentic shopping assistant demo showcasing intelligent commerce capabilities, using Asahi Group products as the compelling use case. The system demonstrates end-to-end agentic shopping flow from conversational needs discovery through bundle recommendations to mock order placement.

## Current State
Full agentic commerce demo with complete ordering flow:
- Contextual age verification (triggers only when user mentions alcohol-related keywords)
- Conversational AI chat with OpenAI GPT-5 integration
- Split-screen layout: chat interface (60%) + dynamic content panel (40%)
- Product catalog with 18 Asahi products (beer, non-alcoholic, Amano Foods)
- Bundle recommendation with multi-portal pricing (Amazon, Rakuten, LOHACO)
- **Bundle selection flow**: User clicks bundle → Delivery scheduling → Order placement
- **DeliveryFlow component**: Date and time slot selection for delivery
- **OrderReceipt component**: Shows order confirmation with multi-portal order numbers
- Dark/light theme toggle with bilingual UI switching (Japanese/English)
- Responsive design for mobile/tablet/desktop

## Tech Stack
- **Frontend**: React 18, TypeScript, Tailwind CSS, Shadcn UI
- **Backend**: Express.js, TypeScript, OpenAI API
- **State Management**: TanStack Query
- **Routing**: Wouter
- **Styling**: Tailwind CSS with custom design system

## Project Structure
```
├── client/src/
│   ├── components/          # Reusable UI components
│   │   ├── AgeVerificationModal.tsx
│   │   ├── BundleCard.tsx
│   │   ├── ChatInput.tsx
│   │   ├── ChatMessage.tsx
│   │   ├── DynamicContentPanel.tsx
│   │   ├── ProductShowcase.tsx
│   │   ├── ThemeToggle.tsx
│   │   ├── DeliveryFlow.tsx      # Delivery date/time selection
│   │   ├── OrderReceipt.tsx      # Order confirmation display
│   │   ├── OrderHistory.tsx      # Order history with localStorage persistence
│   │   └── UseCaseChips.tsx
│   ├── pages/
│   │   └── Home.tsx         # Main application page
│   ├── hooks/
│   │   └── useTheme.ts      # Theme management
│   └── lib/
│       └── queryClient.ts   # API client
├── server/
│   ├── data/
│   │   └── products.ts      # Product catalog data
│   ├── openai.ts            # OpenAI integration & prompts
│   ├── routes.ts            # API endpoints
│   └── storage.ts           # In-memory storage
└── shared/
    └── schema.ts            # TypeScript types & Zod schemas
```

## API Endpoints
- `POST /api/session` - Create new chat session
- `GET /api/products` - Get product catalog
- `POST /api/chat` - Send message and get AI response

## Key Features
1. **Agentic Shopping Flow**: End-to-end ordering from conversation to order placement
2. **Contextual Age Verification**: Triggers only when alcohol-related keywords detected
3. **Use Case Support**: 
   - Personal: Home party, BBQ, gifts, home stock
   - Business: Restaurant/bar restocking, office pantry, event catering
4. **Budget-Aware Recommendations**: AI respects budget constraints
5. **Price Comparison**: Shows best prices across Amazon, Rakuten, LOHACO
6. **Bundle Selection**: Click bundle to enter ordering flow
7. **Delivery Scheduling**: Select date and time slot for delivery
8. **Order Confirmation**: Multi-portal order numbers with receipt display
9. **Order History**: localStorage-persisted history (max 10 orders) with expandable details
10. **Bilingual UI**: Complete Japanese/English language switching

## Environment Variables
- `OPENAI_API_KEY` - Required for AI chat functionality

## Recent Changes
- January 14, 2026: LLM behavior improvements
  - Context memory rules: AI reuses confirmed filters (budget, guest count, occasion), only asks for missing info
  - Category-strict rules: Current intent (beer vs soft drink) respected, no mixing unless explicitly requested
  - Budget tracking: Spent amount tracked per session, remaining budget calculated and shown to user
  - Multi-bundle generation: 2-3 themed bundles per response (人気No.1, コスパ最適, プレミアム)
  - Fair brand selection: No Asahi bias, natural popularity-based recommendations
  - Bundle explanations: Each bundle includes 1-2 line reason explaining selection logic
  - Updated persona card: Neutral Gen Z bio (freelancer, TikTok/Instagram user) instead of explicit demo scenario

- January 13, 2026: Order history feature
  - Added OrderHistory component with localStorage persistence
  - Orders auto-save on placement (max 10 retained)
  - Collapsible UI in right panel with expandable order details
  - Clear history button with bilingual support

- January 13, 2026: Complete ordering flow implementation
  - Added BundleCard selection with "このセットを選ぶ" button
  - Created DeliveryFlow component for date/time slot selection
  - Created OrderReceipt component with multi-portal order confirmation
  - Mock order placement generates unique order numbers per portal
  - Contextual age verification based on alcohol keyword detection

- January 13, 2026: Add-to-cart & link fixes
  - Amazon cart button now only shows when ALL items in bundle have ASINs (prevents partial cart additions)
  - Updated 6 key products with stable Rakuten/LOHACO product URLs (replaced volatile search URLs)
  - Promotional cards made clickable with PR badges and external link icons

- January 13, 2026: Multi-product bundles & Amazon cart integration
  - AI now enforces 2-4 products per bundle (no single-product recommendations)
  - Added "まとめて購入" (Buy Together) button with Amazon cart pre-fill
  - Backend validation rejects bundles with less than 2 items
  - Bundle cards show item count and total price prominently
  - AI-generated product images for all 18 catalog items

- January 13, 2026: Initial MVP implementation
  - Created conversational AI chat interface
  - Implemented product catalog with 18 Asahi products
  - Added bundle recommendation system
  - Built split-screen responsive layout
  - Added age verification for alcohol products

## User Preferences
- Primary language: Japanese
- Target market: Japan (B2C and light B2B)
- Design: Clean, modern Japanese e-commerce aesthetic
