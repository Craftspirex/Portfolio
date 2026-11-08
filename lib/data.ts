export interface Project {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  tagline: string;
  description: string;
  role: string;
  status: "Live" | "Demo Available" | "In Active Development" | "Prototype";
  liveUrl?: string;
  caseStudyAvailable: boolean;
  parentBrand?: string;
  techStack: string[];
  deliverables: string[];
  problem: string;
  solution: string;
  features: string[];
  impact: string;
}

export const PROJECTS: Project[] = [
  {
    slug: "nexos-os",
    number: "01",
    title: "NEXOS",
    subtitle: "Next-Generation Web Operating System",
    category: "Web OS & Cloud Workspace",
    tagline: "A futuristic, desktop-grade operating system running in the browser.",
    description:
      "A next-generation web operating system featuring window management, interactive desktop widgets, multi-app multitasking, and cloud-integrated workspaces within a sleek futuristic UI.",
    role: "Founder, System Architect & Frontend Engineer",
    status: "Live",
    liveUrl: "https://nexos-v1.vercel.app/",
    caseStudyAvailable: true,
    parentBrand: "ARVÉN",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Web APIs"],
    deliverables: [
      "Dynamic window management and multi-tasking UI architecture",
      "Interactive system dock, app launcher, and system utilities",
      "Virtual file manager and customizable user workspaces",
      "High Core Web Vitals optimization and fluid gesture response",
    ],
    problem:
      "Traditional web applications run in rigid, siloed single-page interfaces that lack the fluid multitasking and workspace flexibility of desktop environments.",
    solution:
      "Engineered NEXOS as a modular web-based desktop environment that provides an OS-like workspace, running lightweight applications with native-feeling window mechanics right in the browser.",
    features: [
      "Draggable, resizable, and minimizable application windows",
      "Futuristic control panel, notification center, and system audio",
      "Built-in productivity and creative utility applications",
      "Ultra-responsive layouts designed for modern browsers",
    ],
    impact:
      "Demonstrates high-performance web engineering and interactive system architecture operating at 60 FPS in production.",
  },
  {
    slug: "spaceview",
    number: "02",
    title: "SpaceView",
    subtitle: "Interactive Space Exploration Experience",
    category: "3D & Interactive Web",
    tagline: "Immersive astronomical observation and planetary exploration.",
    description:
      "An interactive, visually stunning space exploration experience that allows users to traverse celestial systems, inspect orbital mechanics, and explore astronomical bodies with dynamic interactive visuals.",
    role: "Creative Developer & 3D Interactive Engineer",
    status: "Live",
    liveUrl: "https://spaceview-one.vercel.app/",
    caseStudyAvailable: true,
    techStack: ["Next.js", "Three.js", "WebGL", "TypeScript", "Tailwind CSS"],
    deliverables: [
      "3D celestial rendering engine with realistic ambient lighting",
      "Interactive orbit controls and orbital path physics",
      "Planetary data telemetry and astronomical knowledge cards",
      "Cinematic soundscape integration and shader effects",
    ],
    problem:
      "Astronomical education and planetary data are frequently presented in flat, static diagrams that fail to convey true spatial relationships and inspire user curiosity.",
    solution:
      "Built SpaceView to turn planetary science into an engaging, interactive voyage combining real-time WebGL graphics, tactile navigation, and scientific metadata.",
    features: [
      "Real-time 3D planetary rendering with dynamic starfields",
      "Tactile orbital inspection with smooth zoom and pan controls",
      "High-density planetary fact cards and telemetry specs",
      "Optimized for smooth cross-device rendering without GPU throttling",
    ],
    impact:
      "Live immersive platform showcasing creative frontend engineering, WebGL rendering, and educational storytelling.",
  },
  {
    slug: "arven-official",
    number: "03",
    title: "ARVÉN Official",
    subtitle: "Corporate Brand & Technology Venture Umbrella",
    category: "Corporate & Venture Studio",
    tagline: "The official corporate hub of ARVÉN Group of Companies.",
    description:
      "The official corporate portal for ARVÉN Group of Companies, presenting the technology holding entity, parent brand architecture, and incubated digital products under a unified luxury technology aesthetic.",
    role: "Founder, Brand Director & Lead Developer",
    status: "Live",
    liveUrl: "https://arvenhq.vercel.app/",
    caseStudyAvailable: true,
    parentBrand: "ARVÉN",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel Edge"],
    deliverables: [
      "Executive corporate identity and venture portfolio presentation",
      "Brand distinction architecture separating tech holdings from subsidiary ventures",
      "High-contrast dark-mode luxury tech interface with fluid typography",
      "Optimized enterprise performance and international SEO structure",
    ],
    problem:
      "A fast-growing multi-venture studio needs a distinct parent corporate entity to establish authority, structure investor transparency, and house proprietary software initiatives.",
    solution:
      "Designed and deployed the official ARVÉN corporate portal to articulate the company's long-term vision, core ventures, and global engineering capabilities.",
    features: [
      "Venture portfolio catalog with direct status tracking",
      "Corporate leadership and founding principles disclosure",
      "Enterprise inquiry channels and strategic partnership routing",
      "Sub-second load times worldwide powered by edge infrastructure",
    ],
    impact:
      "Serves as the flagship digital headquarters for ARVÉN and its expanding network of digital products.",
  },
  {
    slug: "medmaster-ai",
    number: "04",
    title: "MedMaster AI",
    subtitle: "AI-Powered Medical & Science Learning System",
    category: "AI & EdTech",
    tagline: "High-yield medical practice and clinical MCQ mastery built with AI.",
    description:
      "A next-generation medical education platform designed to help medical students and professionals master complex clinical MCQs, examine diagnostic rationale, and retain critical knowledge with AI-guided explanations.",
    role: "Founder, Product Architect & Lead Developer",
    status: "Demo Available",
    liveUrl: "https://medmaster-demoversion.vercel.app/",
    caseStudyAvailable: true,
    parentBrand: "ARVÉN",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "AI Inference Workflows"],
    deliverables: [
      "Custom question engine with clinical explanation breakdown",
      "Interactive knowledge testing with immediate diagnostic feedback",
      "Adaptive study mode targeting weak diagnostic concepts",
      "Clean, distraction-free clinical UI designed for sustained study",
    ],
    problem:
      "Medical students face vast curricula and standard MCQ banks often fail to explain why wrong answers are clinically incorrect, making revision tedious and inefficient.",
    solution:
      "MedMaster AI combines structured syllabus topics with an interactive, instant-breakdown engine that deconstructs each question, giving candidates rapid clarity and clinical rationale on demand.",
    features: [
      "Targeted topic revision and practice tests",
      "Deep-dive question breakdown with differential diagnostic logic",
      "Progressive confidence tracking across medical topics",
      "Optimized for desktop and mobile revision on the go",
    ],
    impact:
      "Functional interactive prototype deployed and validated with test-takers; main product launch currently in active development under ARVÉN.",
  },
  {
    slug: "excel-learning-hub",
    number: "05",
    title: "Excel Learning Hub",
    subtitle: "Interactive Spreadsheet Skill-Building Platform",
    category: "EdTech & Practical Skills",
    tagline: "Step-by-step masterclasses, formula guides, and hands-on worksheets.",
    description:
      "An educational portal built to help students, analysts, and office professionals master Microsoft Excel through structured lessons, interactive formula references, and practical exercise roadmaps.",
    role: "Founder, Curriculum Developer & Frontend Engineer",
    status: "Live",
    liveUrl: "https://excel-learning-hub-omega.vercel.app/",
    caseStudyAvailable: true,
    parentBrand: "ARVÉN",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Interactive Markdown/MDX"],
    deliverables: [
      "Categorized formula encyclopedia (VLOOKUP, XLOOKUP, INDEX/MATCH)",
      "Progressive beginner-to-advanced curriculum path",
      "Searchable cheat-sheet and practical scenario library",
      "Mobile-friendly study layout for working professionals",
    ],
    problem:
      "Excel learners often drown in fragmented video tutorials without structured exercises or rapid formula lookup when working on actual office tasks.",
    solution:
      "Built a concise, clutter-free reference and training hub where users can quickly understand formula syntax, view real business use-cases, and test their comprehension.",
    features: [
      "Search-as-you-type formula index",
      "Interactive business scenario examples",
      "Downloadable exercise templates and practice guides",
      "Keyboard shortcut navigation",
    ],
    impact:
      "Live deployment providing accessible, high-yield spreadsheet training with zero fluff.",
  },
  {
    slug: "ao-spicy-grill",
    number: "06",
    title: "AO Spicy Grill",
    subtitle: "Digital Restaurant Platform & Ordering Experience",
    category: "Hospitality & Commerce",
    tagline: "Bold visual identity and frictionless digital menu for a dining destination.",
    description:
      "A responsive restaurant website and ordering portal created for AO Spicy Grill, highlighting chef specialties, dynamic menu browsing, and a seamless digital customer journey.",
    role: "Full-Stack Web Developer & UI Designer",
    status: "Live",
    liveUrl: "https://ao-spicy-grill.vercel.app/",
    caseStudyAvailable: true,
    techStack: ["Next.js", "React", "Tailwind CSS", "Vercel Edge Network"],
    deliverables: [
      "Brand-aligned dark hospitality aesthetic with appetizing typography",
      "Responsive categorized digital food menu",
      "Direct order routing and location inquiry integration",
      "High Core Web Vitals performance across mobile devices",
    ],
    problem:
      "The business needed a strong online presence to differentiate itself from competitors and convert local traffic into dining and takeaway orders without paying heavy marketplace commissions.",
    solution:
      "Engineered a lightweight, high-converting digital storefront that loads in under 1 second on mobile devices, showcasing signature grill platters with direct WhatsApp/call actions.",
    features: [
      "Interactive category filters (BBQ, Platters, Fast Food, Drinks)",
      "High-resolution item photography optimization",
      "One-click takeaway order initiation",
      "Location mapping and operating hour badges",
    ],
    impact:
      "Delivered a live, production-grade web experience that serves as the primary digital menu and customer acquisition landing page for the brand.",
  },
  {
    slug: "social-umbralea",
    number: "07",
    title: "Social Umbralea",
    subtitle: "Social Media Publishing & Brand Management Suite",
    category: "Digital Product · SaaS Concept",
    tagline: "Unified publishing, brand management, and content scheduling.",
    description:
      "A strategic platform concept bringing community engagement, content scheduling, and brand publishing into a single cohesive, high-performance workspace.",
    role: "Concept Architect & Full-Stack UI Developer",
    status: "In Active Development",
    caseStudyAvailable: true,
    parentBrand: "ARVÉN",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "REST APIs", "Modern Cloud Storage"],
    deliverables: [
      "Multi-account cross-platform scheduler interface",
      "Content calendar with visual status cards",
      "Brand asset library and collaborative workflow",
      "Responsive management dashboard",
    ],
    problem:
      "Creators and small agencies struggle with cluttered, expensive social management tools that lack intuitive workflows for fast content deployment.",
    solution:
      "Social Umbralea unites content creation, publishing queues, and brand assets in a streamlined, frictionless interface designed for fast daily turnarounds.",
    features: [
      "Visual content timeline with drag-and-drop queues",
      "Smart formatting preview for various social platforms",
      "Brand voice guideline presets",
      "Analytics overview for content distribution",
    ],
    impact:
      "Refined product architecture and interactive interface ready for integration with official social graph APIs.",
  },
  {
    slug: "shopify-custom-ecommerce",
    number: "08",
    title: "Custom Shopify & E-Commerce Solutions",
    subtitle: "High-Converting Store Architectures & Theme Customization",
    category: "E-Commerce & Shopify",
    tagline: "Turn store visitors into loyal buyers with bespoke shopping experiences.",
    description:
      "Bespoke Shopify setups, Liquid customizations, speed optimizations, and bespoke product landing pages built for modern direct-to-consumer and retail brands.",
    role: "E-Commerce Consultant & Shopify Developer",
    status: "Live",
    caseStudyAvailable: true,
    techStack: ["Shopify Liquid", "Next.js Commerce", "Tailwind CSS", "Storefront API"],
    deliverables: [
      "Conversion-optimized collection and product detail pages (PDP)",
      "Custom section blocks matching brand guidelines",
      "Mobile-first checkout and cart drawer experience",
      "App integration and payment gateway configuration",
    ],
    problem:
      "Generic Shopify themes feel cookie-cutter, load slowly, and suffer from drop-offs on mobile devices.",
    solution:
      "Tailor-made e-commerce architectures stripped of bloat, emphasizing instant product discovery, clear value propositions, and effortless mobile purchasing.",
    features: [
      "Dynamic upsell & cart drawer triggers",
      "High-speed image compression and CDN caching",
      "Custom swatch selectors and bundle builders",
      "SEO-structured product rich snippets",
    ],
    impact:
      "Empowered brand stores with high-converting digital storefronts tailored for measurable sales growth.",
  },
];

