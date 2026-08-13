import { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "auto-market",
    title: "AutoMarket",
    description:
      "A full-stack commercial vehicle marketplace for browsing, listing, and comparing auto inventory.",
    longDescription:
      "A marketplace platform for commercial and auto vehicles, built with a large structured dataset, dealer listings, and search/filter workflows for buyers.",
    features: ["Vehicle listings", "Search & filters", "Dealer dashboard", "Responsive UI"],
    tech: ["Next.js", "Express", "MongoDB", "Tailwind CSS"],
    category: "Marketplace",
    image: "/images/projects/auto-market.svg",
    demo: "https://auto-market-neon.vercel.app",
    featured: true,
  },
  {
    slug: "automobile-workshop-management",
    title: "Auto Workshop Management System",
    description:
      "An operations platform for auto workshops covering inventory, HR, mechanics, and accounts.",
    longDescription:
      "An end-to-end management system for auto repair workshops — tracking inventory, staff and mechanic workloads, job assignments, accounts, and operational reports.",
    features: ["Admin dashboard", "Inventory tracking", "Mechanic job dashboard", "Accounts & billing"],
    tech: ["MERN Stack", "Express", "MongoDB", "JWT Auth"],
    category: "Business Management",
    image: "/images/projects/auto-workshop.svg",
    demo: "https://automobile-workshop-management.vercel.app",
    featured: true,
  },
  {
    slug: "bookstore",
    title: "Bookstore",
    description:
      "An online bookstore with catalog browsing, cart, and checkout-ready storefront UI.",
    longDescription:
      "A full-stack e-commerce storefront for books, with category browsing, product detail pages, and a cart-driven shopping flow.",
    features: ["Product catalog", "Cart & checkout flow", "Category browsing", "Responsive storefront"],
    tech: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    category: "E-Commerce",
    image: "/images/projects/bookstore.svg",
    demo: "https://bookstore-peach-seven.vercel.app",
  },
  {
    slug: "car-spa",
    title: "Car Spa",
    description: "A booking-ready business website for a car detailing and car spa service.",
    longDescription:
      "A responsive service-business website for a car spa, with service listings, pricing, and an inquiry/booking flow for customers.",
    features: ["Service listings", "Booking / inquiry flow", "Gallery", "Fully responsive"],
    tech: ["React", "Tailwind CSS", "Node.js"],
    category: "Business Website",
    image: "/images/projects/car-spa.svg",
    demo: "https://car-spa-ruddy.vercel.app",
  },
  {
    slug: "galaxy-nova-technology",
    title: "Galaxy Nova Technology",
    description:
      "A full-stack digital agency website with security hardening, SEO infrastructure, and performance optimization.",
    longDescription:
      "A comprehensive digital agency website shipped across 15 sequential deliverables — including Helmet/JWT security hardening, CSRF protection, JSON-LD SEO schemas, sitemap and Open Graph setup, and Server Component performance tuning for Core Web Vitals.",
    features: ["Security hardening (Helmet, JWT, CSRF)", "SEO infrastructure (JSON-LD, sitemap, OG)", "Server Components & ISR", "Graceful API fallback pattern"],
    tech: ["Next.js 15", "Tailwind CSS v4", "Express", "MongoDB"],
    category: "Digital Agency",
    image: "/images/projects/galaxy-nova.svg",
    demo: "https://galaxy-nova-technology.vercel.app",
    featured: true,
  },
  {
    slug: "global-info-technology",
    title: "Global Info Technology",
    description: "A corporate frontend site built for a technology-services organization.",
    longDescription:
      "A responsive corporate/organizational frontend covering informational pages, services, and structured navigation.",
    features: ["Corporate page structure", "Responsive layout", "SEO-friendly markup"],
    tech: ["React", "Next.js", "Tailwind CSS"],
    category: "Corporate Website",
    image: "/images/projects/global-info-technology.svg",
    demo: "https://globalinfotechnology-frontend.vercel.app",
  },
  {
    slug: "google-maps-lead-finder",
    title: "Google Maps Lead Finder",
    description:
      "A MERN lead-generation tool that scores business opportunities using the Google Maps Platform.",
    longDescription:
      "A full MERN lead-generation system built around the Google Maps Platform — surfacing local businesses, scoring opportunity quality, auditing website presence, and shipping with Maps-Platform-compliant Terms and Privacy pages.",
    features: ["Opportunity scoring", "Website quality auditing", "Google Maps Platform integration", "Excel export"],
    tech: ["MERN Stack", "Google Places API", "Express", "MongoDB"],
    category: "Lead Generation",
    image: "/images/projects/google-maps-lead-finder.svg",
    demo: "https://google-maps-lead-finder-delta.vercel.app",
    featured: true,
  },
  {
    slug: "umrah-crm",
    title: "Umrah CRM",
    description: "A CRM built for managing Umrah travel operations, clients, and bookings.",
    longDescription:
      "A CRM-style platform for travel operators managing Umrah packages — tracking client records, bookings, and operational workflow in one dashboard.",
    features: ["Client record management", "Booking workflow", "Operational dashboard"],
    tech: ["MERN Stack", "Express", "MongoDB"],
    category: "CRM",
    image: "/images/projects/umrah-crm.svg",
    demo: "https://umrah-crm.vercel.app",
  },
  {
    slug: "health-medicine",
    title: "Health & Medicine",
    description: "A healthcare-focused informational and services website.",
    longDescription:
      "A responsive website built around healthcare and medicine-related content and services, with clean navigation and structured content pages.",
    features: ["Service/content pages", "Responsive layout", "SEO-friendly structure"],
    tech: ["React", "Next.js", "Tailwind CSS"],
    category: "Healthcare",
    image: "/images/projects/health-medicine.svg",
    demo: "https://health-medicine-r4np.vercel.app",
  },
  {
    slug: "landing-page-website",
    title: "Landing Page Website",
    description: "A conversion-focused marketing landing page build.",
    longDescription:
      "A fast, single-page marketing site designed around a clear conversion path — hero, value proposition, and call-to-action sections.",
    features: ["Conversion-focused layout", "Fast load performance", "Fully responsive"],
    tech: ["React", "Tailwind CSS"],
    category: "Landing Page",
    image: "/images/projects/landing-page.svg",
    demo: "https://landing-page-website-pearl.vercel.app",
  },
  {
    slug: "mystic-paradise",
    title: "Mystic Paradise",
    description: "A hospitality/resort-style brand website with an immersive visual layout.",
    longDescription:
      "A visually driven hospitality website with gallery-led sections, brand storytelling, and a responsive layout built for a resort-style experience.",
    features: ["Gallery-led sections", "Brand storytelling layout", "Fully responsive"],
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    category: "Hospitality",
    image: "/images/projects/mystic-paradise.svg",
    demo: "https://mystic-paradise.vercel.app",
  },
  {
    slug: "welfare-party-rajasthan",
    title: "Welfare Party Rajasthan",
    description: "An institutional website built for a political organization's Rajasthan chapter.",
    longDescription:
      "A structured informational website for a political organization, covering pages for the party's mission, activities, and public communication.",
    features: ["Institutional page structure", "Content-driven layout", "Responsive design"],
    tech: ["React", "Next.js", "Tailwind CSS"],
    category: "Institutional",
    image: "/images/projects/welfare-party.svg",
    demo: "https://welfare-party-rajasthan.vercel.app",
  },
  {
    slug: "wpi-rajasthan",
    title: "WPI Rajasthan",
    description: "A companion institutional site for the Rajasthan chapter's public presence.",
    longDescription:
      "A responsive informational website supporting the organization's Rajasthan-chapter communication and outreach pages.",
    features: ["Institutional page structure", "Content-driven layout", "Responsive design"],
    tech: ["React", "Next.js", "Tailwind CSS"],
    category: "Institutional",
    image: "/images/projects/wpi-rajasthan.svg",
    demo: "https://wpi-rajasthan.vercel.app",
  },
  {
    slug: "youtuber-web-app",
    title: "YouTuber Web App",
    description: "A creator-focused web app built around YouTube channel data and tools.",
    longDescription:
      "A web application for content creators, built around YouTube Data API integration to surface channel information and creator-facing tools.",
    features: ["YouTube Data API integration", "Creator-facing dashboard", "Responsive UI"],
    tech: ["React", "Node.js", "YouTube Data API"],
    category: "Creator Tools",
    image: "/images/projects/youtuber-web-app.svg",
    demo: "https://youtuber-web-app.vercel.app",
  },
];
