# RMC Industries Website

A modern, professional static website for a Ready-Mix Concrete company operating four strategically located plants.

## Project Overview

This is a full-stack web application built with React and Express.js, showcasing RMC Industries' ready-mix concrete supply services, plant locations, product offerings, and contact information.

## Features

### Implemented Features
- **Hero Section**: Full-screen hero with company tagline, background imagery, and prominent WhatsApp CTA button
- **About Us**: Company mission, values, experience stats, and visual content showcasing operations
- **Plant Locations**: Interactive cards for all 4 RMC plant facilities with:
  - Google Maps embeds for each location
  - Capacity information (cubic meters/hour)
  - Key highlights and features
- **Products & Services**: 
  - Comprehensive concrete mix types (M10, M20, M25, M30)
  - Strength specifications and applications
  - Quality assurance process timeline
- **Contact Form**: 
  - Fully functional contact form with validation
  - Multiple contact methods (WhatsApp, Phone, Email)
  - Business hours and office location
- **Responsive Navigation**: Sticky header with smooth scroll navigation
- **Footer**: Quick links, social media, and company information
- **WhatsApp Integration**: Click-to-chat buttons with prefilled messages throughout the site
- **Responsive Design**: Fully responsive across mobile, tablet, and desktop

## Tech Stack

### Frontend
- React with TypeScript
- Tailwind CSS for styling
- Shadcn/ui component library
- Framer Motion ready (for animations)
- React Hook Form with Zod validation
- TanStack Query for data fetching
- Wouter for routing

### Backend
- Express.js server
- In-memory storage (MemStorage)
- Form submission endpoint (ready for Formspree integration)

### Design System
- Industrial color palette: Gray, Yellow (primary), White
- Modern sans-serif typography (Inter, Work Sans)
- Consistent spacing and component usage
- Accessible color contrast ratios
- Smooth transitions and hover effects

## Project Structure

```
client/
├── src/
│   ├── components/
│   │   ├── Header.tsx         # Sticky navigation header
│   │   ├── Hero.tsx           # Hero section with CTA
│   │   ├── About.tsx          # About section with stats
│   │   ├── Plants.tsx         # Plant location cards with maps
│   │   ├── Products.tsx       # Product grid and quality process
│   │   ├── Contact.tsx        # Contact form and methods
│   │   └── Footer.tsx         # Site footer
│   ├── pages/
│   │   ├── Home.tsx           # Main landing page
│   │   └── not-found.tsx      # 404 page
│   └── index.css              # Global styles and design tokens
server/
├── routes.ts                   # API routes
└── storage.ts                  # Data storage interface
shared/
└── schema.ts                   # Shared TypeScript schemas
```

## Running the Application

The application runs on port 5000 with the workflow "Start application" which executes `npm run dev`.

### Formspree Setup (Contact Form)

To enable contact form email delivery:

1. Create a free account at [https://formspree.io](https://formspree.io)
2. Create a new form and get your form ID
3. Set the environment variable `FORMSPREE_ENDPOINT` to `https://formspree.io/f/YOUR_FORM_ID`
4. The contact form will automatically forward all submissions to your email

If Formspree is not configured, form submissions will still be logged to the console for manual follow-up.

## Contact Information

The website includes multiple ways to contact RMC Industries:
- WhatsApp: +91 98765 43210 (prefilled message integration)
- Phone: +91 98765 43210
- Email: info@rmcindustries.com
- Head Office: Industrial Area, Sector 24, North Region

## Plant Locations

1. **North Plant** - 60 m³/hour capacity
2. **South Plant** - 75 m³/hour capacity (largest)
3. **East Plant** - 50 m³/hour capacity
4. **West Plant** - 65 m³/hour capacity

## Concrete Mix Types

- M10: Standard grade (10 N/mm²)
- M20: Medium grade (20 N/mm²)
- M25: High grade (25 N/mm²)
- M30: Premium grade (30 N/mm²)

## Recent Changes

**October 28, 2025**
- Initial project setup
- Complete frontend implementation with all sections
- WhatsApp integration throughout the site
- Google Maps embeds for plant locations
- Contact form with validation
- Responsive design implementation
- SEO optimization with meta tags