export interface Service {
  id: string;
  title: string;
  category: string;
  description: string;
  deliverables: string[];
  forWhom: string;
}

export const SERVICES: Service[] = [
  {
    id: "web-dev",
    title: "Custom Website Development",
    category: "Full-Stack & Frontend",
    description:
      "Bespoke websites built with Next.js, React, and TypeScript. Fast, responsive, SEO-ready, and architected to turn visitors into clients.",
    deliverables: [
      "Next.js App Router & TypeScript codebase",
      "Responsive layout for mobile, tablet, and desktop",
      "SEO meta architecture & high Core Web Vitals",
      "Deployment to Vercel/Netlify with custom domain configuration",
    ],
    forWhom: "Founders, startups, and established businesses seeking a premium digital presence that stands apart.",
  },
  {
    id: "shopify-ecommerce",
    title: "Shopify Development & Store Setup",
    category: "E-Commerce",
    description:
      "Complete Shopify store builds, theme customization, Liquid tweaks, and checkout optimization to maximize your conversions.",
    deliverables: [
      "Full theme setup and visual branding configuration",
      "Custom product page layouts and cart drawers",
      "Payment gateway, tax, and shipping integration",
      "App stack curation to maintain blazing speed",
    ],
    forWhom: "D2C brands and retailers who need a reliable, high-converting digital storefront.",
  },
  {
    id: "ecommerce-optimization",
    title: "eCommerce Design & Optimization",
    category: "CRO & Performance",
    description:
      "Speed audits, UX audits, mobile checkout streamlining, and conversion rate optimization to turn existing traffic into paying customers.",
    deliverables: [
      "Friction analysis of the buying journey",
      "Mobile performance and bundle optimization",
      "A/B testing layouts and compelling product storytelling",
      "Trust signals and checkout friction removal",
    ],
    forWhom: "Store owners who have traffic but need higher cart values and improved checkout completion.",
  },
  {
    id: "ai-product-dev",
    title: "AI-Powered Product Development",
    category: "AI & Innovation",
    description:
      "Developing practical AI web apps, conversational tools, and automated workflows using modern LLM APIs and modern frontends.",
    deliverables: [
      "Interactive AI interfaces with streaming responses",
      "Prompt engineering and API integration pipelines",
      "Database & authentication setup with Supabase/PostgreSQL",
      "Clean, user-friendly SaaS and EdTech dashboards",
    ],
    forWhom: "Founders and operators who want to bring an AI concept to reality quickly and reliably.",
  },
  {
    id: "frontend-dev",
    title: "Frontend Engineering",
    category: "UI & Motion",
    description:
      "Translating Figma designs into pixel-perfect, accessible, and performant web interfaces with fluid micro-interactions.",
    deliverables: [
      "Component-driven development with Tailwind CSS & shadcn/ui patterns",
      "Framer Motion transitions and smooth scroll choreography",
      "Strict TypeScript typing and clean architecture",
      "Zero-compromise cross-browser compatibility",
    ],
    forWhom: "Design teams and engineering managers looking for a dependable senior-level frontend contributor.",
  },
  {
    id: "uiux-implementation",
    title: "Website UI/UX Implementation",
    category: "Design Systems",
    description:
      "Transforming messy layouts into clear visual hierarchies, intuitive navigation structures, and polished brand design systems.",
    deliverables: [
      "Design token library (typography, colors, spacing)",
      "High-contrast, accessible interactive elements",
      "Clear call-to-action funnels",
      "Interactive prototypes and scalable UI libraries",
    ],
    forWhom: "Businesses ready to upgrade an outdated, clunky website into a modern, credible brand showcase.",
  },
];

