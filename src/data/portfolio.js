const WHATSAPP_NUMBER = "918137059625";
const WHATSAPP_DEFAULT_MESSAGE =
  "Hi Anas! I visited your portfolio and I'm interested in your web development services. I would like to discuss a project.";

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_DEFAULT_MESSAGE
)}`;

export const CONTACT_EMAIL_USERNAME = "anasfsdeveloper";
export const CONFIGURED_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "";

export const BRAND_INFO = {
  brandName: "ANAS DEVELOPER",
  displayName: "Anas K",
  role: "Freelance Full-Stack Web Developer",
  country: "India",
  markets: ["Kerala", "India", "UAE", "International"],
  whatsappDisplay: "+91 8137059625",
  whatsappUrl: WHATSAPP_URL,
  emailUsername: CONTACT_EMAIL_USERNAME,
  emailAddress: CONFIGURED_EMAIL,
  githubRepoUrl:
    "https://github.com/GitHubs-Anas-Developer/anas-developer-portfolio",
};

export const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Case Study", href: "#elezio-case-study" },
  { label: "Contact", href: "#contact" },
];

export const SKILL_CATEGORIES = [
  {
    title: "Frontend",
    subtitle: "Responsive interfaces and modern web applications",
    skills: [
      "React.js",
      "Next.js",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend",
    subtitle: "REST APIs, business logic, and database integration",
    skills: ["Node.js", "Express.js", "REST APIs", "MongoDB", "Mongoose"],
  },
  {
    title: "Tools",
    subtitle: "Version control, API testing, media, and deployment",
    skills: ["Git", "GitHub", "Postman", "Cloudinary", "Vercel"],
  },
];

export const SERVICES = [
  {
    id: "ecommerce",
    title: "E-commerce Website Development",
    description:
      "End-to-end online stores engineered with product catalogues, cart and checkout workflows, coupon rules, and order tracking.",
    features: [
      "Customer Storefront",
      "Cart & Checkout Flow",
      "Order & Coupon Logic",
    ],
    techStack: ["Next.js", "React.js", "Node.js", "MongoDB"],
    iconName: "ShoppingBag",
  },
  {
    id: "admin-dashboard",
    title: "Custom Admin Dashboard Development",
    description:
      "Dedicated management panels for your team to control products, categories, brands, inventory levels, banners, and orders.",
    features: [
      "Product & Stock Control",
      "Order Management",
      "Role-Focused Workflows",
    ],
    techStack: ["React.js", "Next.js", "Express.js", "MongoDB"],
    iconName: "LayoutDashboard",
  },
  {
    id: "business-website",
    title: "Business Website Development",
    description:
      "High-trust company websites tailored for businesses in Kerala, India, the UAE, and international markets to convert visitors into leads.",
    features: [
      "Conversion-Focused UI",
      "SEO Foundations",
      "WhatsApp & Inquiry Integration",
    ],
    techStack: ["Next.js", "React.js", "Tailwind CSS"],
    iconName: "Building2",
  },
  {
    id: "responsive-website",
    title: "Responsive Website Development",
    description:
      "Mobile-first interfaces crafted to load fast and look sharp across smartphones, tablets, laptops, and wide monitors.",
    features: [
      "Mobile-First Layout",
      "Accessible Components",
      "Dark & Light Mode",
    ],
    techStack: ["React.js", "Tailwind CSS", "HTML5", "CSS3"],
    iconName: "Smartphone",
  },
  {
    id: "fullstack-app",
    title: "Full-Stack Web Application Development",
    description:
      "Complete custom web applications connecting interactive React/Next.js frontends with Node.js, Express.js, and MongoDB backends.",
    features: [
      "Frontend + Backend",
      "Database Modeling",
      "Production Deployment",
    ],
    techStack: ["Next.js", "Node.js", "Express.js", "MongoDB"],
    iconName: "Layers",
  },
  {
    id: "backend-api",
    title: "Backend API Development",
    description:
      "Structured REST APIs with input validation, Mongoose schemas, error handling, and media upload integration via Cloudinary.",
    features: [
      "RESTful Endpoints",
      "MongoDB & Mongoose",
      "Validation & Security",
    ],
    techStack: ["Node.js", "Express.js", "MongoDB", "Postman"],
    iconName: "Server",
  },
  {
    id: "maintenance",
    title: "Website Redesign and Maintenance",
    description:
      "Modernize outdated websites, fix bugs, improve responsiveness, and keep your production web applications running reliably.",
    features: [
      "UI Modernization",
      "Bug Fixes & Updates",
      "Performance Tuning",
    ],
    techStack: ["Next.js", "React.js", "Tailwind CSS", "Vercel"],
    iconName: "Wrench",
  },
];

export const PROJECT_BUDGETS = [
  "Under ₹15,000 / $200",
  "₹15,000 – ₹35,000 / $200 – $450",
  "₹35,000 – ₹75,000 / $450 – $900",
  "₹75,000+ / $900+",
  "Let's Discuss",
];

export const ELEZIO_PROJECT = {
  id: "elezio",
  title: "ELEZIO – Full-Stack E-commerce Platform",
  subtitle: "Main Featured Real-World Project",
  liveStoreUrl: "https://elenzo.in",
  githubUrl:
    "https://github.com/GitHubs-Anas-Developer/anas-developer-portfolio",
  role: "Full-Stack Web Developer (End-to-End Architecture, Storefront, Admin Dashboard, API & Database)",
  description:
    "A complete full-stack e-commerce platform built with a customer-facing online storefront (elenzo.in), a dedicated admin operations dashboard, and a Node.js + Express.js + MongoDB REST API.",
  customerFeatures: [
    "Online shopping storefront",
    "Product catalogue",
    "Product details",
    "Product images",
    "Shopping cart",
    "Checkout",
    "Customer accounts",
    "Orders and tracking",
    "Responsive design",
  ],
  adminFeatures: [
    "Dashboard overview",
    "Product management",
    "Category management",
    "Brand management",
    "Order management",
    "Inventory management",
    "Coupon management",
    "Banner management",
  ],
  frontendStack: ["Next.js", "React.js", "JavaScript", "Tailwind CSS"],
  backendStack: ["Node.js", "Express.js", "MongoDB", "REST API"],
};
