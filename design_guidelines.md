# Design Guidelines: Developer Data Analytics Tool

## Design Approach
**System**: Material Design 3 with developer-tool refinements inspired by Linear's typography clarity and Vercel's restraint. This provides robust mobile patterns for data-dense interfaces while maintaining the clean aesthetic developers expect.

## Typography System
- **Headings**: Inter or SF Pro Display
  - H1: text-3xl md:text-4xl font-bold (Dashboard titles)
  - H2: text-2xl md:text-3xl font-semibold (Section headers)
  - H3: text-lg md:text-xl font-semibold (Card titles)
- **Body**: Inter or SF Pro Text
  - Default: text-sm md:text-base (Tables, descriptions)
  - Small: text-xs (Metadata, timestamps)
- **Mono**: JetBrains Mono or Fira Code for data values, JSON previews, code snippets (text-sm)

## Layout System
**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16
- Mobile padding: p-4 (containers), gap-4 (grids)
- Desktop padding: p-6 md:p-8 (containers), gap-6 (grids)
- Card spacing: p-4 md:p-6
- Section spacing: py-8 md:py-12

**Grid Structure**:
- Mobile: Single column, full-width cards with vertical stacking
- Desktop: 2-column layout (sidebar navigation + main content), 3-column dashboard cards
- Max container width: max-w-7xl mx-auto

## Core Components

### Navigation
- **Mobile**: Bottom tab bar (fixed) with 4-5 primary actions: Upload, Dashboard, Insights, Filters, Settings
- **Desktop**: Left sidebar (w-64) with collapsible sections, search bar at top
- Sticky position for mobile tab bar, fixed for desktop sidebar

### Data Upload Zone
- Large touch target (min-h-48 on mobile, min-h-64 on desktop)
- Prominent dashed border with clear drop zone indicator
- File type badges (CSV, JSON) displayed as chips
- Upload progress bar with percentage indicator

### Dashboard Cards
- Elevated cards with rounded-lg borders
- Each card contains: Icon + metric title + large number + sparkline trend
- Mobile: Full-width stacked cards with gap-4
- Desktop: grid-cols-3 with equal heights
- Include micro-animations on data load (number count-up)

### Data Table
- **Mobile-optimized**: Horizontal scroll with sticky first column, swipe gestures for row actions
- Compact row height (h-12) with text-sm
- Alternating subtle row backgrounds for scannability
- Column headers: font-semibold with sort indicators
- Maximum 4 visible columns on mobile, expandable drawer for additional data

### Visualization Charts
- Touch-friendly tooltips (larger hit areas, min 44x44px)
- Responsive chart sizing: Full-width on mobile, constrained on desktop
- Time-series line charts with area fills for trends
- Bar charts for distributions with horizontal orientation on mobile
- Legend placement: Below chart on mobile, right side on desktop

### Insight Cards
- Distinctive colored left border accent (info/warning/success states)
- Icon + headline + description + CTA button layout
- Collapsible detail sections using accordion pattern
- Mobile: Full-width, Desktop: 2-column grid

### Filter Interface
- Mobile: Bottom sheet drawer (slides up from bottom)
- Desktop: Right sidebar panel (w-80)
- Quick filter chips at top with clear-all action
- Date range picker optimized for touch
- Search with debounced autocomplete

### Empty States
- Centered layout with illustration placeholder
- Clear heading + description + primary action button
- Friendly, helpful copy encouraging first upload

## Interactive Patterns
- Touch targets: Minimum 44x44px for all tappable elements
- Pull-to-refresh on mobile dashboard
- Swipe gestures: Left swipe for delete, right swipe for details
- Loading states: Skeleton screens for data tables/charts
- Error states: Inline validation with helpful messages

## Accessibility
- Focus indicators on all interactive elements (ring-2 ring-offset-2)
- ARIA labels for icon-only buttons
- Semantic HTML: tables for data, nav for navigation
- Color-independent indicators (icons + text, not just color)
- Minimum contrast ratio 4.5:1 for text

## Icons
**Library**: Heroicons (outline for navigation, solid for actions)
- Upload: arrow-up-tray
- Insights: light-bulb
- Filters: funnel
- Charts: chart-bar, chart-line
- Actions: trash, eye, download

No images required - this is a utility-focused data tool where functionality takes precedence over visual storytelling.