export const ARVEN_VENTURES = [
  {
    name: "ARVÉN",
    type: "Parent Holding & Venture Studio",
    role: "Founding Brand & Technology Lab",
    description:
      "The umbrella company driving Rayan Zaib's digital products, technology ventures, educational platforms, and software initiatives.",
    relationship: "Parent Entity",
    status: "Active",
    href: "https://arvenhq.vercel.app/",
  },
  {
    name: "NEXOS",
    type: "Web Operating System",
    role: "A product of ARVÉN",
    description:
      "Next-generation web desktop environment featuring multitasking, custom workspaces, and interactive cloud utilities.",
    relationship: "Venture Product",
    status: "Live",
    href: "https://nexos-v1.vercel.app/",
  },
  {
    name: "SpaceView",
    type: "Interactive 3D Exploration",
    role: "A product of ARVÉN",
    description:
      "Interactive planetary and celestial exploration experience rendering astronomical systems with WebGL.",
    relationship: "Venture Product",
    status: "Live",
    href: "https://spaceview-one.vercel.app/",
  },
  {
    name: "MedMaster AI",
    type: "AI Medical EdTech",
    role: "A product of ARVÉN",
    description:
      "Specialized clinical reasoning platform combining AI guidance with high-yield medical board examination preparation.",
    relationship: "Venture Product",
    status: "Demo Available (Main Product Coming Soon)",
    href: "https://medmaster-demoversion.vercel.app/",
  },
  {
    name: "Excel Learning Hub",
    type: "Educational Skill Platform",
    role: "A product of ARVÉN",
    description:
      "Hands-on spreadsheet training platform providing practical formula guides, exercises, and masterclasses.",
    relationship: "Venture Product",
    status: "Live",
    href: "https://excel-learning-hub-omega.vercel.app/",
  },
  {
    name: "Social Umbralea",
    type: "Social Management Platform",
    role: "A product of ARVÉN",
    description:
      "Content publishing workspace streamlining social media scheduling and brand distribution for creators and teams.",
    relationship: "Venture Product",
    status: "In Development",
  },
];

