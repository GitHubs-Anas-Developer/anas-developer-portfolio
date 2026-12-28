const WHATSAPP_NUMBER = "918137059625";
const WHATSAPP_DEFAULT_MESSAGE =
  "Hi Anas! I visited your portfolio and I'm interested in your web development services. I would like to discuss a project.";

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_DEFAULT_MESSAGE
)}`;

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  "https://anas-developer-portfolio-sigma.vercel.app";

export const CONTACT_EMAIL_USERNAME = "anasfsdeveloper";
export const CONFIGURED_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "";

export const BRAND_INFO = {
  brandName: "ANAS DEVELOPER",
  displayName: "Anas",
  role: "Freelance Full Stack Web Developer",
  country: "India",
  markets: ["Kerala", "India", "UAE", "International"],
  whatsappDisplay: "+91 8137059625",
  whatsappUrl: WHATSAPP_URL,
  emailUsername: CONTACT_EMAIL_USERNAME,
  emailAddress: CONFIGURED_EMAIL,
  githubProfileUrl: "https://github.com/GitHubs-Anas-Developer",
  githubRepoUrl:
    "https://github.com/GitHubs-Anas-Developer/anas-developer-portfolio",
};

export const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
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

export const PROJECTS = [
  {
    id: "elezio",
    number: "01",
    category: "Full Stack E-commerce",
    status: "Completed",
    title: "ELEZIO – Full-Stack E-commerce Platform",
    shortDescription:
      "A complete full-stack e-commerce platform featuring a live customer storefront (elenzo.in), a dedicated admin operations dashboard, and a Node.js + Express.js + MongoDB REST API.",
    liveUrl: "https://elenzo.in",
    githubUrl: "https://github.com/GitHubs-Anas-Developer",
    role: "Full Stack Web Developer (Storefront, Admin Dashboard, REST API & MongoDB Schema)",
    techStack: [
      "Next.js",
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    keyFeatures: [
      "Customer storefront with product catalogue, details & images",
      "Shopping cart, checkout, customer accounts & order tracking",
      "Admin dashboard with product, category & brand management",
      "Inventory, order, coupon & banner management",
    ],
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
      "Dashboard & Analytics & Reports",
      "Orders, Shipping, Payments, Returns & Refunds",
      "Products, Categories, Subcategories, Brands & Inventory",
      "Coupons, Banners, Product Videos, Reviews & Newsletter",
      "Customers, Notifications & Settings",
    ],
    adminModuleGroups: [
      {
        group: "Overview",
        description: "Store health summary and sales performance reporting.",
        modules: [
          {
            name: "Dashboard",
            purpose: "Centralized store overview and quick operational navigation.",
            iconName: "LayoutDashboard",
          },
          {
            name: "Analytics & Reports",
            purpose: "Track store trends, order activity, and product insights.",
            iconName: "BarChart3",
          },
        ],
      },
      {
        group: "Sales & Fulfillment",
        description: "End-to-end order lifecycle from payment to returns.",
        modules: [
          {
            name: "Orders",
            purpose: "Review customer orders and update fulfillment status.",
            iconName: "ShoppingBag",
          },
          {
            name: "Shipping & Tracking",
            purpose: "Manage dispatch workflows and shipment tracking updates.",
            iconName: "Truck",
          },
          {
            name: "Payments",
            purpose: "Monitor transaction records and payment statuses.",
            iconName: "CreditCard",
          },
          {
            name: "Returns",
            purpose: "Process and review customer return requests.",
            iconName: "RotateCcw",
          },
          {
            name: "Refunds",
            purpose: "Track and manage customer refund workflows.",
            iconName: "Receipt",
          },
        ],
      },
      {
        group: "Catalog & Stock",
        description: "Structured product hierarchy and stock control.",
        modules: [
          {
            name: "Products",
            purpose: "Create, edit, and manage storefront product listings.",
            iconName: "Package",
          },
          {
            name: "Categories",
            purpose: "Organize top-level product categories for navigation.",
            iconName: "FolderTree",
          },
          {
            name: "Subcategories",
            purpose: "Refine catalog filtering with nested subcategories.",
            iconName: "Layers",
          },
          {
            name: "Brands",
            purpose: "Manage product brands and brand-level filtering.",
            iconName: "Tag",
          },
          {
            name: "Inventory",
            purpose: "Monitor stock availability and update inventory counts.",
            iconName: "Boxes",
          },
        ],
      },
      {
        group: "Marketing & Content",
        description: "Promotions, storefront visuals, and customer engagement.",
        modules: [
          {
            name: "Coupons",
            purpose: "Create and manage promotional discount codes.",
            iconName: "Ticket",
          },
          {
            name: "Banners",
            purpose: "Update hero and promotional banners on the storefront.",
            iconName: "Image",
          },
          {
            name: "Product Videos",
            purpose: "Attach and manage product showcase videos.",
            iconName: "Video",
          },
          {
            name: "Reviews",
            purpose: "Moderate and manage customer product reviews.",
            iconName: "Star",
          },
          {
            name: "Newsletter",
            purpose: "Manage subscriber lists and newsletter signups.",
            iconName: "Mail",
          },
        ],
      },
      {
        group: "People & System",
        description: "Customer directory, alerts, and store configuration.",
        modules: [
          {
            name: "Customers",
            purpose: "View registered customer accounts and order history.",
            iconName: "Users",
          },
          {
            name: "Notifications",
            purpose: "Receive operational alerts for store events.",
            iconName: "Bell",
          },
          {
            name: "Settings",
            purpose: "Configure store-wide preferences and admin settings.",
            iconName: "Settings",
          },
        ],
      },
    ],
    challenges: [
      "Separating the customer shopping experience from internal store operations while sharing consistent product, inventory, and order data.",
      "Coordinating stock levels, promotional coupons, and order status updates reliably across storefront checkout and admin controls.",
    ],
    solutions: [
      "Structured a modular Node.js and Express.js REST API backed by MongoDB models for products, categories, brands, coupons, and orders.",
      "Built distinct responsive interfaces for shoppers (elenzo.in) and store administrators using Next.js, React.js, and Tailwind CSS.",
    ],
  },
  {
    id: "cashflow",
    number: "02",
    category: "Personal Finance Management",
    status: "Completed",
    title: "CASHFLOW – Personal Finance Management",
    shortDescription:
      "A full-stack personal and household finance application for tracking accounts, income, expenses, budgets, savings goals, loans, and financial reports.",
    liveUrl: "https://cashflow-lemon-sigma.vercel.app/",
    githubUrl: "https://github.com/GitHubs-Anas-Developer",
    role: "Full Stack Web Developer (Next.js Frontend, Redux State, Express 5 API & MongoDB)",
    techStack: [
      "Next.js",
      "React.js",
      "Tailwind CSS",
      "Redux Toolkit",
      "Recharts",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    keyFeatures: [
      "Multi-account balance tracking, income & categorized expense flows",
      "Budgets, recurring transactions & savings goals",
      "Loans, money given/borrowed, people & repayments tracking",
      "Workspace collaboration, Recharts analytics & PDF/Excel exports",
    ],
    challenges: [
      "Managing complex financial relationships across accounts, shared workspaces, recurring transactions, and person-to-person loans/repayments.",
      "Ensuring strict validation and secure authentication for sensitive personal finance records.",
    ],
    solutions: [
      "Implemented Zod schema validation on both React Hook Form and Express 5 endpoints, paired with JWT authentication, Helmet, and rate limiting.",
      "Built interactive Recharts reports and PDFKit/ExcelJS export endpoints backed by MongoDB transactions.",
    ],
  },
  {
    id: "anas-developer-portfolio",
    number: "03",
    category: "Personal Portfolio",
    status: "Completed",
    title: "ANAS DEVELOPER – Personal Portfolio",
    shortDescription:
      "A production-ready freelance developer portfolio built with Next.js App Router, Tailwind CSS v4, Framer Motion, spam-protected inquiry API, and dynamic PDF CV generation.",
    liveUrl: "https://anas-developer-portfolio-sigma.vercel.app/",
    githubUrl:
      "https://github.com/GitHubs-Anas-Developer/anas-developer-portfolio",
    role: "Designer & Full Stack Developer",
    techStack: [
      "Next.js",
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      "Framer Motion",
      "Lucide React",
    ],
    keyFeatures: [
      "Premium Blue & White design with Dark/Light mode support",
      "Spam-protected Project Inquiry API (honeypot, timing & rate limit)",
      "On-demand PDF CV generator endpoint (/api/cv)",
      "Technical SEO with JSON-LD, Open Graph, sitemap & robots.txt",
    ],
    challenges: [
      "Presenting real-world full-stack work clearly to international freelance clients while keeping fast static prerendering with Next.js 16 Cache Components.",
      "Protecting the public inquiry endpoint from automated bot submissions without adding friction for real clients.",
    ],
    solutions: [
      "Structured modular client/server components with zero TypeScript overhead, ensuring clean prerendering and accessible keyboard navigation.",
      "Combined a hidden honeypot field, submission timing check, and IP-based rate limiting in the /api/contact route handler.",
    ],
  },
];

export const CUSTOM_WEB_SOLUTIONS = [
  {
    id: "crm-management-systems",
    thumbnailId: "crm-management-system",
    title: "CRM Management Systems",
    description:
      "Centralize customer relationships, track sales leads, and organize follow-ups in a custom web portal built around your sales workflow.",
    features: [
      "Lead & customer contact directory",
      "Sales pipeline & deal stage tracking",
      "Follow-up notes & team activity logs",
    ],
    techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind CSS"],
    iconName: "Users",
  },
  {
    id: "project-management-systems",
    thumbnailId: "project-management-saas",
    title: "Project Management Systems",
    description:
      "Keep teams aligned with custom task boards, milestone tracking, and role-based workspaces designed for your internal operations.",
    features: [
      "Project boards & task assignments",
      "Milestone & deadline tracking",
      "Role-based team collaboration",
    ],
    techStack: ["Next.js", "React.js", "Node.js", "Express.js", "MongoDB"],
    iconName: "Kanban",
  },
  {
    id: "pos-inventory-systems",
    thumbnailId: "pos-inventory-system",
    title: "POS & Inventory Management Systems",
    description:
      "Streamline retail billing, invoice generation, and real-time stock control across products, categories, and branches.",
    features: [
      "Fast POS billing & invoice records",
      "Real-time stock level tracking",
      "Low-stock alerts & catalog control",
    ],
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    iconName: "Store",
  },
  {
    id: "appointment-booking-systems",
    thumbnailId: "appointment-booking-system",
    title: "Appointment Booking Systems",
    description:
      "Enable clients to book available time slots online while giving your team an organized schedule and booking dashboard.",
    features: [
      "Service & slot availability calendar",
      "Automated booking confirmations",
      "Admin schedule & client management",
    ],
    techStack: ["Next.js", "React.js", "Node.js", "Express.js", "MongoDB"],
    iconName: "CalendarClock",
  },
  {
    id: "learning-management-systems",
    thumbnailId: "learning-management-system",
    title: "Learning Management Systems (LMS)",
    description:
      "Deliver structured online courses, video lessons, student enrollments, and progress tracking in a branded learning portal.",
    features: [
      "Course & module curriculum builder",
      "Student enrollment & progress tracking",
      "Instructor & content management panel",
    ],
    techStack: ["Next.js", "React.js", "Node.js", "Express.js", "MongoDB"],
    iconName: "GraduationCap",
  },
  {
    id: "hr-management-systems",
    thumbnailId: "hr-management-system",
    title: "HR Management Systems",
    description:
      "Simplify employee onboarding, attendance records, leave approvals, and department management in one secure system.",
    features: [
      "Employee profiles & records",
      "Attendance & leave request workflows",
      "Department & role organization",
    ],
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    iconName: "Briefcase",
  },
  {
    id: "helpdesk-ticketing-systems",
    thumbnailId: "helpdesk-ticketing-system",
    title: "Helpdesk & Ticketing Systems",
    description:
      "Organize customer support requests with prioritized tickets, agent assignment, and clear resolution tracking.",
    features: [
      "Ticket submission & priority levels",
      "Agent assignment & status workflows",
      "Structured customer reply threads",
    ],
    techStack: ["Next.js", "React.js", "Node.js", "Express.js", "MongoDB"],
    iconName: "Headphones",
  },
];

export const UPCOMING_PROJECTS = [
  {
    id: "crm-management-system",
    number: "01",
    category: "Upcoming MERN SaaS",
    status: "Planned",
    title: "CRM Management System",
    shortDescription:
      "Planned MERN stack customer relationship platform for managing leads, client pipelines, follow-ups, and team activity.",
    techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind CSS"],
    plannedFeatures: [
      "Lead & contact directory",
      "Deal pipeline stages",
      "Follow-up reminders & activity logs",
    ],
  },
  {
    id: "project-management-saas",
    number: "02",
    category: "Upcoming MERN SaaS",
    status: "Planned",
    title: "Project Management SaaS",
    shortDescription:
      "Planned collaborative workspace application for organizing projects, tasks, milestones, and team assignments.",
    techStack: ["Next.js", "React.js", "Node.js", "Express.js", "MongoDB"],
    plannedFeatures: [
      "Project & task boards",
      "Team member role assignments",
      "Milestone & status tracking",
    ],
  },
  {
    id: "pos-inventory-system",
    number: "03",
    category: "Upcoming MERN Business App",
    status: "Planned",
    title: "POS & Inventory Management System",
    shortDescription:
      "Planned point-of-sale billing and stock tracking system built for retail stores and multi-product businesses.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    plannedFeatures: [
      "Quick billing & invoice generation",
      "Real-time stock level updates",
      "Low-stock alerts & product catalog",
    ],
  },
  {
    id: "appointment-booking-system",
    number: "04",
    category: "Upcoming MERN Business App",
    status: "Planned",
    title: "Appointment Booking System",
    shortDescription:
      "Planned scheduling platform for clinics, consultants, and service businesses to manage time slots and bookings.",
    techStack: ["Next.js", "React.js", "Node.js", "Express.js", "MongoDB"],
    plannedFeatures: [
      "Service & slot availability calendar",
      "Client booking confirmations",
      "Admin schedule management",
    ],
  },
  {
    id: "learning-management-system",
    number: "05",
    category: "Upcoming MERN EdTech",
    status: "Planned",
    title: "Learning Management System",
    shortDescription:
      "Planned online learning platform for structured courses, lesson modules, student enrollment, and progress tracking.",
    techStack: ["Next.js", "React.js", "Node.js", "Express.js", "MongoDB"],
    plannedFeatures: [
      "Course & lesson structure",
      "Student enrollment & progress",
      "Instructor content dashboard",
    ],
  },
  {
    id: "hr-management-system",
    number: "06",
    category: "Upcoming MERN Enterprise",
    status: "Planned",
    title: "HR Management System",
    shortDescription:
      "Planned human resources portal for managing employee records, attendance, leave requests, and department roles.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    plannedFeatures: [
      "Employee directory & profiles",
      "Attendance & leave workflows",
      "Department & role organization",
    ],
  },
  {
    id: "helpdesk-ticketing-system",
    number: "07",
    category: "Upcoming MERN Support",
    status: "Planned",
    title: "Helpdesk Ticketing System",
    shortDescription:
      "Planned customer support portal for submitting, prioritizing, assigning, and resolving support tickets.",
    techStack: ["Next.js", "React.js", "Node.js", "Express.js", "MongoDB"],
    plannedFeatures: [
      "Ticket submission & priority tags",
      "Agent assignment & status tracking",
      "Structured support response threads",
    ],
  },
];

export const EXPERIENCE_ITEMS = [
  {
    id: "freelance-fullstack",
    period: "Current Focus",
    role: "Freelance Full Stack Web Developer",
    organization: "ANAS DEVELOPER · India (Serving Kerala, India, UAE & Global)",
    summary:
      "Designing and developing end-to-end web applications for businesses and startups—covering responsive Next.js/React frontends, custom admin dashboards, REST APIs, and MongoDB integration.",
    highlights: [
      "Full-stack e-commerce storefronts with cart, checkout, and order management",
      "Custom admin panels for inventory, category, coupon, and banner control",
      "Mobile-first UI/UX with Tailwind CSS, Framer Motion, and SEO best practices",
    ],
  },
  {
    id: "product-engineering",
    period: "Real-World Builds",
    role: "Full-Stack Product Engineering",
    organization: "ELEZIO & CASHFLOW",
    summary:
      "Architected and shipped multi-module MERN & Next.js applications from database schema design to production deployment on Vercel.",
    highlights: [
      "Built ELEZIO (elenzo.in) with separated customer storefront and admin operations",
      "Engineered CASHFLOW with multi-account finance tracking, budgets, loans, and PDF/Excel reporting",
      "Integrated Zod validation, JWT authentication, Cloudinary media, and Postman-tested APIs",
    ],
  },
];

export const GITHUB_ACTIVITY = {
  username: "GitHubs-Anas-Developer",
  profileUrl: "https://github.com/GitHubs-Anas-Developer",
  repositories: [
    {
      name: "anas-developer-portfolio",
      description:
        "Personal freelance developer portfolio built with Next.js App Router, Tailwind CSS v4, and Framer Motion.",
      stack: ["Next.js", "React.js", "Tailwind CSS"],
      url: "https://github.com/GitHubs-Anas-Developer/anas-developer-portfolio",
    },
    {
      name: "ELEZIO E-commerce Platform",
      description:
        "Full-stack online storefront (elenzo.in) and admin dashboard powered by Node.js, Express.js, and MongoDB.",
      stack: ["Next.js", "Express.js", "MongoDB"],
      url: "https://elenzo.in",
      isLiveUrl: true,
    },
    {
      name: "CASHFLOW Finance App",
      description:
        "Personal & household finance management application with accounts, budgets, loans, and financial exports.",
      stack: ["Next.js", "Redux Toolkit", "Express.js", "MongoDB"],
      url: "https://cashflow-lemon-sigma.vercel.app/",
      isLiveUrl: true,
    },
  ],
};
