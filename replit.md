# Asahi コンシェルジュ - Shopping Assistant

## Overview
An AI-powered bilingual shopping assistant for Asahi Group products. The application provides intelligent product bundle recommendations through conversational Japanese interface, targeting both B2C and B2B markets.

## Current State
MVP complete with all core features implemented:
- Age verification modal (20+ for alcohol in Japan)
- Conversational AI chat with OpenAI GPT-5 integration
- Split-screen layout: chat interface (60%) + dynamic content panel (40%)
- Product catalog with 18 Asahi products (beer, non-alcoholic, Amano Foods)
- Bundle recommendation with multi-portal pricing (Amazon, Rakuten, LOHACO)
- Dark/light theme toggle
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
1. **Asahi Concierge Persona**: Knowledgeable shopping assistant for Asahi products
2. **Use Case Support**: 
   - Personal: Home party, BBQ, gifts, home stock
   - Business: Restaurant/bar restocking, office pantry, event catering
3. **Budget-Aware Recommendations**: AI respects budget constraints
4. **Price Comparison**: Shows best prices across Amazon, Rakuten, LOHACO
5. **Bundle Cards**: Visual product bundles with images and purchase links

## Environment Variables
- `OPENAI_API_KEY` - Required for AI chat functionality

## Recent Changes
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
