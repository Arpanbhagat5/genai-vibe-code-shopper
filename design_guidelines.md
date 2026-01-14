# GenAI Concierge Shopping Assistant - Design Guidelines

## Design Approach
**System-Based with Japanese E-commerce Influence**: Drawing from Material Design's clarity combined with patterns from Rakuten and Lohaco for familiar Japanese shopping experiences. Focus on functional elegance that builds trust while maintaining conversational warmth.

## Core Layout Architecture

### Split-Screen Structure
- **Desktop (lg+)**: Fixed 60/40 split - chat interface occupies left 60%, dynamic content panel right 40%
- **Tablet (md)**: Collapsible panels - chat primary, swipeable content drawer
- **Mobile**: Single column, tabbed navigation between chat and products

### Spacing System
Use Tailwind units: 2, 3, 4, 6, 8, 12, 16 for consistent rhythm
- Component padding: p-4 to p-6
- Section spacing: py-8 to py-12
- Card gaps: gap-4 to gap-6

## Typography

**Primary Font**: Noto Sans JP (Google Fonts) - exceptional Japanese character rendering
- Headlines: 600-700 weight, 1.75rem to 2.5rem
- Body: 400 weight, 1rem (Japanese needs slightly larger base)
- Labels: 500 weight, 0.875rem
- Prices: 600-700 weight, 1.25rem to 1.5rem

**Secondary Font**: Inter (Latin characters, UI elements)
- Buttons, tags, system messages: 500 weight

## Component Library

### Chat Interface
**Message Bubbles**:
- User messages: Aligned right, rounded-2xl, p-4, max-w-[80%]
- AI messages: Aligned left, rounded-2xl, p-4, max-w-[85%]
- Typing indicator: Animated dots, subtle pulse

**Input Area**:
- Bottom-fixed, backdrop-blur-lg with border-t
- Large textarea (min-h-[80px]), rounded-xl
- Send button: Icon-based, prominent placement
- Character count for long messages (Japanese can be verbose)

### Product Cards
**Bundle Preview Cards**:
- Horizontal layout: Product image (96px × 96px) + details + pricing
- Stacked on mobile: Full-width image → details → pricing
- Includes: Product name (Japanese), quantity, price per portal
- Hover: Subtle lift (translate-y-1), shadow enhancement

**Pricing Comparison**:
- Grid display: 3 columns for Amazon/Rakuten/Lohaco
- Highlight best price with subtle accent border
- Show portal logos (use Font Awesome or placeholder icons)

### Interactive Elements
**Use Case Chips**:
- Pill-shaped buttons (rounded-full, px-4, py-2)
- Horizontal scroll container on mobile
- Icons + Japanese text (e.g., 🎉 ホームパーティー)
- Active state: Filled background

**Age Verification Modal**:
- Centered overlay with backdrop blur
- Clear warning icon
- Large "20歳以上ですか？" heading
- Two-button choice: はい (proceed) / いいえ (exit)

### Dynamic Content Panel
**Rotating Content Sections**:
- Product showcase carousel (auto-rotate every 6s)
- Trending use cases (grid of 2×2 chips)
- Asahi lifestyle imagery with overlay text
- Promotional banners (seasonal sales)

**Bundle Summary Card**:
- Fixed position during conversation
- Total price with breakdown
- "Add to cart" CTAs for each portal
- Collapsible details (product quantities)

## Visual Treatment

### Imagery Strategy
**Product Images**:
- High-quality photos on white/transparent backgrounds
- Consistent aspect ratio (1:1 for thumbnails, 4:3 for showcases)
- Show actual Asahi beer cans, Amano Foods packaging
- Use placeholder images with brand colors for demo

**Background Elements**:
- Chat area: Clean white/light neutral
- Content panel: Very subtle gradient or pattern
- Hero section (initial load): Asahi brand imagery with welcoming message

**Lifestyle Photography**:
- Contextual imagery in content panel (parties, meals, casual gatherings)
- Warm, inviting color grading
- People enjoying Asahi products naturally

### Animation Principles
**Micro-interactions Only**:
- Message fade-in on send/receive (200ms)
- Card hover lift (150ms ease-out)
- Chip selection scale (100ms)
- Bundle preview slide-in (300ms when generated)
- NO auto-playing animations, NO distracting effects

### Accessibility
- Japanese text minimum 16px (better readability)
- High contrast for pricing information
- Clear focus states for keyboard navigation
- Screen reader labels for all interactive elements
- RTL-aware layout (though Japanese is LTR)

## Responsive Behavior
- **Desktop**: Full split-screen, persistent content panel
- **1024px and below**: Content panel becomes slide-out drawer
- **768px and below**: Single column, tabbed interface
- **Mobile**: Touch-optimized chat bubbles, larger tap targets (min 44px)