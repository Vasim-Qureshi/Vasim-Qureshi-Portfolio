import {
  SkillGroup,
  ServiceItem,
  ExperienceItem,
  Testimonial,
  CertificateItem,
} from "@/types";

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend Development — React & Next.js",
    items: [
      { name: "React", level: 92 },
      { name: "Next.js", level: 90 },
      { name: "TypeScript", level: 82 },
      { name: "Tailwind CSS", level: 94 },
      { name: "Redux", level: 78 },
      { name: "JavaScript (ES6+)", level: 92 },
    ],
  },
  {
    category: "Backend Development — Node.js, Express & MongoDB",
    items: [
      { name: "Node.js", level: 88 },
      { name: "Express.js", level: 86 },
      { name: "MongoDB", level: 85 },
      { name: "REST APIs", level: 90 },
      { name: "JWT Auth", level: 84 },
      { name: "Cloudinary", level: 80 },
    ],
  },
  {
    category: "Development Tools, Cloud & Deployment",
    items: [
      { name: "Git & GitHub", level: 90 },
      { name: "Postman", level: 88 },
      { name: "VS Code", level: 95 },
      { name: "Figma", level: 70 },
      { name: "Vercel", level: 88 },
      { name: "Render", level: 82 },
    ],
  },
  {
    category: "AI-Assisted Development",
    items: [
      { name: "Prompt Engineering", level: 90 },
      { name: "ChatGPT", level: 92 },
      { name: "Claude", level: 92 },
      { name: "Cursor", level: 85 },
      { name: "GitHub Copilot", level: 80 },
    ],
  },
];

export const services: ServiceItem[] = [
  {
    title: "Custom Website Development Services",
    description:
      "End-to-end custom business websites and landing pages built for speed, SEO and conversion.",
    icon: "Globe",
    deliverables: ["Business websites", "Landing pages", "Responsive builds"],
  },
  {
    title: "Custom Admin Dashboard Development",
    description:
      "Custom admin dashboards and CRM systems for managing operations, inventory, and reporting.",
    icon: "LayoutDashboard",
    deliverables: ["Role-based access", "Data visualization", "CRUD workflows"],
  },
  {
    title: "AI Integration & API Development Services",
    description:
      "AI integration and REST API development — wiring AI models and third-party services directly into your product.",
    icon: "Sparkles",
    deliverables: ["OpenAI integration", "Automation workflows", "Webhooks"],
  },
  {
    title: "Website Performance Optimization & Technical SEO",
    description:
      "Technical SEO and Core Web Vitals optimization for faster load times and better search visibility.",
    icon: "Gauge",
    deliverables: ["Core Web Vitals audit", "Technical SEO", "Bug fixing"],
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "Independent Full Stack Web Developer",
    org: "Self-Employed",
    period: "Ongoing",
    summary:
      "Designing, building, and shipping production web applications end-to-end for clients and independent products.",
    points: [
      "Developed multiple real-world web applications across SaaS, business, and directory categories",
      "Built production-ready, fully responsive websites for local and client businesses",
      "Integrated third-party APIs including Google Places, Cloudinary, and OpenAI",
      "Diagnosed and fixed complex bugs across frontend and backend layers",
      "Optimized application performance and Core Web Vitals",
      "Used Git and GitHub for structured version control across every project",
      "Adopted AI-assisted development workflows to ship faster without sacrificing code quality",
    ],
  },
];

export const certificates: CertificateItem[] = [
  {
    title: "Skill Academy / Testbook — Certificate",
    issuer: "Program: Full Stack Development Career Program (ChatGPT Included)",
    year: "Program Duration: August 2024 – April 2025 | Date of Issue: 11-Jul-2025",
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Aman Sharma",
    role: "Owner, Local Fitness Business",
    quote:
      "Vasim rebuilt our site from scratch and it finally loads fast and looks credible on mobile. Bookings from the site went up within the first month.",
  },
  {
    name: "Priya Nanda",
    role: "Founder, Salon Chain",
    quote:
      "He understood exactly what a real business needed — not just a template. Clear communication and delivered on time.",
  },
  {
    name: "Rohit Malhotra",
    role: "Operations Lead, Auto Workshop",
    quote:
      "The management system he built replaced three spreadsheets we were juggling. Support after launch has been just as solid.",
  },
];
