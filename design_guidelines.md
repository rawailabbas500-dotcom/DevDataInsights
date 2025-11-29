# Design Guidelines: Presto Boba Tea Shop

## Design Approach
**Reference-Based**: Drawing inspiration from Instagram's visual grid energy, Glossier's playful minimalism, and trendy beverage brands like Dutch Bros and Gong Cha. Emphasis on bold typography, dynamic layouts, product photography hero shots, and shareable visual moments that drive social engagement.

## Typography System
- **Display**: Poppins or Quicksand (rounded, friendly sans-serif)
  - H1: text-6xl md:text-8xl font-bold tracking-tight (Hero, brand name)
  - H2: text-4xl md:text-6xl font-semibold (Section headers, drink categories)
  - H3: text-2xl md:text-3xl font-medium (Drink names)
- **Body**: Inter or DM Sans (clean, modern readability)
  - Default: text-base md:text-lg leading-relaxed (Descriptions)
  - Small: text-sm font-medium (Labels, ingredients, add-ons)
- **Accents**: All-caps labels for categories, playful italic for flavor descriptions

## Layout System
**Spacing Primitives**: Tailwind units of 2, 4, 8, 16, 24
- Section padding: py-12 md:py-24
- Content containers: max-w-6xl mx-auto px-4 md:px-8
- Card spacing: p-6 md:p-8
- Grid gaps: gap-4 md:gap-8

## Core Sections & Components

### Navigation
- Sticky header with playful logo left
- Menu links center: Drinks, Customize, Locations, Order Now
- Instagram icon + Order CTA button right
- Mobile: Slide-in menu with drink category previews

### Hero Section
- Full-viewport (min-h-screen) vibrant product photography: Close-up of signature boba drink with condensation, colorful pearls, aesthetic straw angle
- Bold, oversized brand name (H1) overlapping image edge
- Tagline: "Bubble Tea, Elevated" or similar
- Dual CTAs: "Explore Menu" (blurred background) + "Find Us"
- Animated floating boba pearls as decorative elements

### Drink Menu
- Category filter pills at top (Fruit Tea, Milk Tea, Specialty, Seasonal)
- Three-column grid layout on desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Drink cards with overhead product shots, drink name, brief flavor description, price
- Quick customization icons underneath (sweetness, ice, toppings)
- "Build Your Own" featured card with custom illustration

### Customization Builder
- Interactive section showcasing drink personalization
- Visual selector interface: Base drink image + topping overlays
- Step-by-step layout: Choose base → Select sweetness → Add toppings → Pick size
- Real-time drink visualization updating with selections
- Price calculator displaying as options change
- "Add to Order" CTA

### Instagram Gallery
- Full-width masonry grid (4 columns desktop, 2 mobile)
- Mix of customer-tagged photos and branded content
- Prominent "Tag us @prestoboba" CTA overlay
- Live Instagram feed integration showing latest posts
- Strategic use of user-generated content for authenticity

### Locations Section
- Two-column split: Map embed left, location cards right
- Each location card: Address, hours, phone, "Get Directions" link
- Store photos showing interior vibe
- "Opening Soon" badges for upcoming locations

### Story/About
- Split layout with founder photo or shop interior action shot
- Mission statement emphasizing quality ingredients, community
- Ingredient sourcing highlights (organic tea, house-made pearls)
- Awards or press features displayed as badge grid

### Footer
- Four-column layout: Quick links, Locations, Connect (social), Newsletter
- Instagram preview grid (6 recent photos)
- Email signup with playful microcopy
- Allergen info + nutritional guide links

## Interactive Patterns
- Drink cards lift on hover with subtle shadow
- Category filters slide and highlight active selection
- Customization builder shows real-time updates
- Smooth scroll navigation between sections
- Toast notifications for newsletter signup
- Image lightbox for gallery with swipe navigation

## Icons
**Library**: Heroicons (rounded style for friendliness)
- Customization: adjustments, sparkles
- Location: map-pin
- Instagram: camera
- Ice level: snowflake variants
- Sweetness: beaker/droplet
- Toppings: circle-stack

## Images
**Critical Visual Content**:
1. **Hero**: Full-width close-up of signature boba drink (condensation droplets, vibrant liquid, perfect pearl visibility, artful composition)
2. **Drink Menu**: 8-12 overhead product shots per drink, consistent styling with garnish and props
3. **Customization Builder**: Base drink images with transparent topping overlays
4. **Instagram Gallery**: 12-16 mixed customer + branded photos showing drinks in lifestyle contexts
5. **Location Photos**: 2-3 per store showing interior atmosphere and counter setup
6. **About**: Founder/team photo or behind-counter action shot

All imagery should be bright, high-contrast, shareable-quality with consistent styling. Product shots use natural light, minimal props, clean backgrounds.

## Accessibility
- Semantic structure with proper heading hierarchy
- Alt text describing drink appearances and ingredients
- Focus states: ring-2 ring-offset-2
- ARIA labels for filter buttons and interactive builders
- Form inputs with associated labels
- Minimum 4.5:1 text contrast maintained throughout