# Design Brief — Non-VEG Dawat Restaurant

## Purpose
Premium luxury restaurant website showcasing non-vegetarian cuisine with cinematic 3D food animations and refined Indian fine-dining experience.

## Tone & Differentiation
Classic + Luxury restaurant aesthetic — dramatic, refined, premium. Gold glow CTAs with pulsing animations. 3D rotating tandoori chicken hero. Menu cards with dark-red borders, cream text on deep black. Minimal serif typography hierarchy. Smooth page transitions.

## Palette (OKLCH)

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| Background | 0.08 0 0 | 0.08 0 0 | Deep black surface (#0a0a0a) |
| Foreground | 0.96 0 0 | 0.96 0 0 | Cream text |
| Primary (Dark Red) | 0.42 0.18 32 | 0.42 0.18 32 | Accents, borders, menu highlights |
| Accent (Gold) | 0.68 0.2 73 | 0.68 0.2 73 | Button CTAs, highlights, glow effects |
| Card | 0.12 0 0 | 0.12 0 0 | Menu item cards |
| Border | 0.18 0.05 32 | 0.18 0.05 32 | Gold-tinted subtle dividers |
| Muted | 0.22 0 0 | 0.22 0 0 | Secondary text, disabled states |

## Typography
- Display: Fraunces (elegant serif, restaurant luxury)
- Body: DM Sans (clean, readable menu text)
- Mono: JetBrains Mono (prices, metadata)

## Shape & Spacing
- Radius: minimal (0.25rem) for formal, tailored look
- Spacing: 1.5rem hero padding, 2rem section gaps, 1rem card padding
- Density: loose (menu cards 16px apart) for premium feel

## Structural Zones

| Zone | Treatment | Notes |
|------|-----------|-------|
| Header/Nav | bg-dark-surface, border-b border-gold/20 | Golden navigation text, cream accent |
| Hero | 3D rotating food, gradient overlay | Tandoori chicken/food plate animation |
| Menu Section | Grid of dark cards, border-gold | Hover: scale-up, shadow elevation |
| CTA Buttons | bg-gold, glow-pulse animation | "Order Now" with shadow-gold-glow |
| Footer | bg-card-dark, border-t border-gold/20 | Contact info, cream text |

## Component Patterns
- Menu Cards: dark bg, gold border, cream text, 2D hover scale (105%), shadow elevation
- Buttons: gold background, cream text, glow-pulse animation on hover, smooth transitions
- Section Headers: Fraunces serif, cream text, dark-red accent underline
- Prices: JetBrains Mono, gold accent, left-aligned

## Motion & Animation
- Page fade-in: 0.6s ease-out on load
- Button hover: glow-pulse infinite 2s
- Menu card hover: scale 1.05 + shadow-elevation 0.3s smooth
- CTA buttons: animated gold buttons with box-shadow pulse effect
- Section transitions: smooth fade-in with stagger for visual rhythm

## Constraints
- No bright colors beyond gold/dark-red accents
- No soft rounded corners (max 4px for cards, 1px for inputs)
- Minimal animations to maintain elegance
- Gold used only for CTAs, highlights, borders (never background fills)

## Signature Detail
Pulsing gold glow on "Order Now" button creates anticipatory luxury — draws eye without shouting. 3D rotating food hero conveys premium presentation. Dark-red borders on menu cards evoke wine glass rims, connecting to fine-dining aesthetic.

## Accessibility
- Cream text on deep black: 16:1 contrast ratio (AA+++)
- Gold accent text on dark: 7.8:1 contrast ratio (AA)
- Focus indicators: gold ring with 3px width
- Alt text for all 3D animations and imagery