export interface InsightItem {
  slug: string;
  title: string;
  category: "AI & Development" | "Shopify & E-Commerce" | "Design & UX" | "Entrepreneurship" | "Digital Products";
  contentType: "Topic Preview" | "Technical Note" | "Playbook Concept";
  readTime: string;
  summary: string;
  points: string[];
  directUrl?: string;
  isDirectUrlVerified: boolean;
}

export const INSIGHTS: InsightItem[] = [
  {
    slug: "future-of-ai-assisted-product-building",
    title: "How AI-Assisted Workflows Empower Solo Builders to Ship Enterprise-Grade Products",
    category: "AI & Development",
    contentType: "Playbook Concept",
    readTime: "5 min read",
    summary:
      "Architectural notes on how modern AI coding tooling, rapid prototyping stacks, and product-first engineering let independent builders deliver polished digital products.",
    points: [
      "Shifting focus from boilerplate to architectural clarity and user empathy",
      "Leveraging Next.js App Router and edge deployments for global scale",
      "Maintaining high code standards and zero hallucinated features in production",
    ],
    isDirectUrlVerified: false,
  },
  {
    slug: "shopify-speed-and-conversion-architecture",
    title: "The Architecture Behind High-Converting Shopify Storefronts",
    category: "Shopify & E-Commerce",
    contentType: "Technical Note",
    readTime: "4 min read",
    summary:
      "Why theme bloat harms store performance and how intentional layout design, snappy mobile interactions, and zero-friction checkouts drive measurable conversions.",
    points: [
      "Eliminating script overload and optimizing image assets for sub-second mobile loads",
      "Designing mobile-first product detail pages that answer customer objections immediately",
      "Building trust through subtle micro-interactions and transparent shipping badges",
    ],
    isDirectUrlVerified: false,
  },
  {
    slug: "design-systems-that-scale",
    title: "Building Dark-Mode Visual Systems: Precision, Contrast, and Emotional Resonance",
    category: "Design & UX",
    contentType: "Technical Note",
    readTime: "6 min read",
    summary:
      "Principles of engineering a cinematic dark UI: graphite borders, controlled emerald accents, and multi-tier surface elevation without visual fatigue.",
    points: [
      "Establishing visual hierarchy using multi-tiered background surfaces (#080D19 to #13213B)",
      "Using restrained electric-blue and cyan accents for intention instead of blinding neon fatigue",
      "Creating tactile feedback through subtle card tilt and pointer-reactive spotlights",
    ],
    isDirectUrlVerified: false,
  },
  {
    slug: "founder-journey-building-in-public",
    title: "Building ARVÉN: Why Independent Digital Venture Labs Win on Speed",
    category: "Entrepreneurship",
    contentType: "Playbook Concept",
    readTime: "3 min read",
    summary:
      "Strategic framework behind establishing ARVÉN as an umbrella venture studio to incubate proprietary software products alongside client engineering.",
    points: [
      "Separating umbrella holding entity from individual product brands",
      "Rapid validation feedback loops between prototype launches and customer discovery",
      "Balancing custom client engineering revenue with long-term software equity",
    ],
    isDirectUrlVerified: false,
  },
];
