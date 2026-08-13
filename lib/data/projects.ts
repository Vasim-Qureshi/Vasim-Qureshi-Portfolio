import { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "website-builder-saas",
    title: "Website Builder SaaS",
    description:
      "A multi-tenant drag-and-drop site builder with a live CMS and modern dashboard.",
    longDescription:
      "A SaaS platform that lets business owners assemble responsive websites from a drag-and-drop component library, publish through a built-in CMS, and manage multiple tenant sites from one authenticated dashboard.",
    features: [
      "Drag and drop components",
      "Responsive builder canvas",
      "Built-in CMS",
      "Authentication",
      "Multi-tenant architecture",
      "SEO controls per page",
      "Modern analytics dashboard",
    ],
    tech: ["Next.js", "MongoDB", "Node.js", "Tailwind CSS"],
    category: "SaaS Platform",
    image: "/images/projects/website-builder.svg",
    featured: true,
  },
  {
    slug: "google-business-directory",
    title: "Google Business Directory",
    description:
      "A location-aware business directory with category and map-based search.",
    longDescription:
      "A searchable directory of local businesses with category filters, location-based search, and an admin dashboard for managing listings and moderating submissions.",
    features: [
      "Business listings",
      "Full-text search",
      "Category browsing",
      "Location-based search",
      "SEO-optimized listing pages",
      "Admin dashboard",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB"],
    category: "Directory Platform",
    image: "/images/projects/business-directory.svg",
    featured: true,
  },
  {
    slug: "auto-workshop-management",
    title: "Auto Workshop Management System",
    description:
      "An operations platform for auto workshops covering inventory, HR, and accounts.",
    longDescription:
      "An end-to-end management system for auto repair workshops — tracking inventory, staff and mechanic workloads, job assignments, accounts, and generating operational reports for owners.",
    features: [
      "Admin dashboard",
      "Inventory tracking",
      "HR & staff management",
      "Mechanic job dashboard",
      "Accounts & billing",
      "Operational reports",
    ],
    tech: ["MERN Stack", "Express", "MongoDB", "JWT Auth"],
    category: "Business Management",
    image: "/images/projects/auto-workshop.svg",
    featured: true,
  },
  {
    slug: "travel-tourism-website",
    title: "Travel & Tourism Website",
    description:
      "A booking-ready travel site with tour packages, galleries, and inquiries.",
    longDescription:
      "A fully responsive travel and tourism website with browsable tour packages, a booking and inquiry flow, image galleries, and SEO-friendly destination pages.",
    features: [
      "Package browsing",
      "Booking flow",
      "Inquiry forms",
      "Image galleries",
      "SEO optimized pages",
      "Fully responsive",
    ],
    tech: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    category: "Business Website",
    image: "/images/projects/travel-tourism.svg",
  },
  {
    slug: "ai-automation-projects",
    title: "AI Automation Suite",
    description:
      "OpenAI-powered automation workflows including WhatsApp messaging.",
    longDescription:
      "A collection of AI-assisted automation tools built around the OpenAI API — including prompt-engineered workflows and WhatsApp automation for customer communication, wired together with third-party API integrations.",
    features: [
      "OpenAI integration",
      "Prompt engineering",
      "Workflow automation",
      "WhatsApp automation",
      "Third-party API integration",
    ],
    tech: ["Node.js", "OpenAI API", "REST APIs"],
    category: "AI & Automation",
    image: "/images/projects/ai-automation.svg",
  },
];
