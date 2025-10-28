# Design Guidelines: Ready-Mix Concrete Company Website

## Design Approach

**Reference-Based Approach**: Drawing inspiration from modern industrial B2B websites (Caterpillar, Cemex, LafargeHolcim) combined with contemporary web design principles. The design balances professional credibility with approachable, customer-focused elements.

**Core Principle**: Industrial strength meets modern accessibility - create trust through visual professionalism while maintaining ease of contact and engagement.

## Typography System

**Font Families**:
- Primary: Inter or Work Sans (headings, navigation, CTAs)
- Secondary: System font stack (body text, forms)

**Hierarchy**:
- Hero Headline: Bold, 3xl-6xl (responsive), extra-bold weight
- Section Headings: 2xl-4xl, bold weight, tight letter spacing
- Subheadings: xl-2xl, semibold
- Body Text: base-lg, normal weight, relaxed line height
- Captions/Labels: sm-base, medium weight, uppercase with wider tracking for emphasis

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, and 24 for consistent rhythm.

**Container Strategy**:
- Full-width sections with inner max-w-7xl containers
- Content sections: max-w-6xl for optimal reading
- Asymmetric padding: py-16 to py-32 for desktop, py-12 to py-16 for mobile

**Grid Patterns**:
- Plant Cards: 4-column grid on desktop (lg:grid-cols-4), 2 on tablet (md:grid-cols-2), 1 on mobile
- Product Types: 3-column grid for concrete mix types
- About/Values: 2-column split layout for mission and visual content

## Component Library

### Navigation
- Fixed header with transparent-to-solid transition on scroll
- Logo left, navigation center/right
- Mobile: Hamburger menu with slide-in panel
- Include WhatsApp quick-access icon in header
- Sticky positioning for constant access to contact

### Hero Section
- Full-viewport height (90-100vh) with industrial concrete imagery
- Large, bold headline with company tagline overlaid
- Primary CTA: "Chat with Us on WhatsApp" button with blurred background (backdrop-blur-md)
- Secondary CTA: "View Our Plants" button
- Subtle scroll indicator animation at bottom
- Image: High-quality photo of concrete being poured at construction site or concrete mixer truck in action

### Plant Location Cards
- Card-based design with subtle shadow and border
- Each card contains: Plant name (bold heading), location pin icon with address, capacity badge (highlighted), key highlights as bullet points
- Embedded Google Maps (interactive, 16:9 aspect ratio)
- Hover effect: slight lift with increased shadow
- Background: light neutral with accent border on hover

### About Us Section
- Two-column layout: Mission/values text on left, image collage on right
- Include trust indicators: "X Years of Experience", "X Million Cubic Meters Delivered"
- Stats displayed as large numbers with labels beneath
- Professional team or facility photos in collage format

### Products & Services Grid
- Card layout for concrete mix types (M10, M20, M25, M30, etc.)
- Each card: Mix type as bold number, strength specifications, common applications
- Icon representing each mix type's typical use case
- Quality assurance process displayed as horizontal timeline with icons and descriptions

### Contact Section
- Two-column split: Form on left (60%), contact information on right (40%)
- Form fields: Clean, minimal design with floating labels
- Large, prominent submit button
- Right column: WhatsApp button (most prominent), phone and email as clickable links with icons
- Include office hours and response time expectations
- Background: subtle texture or light industrial pattern

### Footer
- Three-column layout: Company info, Quick Links, Contact details
- Social media icons (horizontal row, larger touch targets)
- Copyright and legal links at bottom
- Background: darker shade for contrast with main content

## Visual Elements

### Images

**Hero Image**: Full-width, high-impact photo of concrete pouring operation at golden hour or concrete mixer truck on construction site. Should convey scale, professionalism, and active operation.

**Plant Photos**: Individual high-quality photos of each plant facility showing batching equipment, storage silos, and operational areas. Clean, professional photography.

**About Section**: Collage of 3-4 images showing team members, quality testing, delivery trucks, and construction sites where concrete is being used.

**Background Patterns**: Subtle concrete texture or topographic patterns in light sections for depth without distraction.

### Icons
Use Font Awesome for industrial/construction relevant icons:
- Plant/factory icons for locations
- Checkmark/shield for quality assurance
- Truck for delivery
- Clock for timely service
- WhatsApp, phone, email for contact methods

### Buttons & Interactive Elements
- Primary buttons: Solid fill with medium roundedness (rounded-lg)
- Buttons on images: backdrop-blur-md with semi-transparent background
- WhatsApp buttons: Include WhatsApp green accent (#25D366) for brand recognition
- Form inputs: Border-based with focus states using accent color
- All interactive elements have clear hover/active states

### Animations
- Scroll-triggered fade-in for sections (subtle, smooth)
- Number counter animation for statistics
- Smooth scroll behavior for anchor links
- Hover lift effect on cards (transform: translateY(-4px))
- Keep animations minimal and purposeful - no excessive motion

## Accessibility & Responsiveness

- Maintain consistent form input styling throughout
- Ensure sufficient color contrast for all text
- Touch-friendly button sizes (minimum 44x44px)
- Clear focus indicators for keyboard navigation
- Alt text for all imagery describing industrial context
- Mobile-first approach with graceful desktop enhancement
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)

## Page Structure

1. **Header** (sticky navigation with WhatsApp quick access)
2. **Hero** (full-viewport with CTA buttons on blurred background)
3. **About Us** (mission, values, experience stats, plant location cards with maps)
4. **Our Plants** (4-column gallery with detailed specifications)
5. **Products & Services** (concrete types grid + quality assurance timeline)
6. **Contact** (form + multiple contact methods including WhatsApp)
7. **Footer** (comprehensive links and information)

**Design Intent**: Create a professional, trust-building experience that showcases industrial capability while making it extremely easy to initiate contact through multiple channels, with WhatsApp as the primary engagement method.