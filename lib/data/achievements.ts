export interface AchievementGroup {
  title: string;
  icon: string;
  points: string[];
}

export const achievementGroups: AchievementGroup[] = [
  {
    title: "Full-Stack Engineering",
    icon: "Code2",
    points: [
      "Developed and planned multiple real-world web applications using the MERN Stack (MongoDB, Express.js, React.js, Node.js), Vite, Tailwind CSS, and Next.js.",
      "Built practical understanding of full-stack application architecture, including REST APIs, authentication, authorization, role-based access, CRUD operations, database integration, file uploads, and third-party API integrations.",
    ],
  },
  {
    title: "SEO & Web Architecture",
    icon: "SearchCheck",
    points: [
      "Developed SEO-focused websites using Next.js, including metadata, canonical URLs, sitemap.xml, robots.txt, and structured data/JSON-LD concepts.",
    ],
  },
  {
    title: "Product & Workflow Design",
    icon: "LayoutGrid",
    points: [
      "Designed application workflows and dashboards for multiple business domains, including automotive, e-commerce, travel, hospitality, SaaS, and business-management systems.",
      "Planned complex role-based applications with workflows for Admin, Client, Developer, Seller, Buyer, Manager, Accountant, HR, Mechanic, and other business users.",
      "Designed concepts for multi-tenant SaaS platforms, including admin/client/developer dashboards, subscription packages, project assignment, proposal management, developer wallets, and payment workflows.",
    ],
  },
  {
    title: "Integrations & Real-Time Systems",
    icon: "Plug",
    points: [
      "Integrated and explored third-party technologies including Cloudinary, Razorpay, Paytm, Google APIs, YouTube Data API, WhatsApp APIs, OpenAI, n8n, and email services.",
      "Developed knowledge of real-time and scalable application architecture using WebSocket, Socket.IO, Redis, Redis Pub/Sub, and Kafka.",
    ],
  },
  {
    title: "DevOps & Deployment",
    icon: "Server",
    points: [
      "Gained practical deployment and DevOps experience with Vercel, Render, Hostinger, AWS, Docker, GitHub, GitHub Actions, and cloud-based architectures.",
      "Diagnosed and resolved real-world development issues involving CORS, API authentication, MongoDB ObjectId errors, Vercel filesystem limitations, Tailwind CSS, Cloudinary uploads, npm configuration, and deployment environments.",
    ],
  },
  {
    title: "Git & Project Management",
    icon: "GitBranch",
    points: [
      "Applied structured Git and GitHub workflows, including feature branches, conventional commits, bug fixes, testing, documentation, refactoring, and CI/CD concepts.",
      "Developed project-management skills through requirements analysis, feature breakdown, workflow planning, task organization, QA/testing planning, deployment planning, and project documentation.",
    ],
  },
  {
    title: "AI Automation & Product Thinking",
    icon: "Sparkles",
    points: [
      "Explored AI automation and business process automation using OpenAI, n8n, WhatsApp automation, CRM workflows, lead-generation systems, and AI-powered sales workflows.",
      "Planned technical solutions by converting business requirements into application modules, user roles, workflows, database structures, APIs, dashboards, and implementation tasks.",
      "Developed a product-oriented approach by evaluating SaaS ideas, pricing models, business workflows, team structures, client requirements, and technical feasibility.",
    ],
  },
  {
    title: "Continuous Growth",
    icon: "TrendingUp",
    points: [
      "Continuously improved practical development skills through hands-on projects, debugging, architecture research, documentation, and AI-assisted development.",
    ],
  },
];
