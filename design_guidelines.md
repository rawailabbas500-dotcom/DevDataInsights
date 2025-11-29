# Design Guidelines: Modern Restaurant Website

## Design Approach
**Reference-Based**: Drawing from high-end hospitality (Eleven Madison Park, Noma) and boutique hotel aesthetics, combined with Airbnb Experiences' booking clarity. Emphasis on large-format food photography, generous whitespace, and refined typography that conveys sophistication.

## Typography System
- **Display**: Playfair Display or Cormorant Garamond (serif for elegance)
  - H1: text-5xl md:text-7xl font-normal tracking-tight (Hero headlines)
  - H2: text-3xl md:text-5xl font-light (Section headers)
  - H3: text-xl md:text-2xl font-normal (Menu categories)
- **Body**: Inter or Montserrat (clean sans-serif)
  - Default: text-base md:text-lg leading-relaxed (Descriptions)
  - Small: text-sm (Metadata, hours, details)
- **Accents**: Italicized serif for special menu items, awards

## Layout System
**Spacing Primitives**: Tailwind units of 4, 8, 12, 16, 24, 32
- Section padding: py-16 md:py-24 lg:py-32
- Content containers: max-w-7xl mx-auto px-6 md:px-8
- Card spacing: p-8 md:p-12
- Grid gaps: gap-8 md:gap-12

## Core Sections & Components

### Navigation
- Transparent overlay on hero, transitions to solid on scroll
- Logo left, navigation links center (Menu, Reservations, Gallery, About, Contact)
- Reservation CTA button right (blurred background when over hero image)
- Mobile: Hamburger menu with full-screen overlay

### Hero Section
- Full-viewport height (min-h-screen) with parallax scroll effect
- Large hero image: Signature dish or elegant dining room ambiance
- Centered typography: Restaurant name (H1) + tagline + primary CTA
- CTAs with backdrop-blur-md bg-white/10 treatment
- Subtle scroll indicator at bottom

### Menu Display
- Section with category tabs or vertical navigation
- Two-column grid layout: Item name + description left, price right
- Categories as H3 headers with decorative divider lines
- Featured dishes: Larger cards with food photography (grid-cols-1 md:grid-cols-2)
- Dietary badges (GF, V, VG) as small pills
- PDF download link for full menu

### Reservation Section
- Integrated booking form (Date picker, time slots, party size, special requests)
- Two-column: Form left, restaurant information right (hours, phone, policies)
- Availability calendar with touch-friendly date selection
- Form validation with inline error messaging
- Success confirmation with booking details

### Gallery
- Masonry grid layout (3-4 columns desktop, 2 mobile)
- Mix of food photography, interior shots, team at work
- Lightbox modal on image click with navigation arrows
- Images: 8-12 curated photos showcasing atmosphere and cuisine

### About/Story Section
- Split layout: Chef photo/kitchen action left, narrative text right
- Awards and recognition badges displayed as grid
- Press quotes with publication logos
- Optional: Video background of kitchen activity (muted autoplay)

### Location & Contact
- Two-column: Embedded map left, contact details right
- Address, phone, email, hours clearly formatted
- Social media links (Instagram, Facebook prominent for food photos)
- Parking and transit directions

### Footer
- Three-column: Quick links, Hours, Newsletter signup
- Social proof: Instagram feed preview (4 recent photos)
- Copyright, privacy policy, accessibility statement

## Interactive Patterns
- Smooth scroll between sections (scroll-behavior: smooth)
- Hover states on menu items reveal full descriptions
- Image zoom on hover in gallery
- Form fields with floating labels
- Loading states for reservation form submission
- Toast notifications for form success/errors

## Icons
**Library**: Heroicons (outline style for sophistication)
- Reservations: calendar
- Location: map-pin
- Phone: phone
- Menu: document-text
- Instagram: camera
- Awards: star

## Images
**Critical photographic content**:
1. **Hero**: Full-width hero image of signature dish with elegant plating or atmospheric dining room (high-resolution, professionally shot)
2. **Menu Featured Items**: 4-6 hero dishes with professional food photography
3. **Gallery**: 10-12 images mixing food close-ups, dining room ambiance, chef portraits, wine cellar
4. **About**: Chef portrait and kitchen action shots
5. **Footer Instagram**: 4 recent social media food photos

All images should be high-quality, professionally lit, with consistent warm tones suggesting ambiance and appetite appeal.

## Accessibility
- Semantic HTML throughout (nav, main, section, article)
- Alt text for all food and atmosphere photography
- Focus indicators: ring-2 ring-offset-4
- ARIA labels for icon-only elements
- Form labels properly associated with inputs
- Minimum 4.5:1 contrast for all text