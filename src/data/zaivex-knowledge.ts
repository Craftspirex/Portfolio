export type KnowledgeEntry = {
  id: string;
  category:
    | "ABOUT RAYAN"
    | "SKILLS AND EXPERTISE"
    | "SERVICES"
    | "MEDMASTER AI"
    | "ARVÉN"
    | "SOCIAL UMBRALEA"
    | "OTHER PROJECTS"
    | "SHOPIFY AND ECOMMERCE"
    | "WORK AND COLLABORATION"
    | "CONTACT AND SOCIAL MEDIA";
  question: string;
  answer: string;
  keywords: string[];
  synonyms: string[];
  relatedQuestions: string[];
  actionLink?: {
    label: string;
    href: string;
  };
};

export const ZAIVEX_KNOWLEDGE: KnowledgeEntry[] = [
  // =========================================================================
  // CATEGORY 1 — ABOUT RAYAN (15 questions: about-01 to about-15)
  // =========================================================================
  {
    id: "about-01",
    category: "ABOUT RAYAN",
    question: "Who is Rayan Zaib?",
    answer:
      "Rayan Zaib is an independent founder, web developer, AI product builder, and digital creator based in Karachi, Pakistan. He operates at the intersection of modern frontend engineering, product strategy, and AI-assisted creation under his parent venture brand ARVÉN.",
    keywords: ["who is", "rayan zaib", "founder", "biography", "identity", "creator", "profile"],
    synonyms: ["tell me about rayan", "who is this", "introduce rayan", "bio", "background"],
    relatedQuestions: ["about-02", "about-03", "arven-01"],
    actionLink: { label: "Explore About Section", href: "#about" },
  },
  {
    id: "about-02",
    category: "ABOUT RAYAN",
    question: "What does Rayan do?",
    answer:
      "Rayan conceptualizes, designs, and engineers digital products, including AI platforms, bespoke web applications, and high-converting Shopify storefronts. He also incubates proprietary ventures like MedMaster AI and Social Umbralea under ARVÉN.",
    keywords: ["what does rayan do", "profession", "occupation", "role", "work", "craft"],
    synonyms: ["what is rayan's job", "what is his focus", "what does he build"],
    relatedQuestions: ["about-01", "skills-01", "services-01"],
    actionLink: { label: "View Services", href: "#services" },
  },
  {
    id: "about-03",
    category: "ABOUT RAYAN",
    question: "Where is Rayan Zaib based?",
    answer:
      "Rayan Zaib is based in Karachi, Pakistan, and collaborates with founders, startups, and clients globally on digital products and e-commerce architectures.",
    keywords: ["location", "where", "karachi", "pakistan", "based", "city", "country"],
    synonyms: ["where does rayan live", "where is he located", "what is his home base"],
    relatedQuestions: ["about-01", "collab-06", "contact-01"],
  },
  {
    id: "about-04",
    category: "ABOUT RAYAN",
    question: "What is Rayan's core professional identity?",
    answer:
      "Rayan identifies as a Founder · Developer · AI Builder · Digital Creator. He approaches software with a founder's perspective—focusing on solving real user friction and building viable, high-quality products.",
    keywords: ["identity", "professional", "title", "roles", "discipline", "mindset"],
    synonyms: ["what is his title", "how does rayan describe himself", "core identity"],
    relatedQuestions: ["about-01", "about-05", "skills-01"],
  },
  {
    id: "about-05",
    category: "ABOUT RAYAN",
    question: "What is Rayan's design and building philosophy?",
    answer:
      "Rayan's philosophy is 'Curious by nature. Builder by discipline.' He treats code as a vehicle to eliminate business friction and build clear user journeys rather than writing abstract code for its own sake.",
    keywords: ["philosophy", "curious", "discipline", "mindset", "approach", "principles"],
    synonyms: ["what is rayan's mindset", "builder philosophy", "how does he think"],
    relatedQuestions: ["about-01", "about-06", "skills-06"],
    actionLink: { label: "Read Philosophy", href: "#about" },
  },
  {
    id: "about-06",
    category: "ABOUT RAYAN",
    question: "How does Rayan approach product development?",
    answer:
      "He approaches product development with an authentic, iterative founder's methodology: rapid concept validation, clean component architecture, verified tech stacks, and zero unnecessary bloat.",
    keywords: ["product development", "methodology", "iteration", "process", "approach"],
    synonyms: ["how does he build apps", "development methodology", "product strategy"],
    relatedQuestions: ["about-05", "skills-06", "services-04"],
  },
  {
    id: "about-07",
    category: "ABOUT RAYAN",
    question: "Is Rayan an independent builder or part of an agency?",
    answer:
      "Rayan operates independently as a founder and builder through his venture lab ARVÉN, while also partnering directly with external founders, brands, and digital agencies.",
    keywords: ["independent", "freelancer", "agency", "solo", "builder", "studio"],
    synonyms: ["is rayan freelance", "does he have an agency", "is he solo"],
    relatedQuestions: ["arven-01", "collab-01", "about-01"],
  },
  {
    id: "about-08",
    category: "ABOUT RAYAN",
    question: "What makes Rayan different from other developers?",
    answer:
      "Rayan merges product strategy with hands-on full-stack development, modern motion design, and practical AI workflows. Instead of just delivering code, he aligns technical decisions with business conversion and user retention.",
    keywords: ["differentiator", "unique", "advantage", "why rayan", "stand out"],
    synonyms: ["why work with rayan", "what makes him special", "value proposition"],
    relatedQuestions: ["about-04", "skills-01", "services-01"],
  },
  {
    id: "about-09",
    category: "ABOUT RAYAN",
    question: "What are Rayan's primary areas of focus right now?",
    answer:
      "His primary focus is advancing MedMaster AI toward its 2027 launch, expanding ARVÉN venture products, developing bespoke client web platforms, and optimizing Shopify e-commerce experiences.",
    keywords: ["focus", "current work", "priorities", "now", "goals", "initiatives"],
    synonyms: ["what is rayan working on currently", "current projects", "what is on his roadmap"],
    relatedQuestions: ["medmaster-01", "arven-01", "other-01"],
  },
  {
    id: "about-10",
    category: "ABOUT RAYAN",
    question: "Does Rayan work with international clients?",
    answer:
      "Yes. Although based in Karachi, Rayan collaborates with international clients, startups, and remote teams across various time zones.",
    keywords: ["international", "global", "remote", "clients", "worldwide", "time zones"],
    synonyms: ["does he work globally", "can overseas clients hire rayan", "remote work"],
    relatedQuestions: ["about-03", "collab-06", "contact-01"],
    actionLink: { label: "Contact Rayan", href: "#contact" },
  },
  {
    id: "about-11",
    category: "ABOUT RAYAN",
    question: "What is Rayan's background in AI building?",
    answer:
      "Rayan utilizes modern LLM APIs, prompt engineering pipelines, and AI-assisted workflows to prototype and develop educational and utility tools, such as the clinical reasoning engine in MedMaster AI.",
    keywords: ["ai background", "ai builder", "experience", "llm", "workflows"],
    synonyms: ["how does rayan use ai", "is rayan an ai engineer", "ai expertise"],
    relatedQuestions: ["skills-04", "medmaster-01", "services-04"],
  },
  {
    id: "about-12",
    category: "ABOUT RAYAN",
    question: "What languages or communication methods does Rayan use?",
    answer:
      "Rayan communicates professionally in English and Urdu, maintaining clear asynchronous project updates, documentation, and structured video or chat syncs.",
    keywords: ["languages", "communication", "english", "urdu", "async", "updates"],
    synonyms: ["what language does rayan speak", "communication style", "how does he collaborate"],
    relatedQuestions: ["collab-05", "about-03", "contact-01"],
  },
  {
    id: "about-13",
    category: "ABOUT RAYAN",
    question: "What is Rayan's vision for ARVÉN?",
    answer:
      "Rayan's vision for ARVÉN is to build an independent holding and innovation lab that incubates high-utility software products, AI platforms, and creative commerce ventures.",
    keywords: ["vision", "arven", "future", "ambition", "goals", "venture lab"],
    synonyms: ["what is the goal of arven", "arven roadmap", "long term vision"],
    relatedQuestions: ["arven-01", "arven-02", "about-09"],
  },
  {
    id: "about-14",
    category: "ABOUT RAYAN",
    question: "Where can I view Rayan's official portfolio online?",
    answer:
      "Rayan's official portfolio is deployed at https://rayanzaib.vercel.app with complete case studies, service breakdowns, and project demos.",
    keywords: ["website", "portfolio", "url", "link", "online", "vercel"],
    synonyms: ["what is rayan's website", "where is his portfolio", "live portfolio url"],
    relatedQuestions: ["about-01", "contact-02", "other-01"],
    actionLink: { label: "Visit Portfolio Home", href: "https://rayanzaib.vercel.app" },
  },
  {
    id: "about-15",
    category: "ABOUT RAYAN",
    question: "How can I learn more about Rayan's story?",
    answer:
      "You can explore the About section of this portfolio to read about his builder journey, or connect with him directly on LinkedIn at https://www.linkedin.com/in/rayan-zaib-225b5a328/.",
    keywords: ["story", "journey", "learn more", "read", "linkedin", "about"],
    synonyms: ["more details about rayan", "where can i read his bio", "founder story"],
    relatedQuestions: ["about-01", "about-05", "contact-02"],
    actionLink: { label: "Read Story", href: "#about" },
  },

  // =========================================================================
  // CATEGORY 2 — SKILLS AND EXPERTISE (10 questions: skills-01 to skills-10)
  // =========================================================================
  {
    id: "skills-01",
    category: "SKILLS AND EXPERTISE",
    question: "What is Rayan's technical stack?",
    answer:
      "Rayan's core stack includes Next.js (App Router), React 18, TypeScript, Tailwind CSS, Framer Motion, Three.js/WebGL, Node.js, and Supabase/PostgreSQL.",
    keywords: ["tech stack", "technologies", "languages", "tools", "frameworks", "stack"],
    synonyms: ["what tech does rayan use", "which programming languages", "development tools"],
    relatedQuestions: ["skills-02", "skills-03", "services-01"],
  },
  {
    id: "skills-02",
    category: "SKILLS AND EXPERTISE",
    question: "What frontend technologies does Rayan specialize in?",
    answer:
      "He specializes in Next.js 14, React, strict TypeScript, Tailwind CSS, component-driven design systems, Framer Motion micro-interactions, and responsive mobile-first UI architecture.",
    keywords: ["frontend", "react", "nextjs", "typescript", "tailwind", "ui"],
    synonyms: ["frontend skills", "ui development stack", "web frontend"],
    relatedQuestions: ["skills-01", "skills-05", "services-05"],
  },
  {
    id: "skills-03",
    category: "SKILLS AND EXPERTISE",
    question: "Does Rayan have 3D and creative motion experience?",
    answer:
      "Yes. Rayan integrates Three.js for interactive 3D web geometry (such as the interactive 3D brand signature on this portfolio) and Framer Motion for sophisticated, accessible motion choreography.",
    keywords: ["threejs", "3d", "motion", "creative developer", "webgl", "animation"],
    synonyms: ["does rayan know threejs", "3d animation skills", "interactive graphics"],
    relatedQuestions: ["skills-01", "skills-05", "about-08"],
  },
  {
    id: "skills-04",
    category: "SKILLS AND EXPERTISE",
    question: "What are Rayan's AI integration capabilities?",
    answer:
      "Rayan integrates modern LLM APIs, builds streaming conversational interfaces, designs prompt pipelines, and engineers specialized education workflows like MedMaster AI's MCQ diagnostic reasoning system.",
    keywords: ["ai skills", "llm", "ai integration", "prompt engineering", "ai capabilities"],
    synonyms: ["can rayan build ai apps", "ai engineering", "llm development"],
    relatedQuestions: ["medmaster-01", "skills-01", "services-04"],
  },
  {
    id: "skills-05",
    category: "SKILLS AND EXPERTISE",
    question: "How does Rayan approach UI and UX design?",
    answer:
      "Rayan emphasizes clear visual hierarchy, accessible color contrast, tactile feedback, intuitive navigation funnels, and dark-mode precision without visual clutter.",
    keywords: ["ui ux", "design", "interface", "experience", "hierarchy", "contrast"],
    synonyms: ["is rayan a designer", "ui/ux philosophy", "design skills"],
    relatedQuestions: ["skills-02", "services-06", "about-05"],
  },
  {
    id: "skills-06",
    category: "SKILLS AND EXPERTISE",
    question: "Does Rayan write clean, type-safe TypeScript code?",
    answer:
      "Yes. Rayan writes strict, well-typed TypeScript code without sloppy any-casting, ensuring long-term maintainability, self-documenting codebases, and zero runtime crashes.",
    keywords: ["typescript", "type safety", "clean code", "maintainability", "quality"],
    synonyms: ["is his code clean", "does he use typescript", "type safe code"],
    relatedQuestions: ["skills-01", "skills-02", "about-06"],
  },
  {
    id: "skills-07",
    category: "SKILLS AND EXPERTISE",
    question: "What backend and database solutions does Rayan use?",
    answer:
      "For backend functionality, Rayan utilizes Node.js, Next.js server actions and API route handlers, REST APIs, Supabase, and PostgreSQL.",
    keywords: ["backend", "database", "supabase", "postgres", "node", "api"],
    synonyms: ["what database does he use", "backend stack", "server development"],
    relatedQuestions: ["skills-01", "services-01", "medmaster-04"],
  },
  {
    id: "skills-08",
    category: "SKILLS AND EXPERTISE",
    question: "What are Rayan's Shopify development skills?",
    answer:
      "Rayan builds custom Shopify themes, optimizes Liquid templates, integrates Storefront APIs, improves mobile cart drawers, and conducts conversion rate optimization (CRO) audits.",
    keywords: ["shopify skills", "liquid", "ecommerce", "storefront", "cro", "themes"],
    synonyms: ["is rayan a shopify expert", "shopify capabilities", "ecommerce skills"],
    relatedQuestions: ["shopify-01", "shopify-02", "services-02"],
  },
  {
    id: "skills-09",
    category: "SKILLS AND EXPERTISE",
    question: "How does Rayan optimize web performance and Core Web Vitals?",
    answer:
      "He optimizes assets using modern WebP/AVIF formats, implements bundle-splitting, minimizes third-party scripts, utilizes static generation (SSG) where appropriate, and ensures sub-second initial loads.",
    keywords: ["performance", "speed", "core web vitals", "optimization", "fast"],
    synonyms: ["how fast are his sites", "performance optimization", "page speed"],
    relatedQuestions: ["skills-02", "services-03", "shopify-03"],
  },
  {
    id: "skills-10",
    category: "SKILLS AND EXPERTISE",
    question: "Does Rayan practice mobile-first responsive design?",
    answer:
      "Yes. Every interface Rayan develops is designed and tested across small mobile viewports (320px–430px), tablets, laptops, and ultra-wide desktop monitors.",
    keywords: ["mobile first", "responsive", "mobile design", "cross device", "breakpoints"],
    synonyms: ["does the site work on mobile", "mobile compatibility", "responsive web"],
    relatedQuestions: ["skills-05", "services-01", "about-06"],
  },

  // =========================================================================
  // CATEGORY 3 — SERVICES (10 questions: services-01 to services-10)
  // =========================================================================
  {
    id: "services-01",
    category: "SERVICES",
    question: "What services does Rayan offer?",
    answer:
      "Rayan offers Custom Website Development, Shopify Development & Store Setup, eCommerce Design & Optimization, AI-Powered Product Development, Frontend Engineering, and Website UI/UX Implementation.",
    keywords: ["services", "offerings", "what can he do", "hire", "solutions", "packages"],
    synonyms: ["what services are available", "what can rayan build for me", "service catalog"],
    relatedQuestions: ["services-02", "services-03", "services-04"],
    actionLink: { label: "Explore All Services", href: "#services" },
  },
  {
    id: "services-02",
    category: "SERVICES",
    question: "Tell me about Rayan's Custom Website Development service.",
    answer:
      "Rayan builds bespoke web platforms using Next.js App Router and TypeScript. Deliverables include responsive mobile-first layouts, SEO meta architectures, high Core Web Vitals, and turnkey Vercel deployment.",
    keywords: ["custom website", "web development", "nextjs website", "bespoke web"],
    synonyms: ["build a website", "website creation", "custom web app"],
    relatedQuestions: ["services-01", "skills-01", "collab-01"],
    actionLink: { label: "Inquire About Web Dev", href: "#contact" },
  },
  {
    id: "services-03",
    category: "SERVICES",
    question: "Tell me about Rayan's Shopify & eCommerce services.",
    answer:
      "He provides complete Shopify store creation, theme customization, Liquid tweaks, custom product page layouts, high-converting cart drawers, and payment/shipping gateway integration.",
    keywords: ["shopify service", "ecommerce setup", "store setup", "liquid development"],
    synonyms: ["shopify store development", "build a shopify store", "ecommerce help"],
    relatedQuestions: ["shopify-01", "shopify-02", "services-01"],
    actionLink: { label: "Inquire About Shopify", href: "#contact" },
  },
  {
    id: "services-04",
    category: "SERVICES",
    question: "Tell me about Rayan's AI-Powered Product Development service.",
    answer:
      "Rayan helps founders build functional AI web tools, interactive conversational interfaces, prompt pipelines, and specialized educational or SaaS dashboards powered by modern LLM workflows.",
    keywords: ["ai service", "ai product dev", "ai apps", "llm tools", "saas"],
    synonyms: ["build an ai app", "ai product consulting", "ai development"],
    relatedQuestions: ["medmaster-01", "skills-04", "services-01"],
    actionLink: { label: "Discuss AI Project", href: "#contact" },
  },
  {
    id: "services-05",
    category: "SERVICES",
    question: "Tell me about Rayan's Frontend Engineering service.",
    answer:
      "For design teams and startups, Rayan transforms Figma mockups into pixel-perfect, accessible, and high-performance React/Next.js code with Framer Motion transitions and strict TypeScript.",
    keywords: ["frontend engineering", "figma to code", "react developer", "pixel perfect"],
    synonyms: ["turn figma to code", "contract frontend developer", "react development"],
    relatedQuestions: ["skills-02", "skills-06", "services-01"],
  },
  {
    id: "services-06",
    category: "SERVICES",
    question: "Tell me about Rayan's eCommerce Design & Optimization service.",
    answer:
      "This service focuses on speed audits, UX friction removal, mobile checkout streamlining, and conversion rate optimization (CRO) to help existing e-commerce stores turn visitors into paying buyers.",
    keywords: ["cro", "ecommerce optimization", "speed audit", "checkout optimization"],
    synonyms: ["improve store sales", "conversion rate audit", "shopify optimization"],
    relatedQuestions: ["services-03", "shopify-03", "shopify-01"],
  },
  {
    id: "services-07",
    category: "SERVICES",
    question: "Tell me about Rayan's UI/UX Implementation service.",
    answer:
      "Rayan upgrades outdated interfaces into modern design systems with consistent typography, cohesive dark/light palettes, intuitive user funnels, and reusable component libraries.",
    keywords: ["uiux implementation", "redesign", "design system", "revamp", "modernize"],
    synonyms: ["redesign my website", "ui refresh", "upgrade website interface"],
    relatedQuestions: ["services-01", "skills-05", "about-05"],
  },
  {
    id: "services-08",
    category: "SERVICES",
    question: "Who are Rayan's services ideal for?",
    answer:
      "His services are tailored for independent founders, early-stage startups, D2C brands, design agencies, and businesses looking for a direct, high-accountability technical partner.",
    keywords: ["target audience", "clients", "ideal for", "startups", "founders"],
    synonyms: ["who should hire rayan", "who does rayan work with", "client profile"],
    relatedQuestions: ["services-01", "collab-01", "about-07"],
  },
  {
    id: "services-09",
    category: "SERVICES",
    question: "How are deliverables structured in Rayan's client projects?",
    answer:
      "Projects follow milestone-based scopes with transparent technical breakdowns, clear deliverables, staging previews on Vercel, and clean repository handoffs.",
    keywords: ["deliverables", "milestones", "scope", "workflow", "handoff"],
    synonyms: ["how does a project run", "what is included in delivery", "project phases"],
    relatedQuestions: ["collab-04", "collab-05", "services-01"],
  },
  {
    id: "services-10",
    category: "SERVICES",
    question: "How do I request a quote or project proposal from Rayan?",
    answer:
      "You can submit an inquiry through the interactive contact form on this portfolio, or email him directly at rayanzaib.support@gmail.com with your project requirements.",
    keywords: ["quote", "proposal", "estimate", "pricing", "inquire", "contact"],
    synonyms: ["how much does it cost", "get a project estimate", "request a quote"],
    relatedQuestions: ["contact-01", "collab-03", "services-01"],
    actionLink: { label: "Open Contact Form", href: "#contact" },
  },

  // =========================================================================
  // CATEGORY 4 — MEDMASTER AI (15 questions: medmaster-01 to medmaster-15)
  // =========================================================================
  {
    id: "medmaster-01",
    category: "MEDMASTER AI",
    question: "What is MedMaster AI?",
    answer:
      "MedMaster AI is an AI-powered medical and science education platform engineered under ARVÉN to help medical students and professionals master complex clinical MCQs through AI-guided explanations.",
    keywords: ["medmaster ai", "medical", "edtech", "mcq", "clinical", "learning"],
    synonyms: ["tell me about medmaster", "what is medmaster", "medmaster overview"],
    relatedQuestions: ["medmaster-02", "medmaster-03", "arven-01"],
    actionLink: { label: "Try MedMaster AI Demo", href: "https://medmaster-demoversion.vercel.app/" },
  },
  {
    id: "medmaster-02",
    category: "MEDMASTER AI",
    question: "What is the planned main launch date for MedMaster AI?",
    answer:
      "The full, production-grade launch of MedMaster AI is scheduled for 1 January 2027 under ARVÉN, following extensive clinical validation and curriculum expansion.",
    keywords: ["launch date", "january 1 2027", "release", "timeline", "when"],
    synonyms: ["when is medmaster launching", "medmaster release date", "launch timeline"],
    relatedQuestions: ["medmaster-01", "medmaster-03", "medmaster-08"],
  },
  {
    id: "medmaster-03",
    category: "MEDMASTER AI",
    question: "Is there a live demo available for MedMaster AI?",
    answer:
      "Yes, a functional interactive demo version is live and accessible at https://medmaster-demoversion.vercel.app/.",
    keywords: ["demo", "try", "prototype", "live", "link", "test"],
    synonyms: ["where can i test medmaster", "is there a medmaster demo", "demo link"],
    relatedQuestions: ["medmaster-01", "medmaster-04", "medmaster-02"],
    actionLink: { label: "Open Live Demo", href: "https://medmaster-demoversion.vercel.app/" },
  },
  {
    id: "medmaster-04",
    category: "MEDMASTER AI",
    question: "What problem does MedMaster AI solve for medical students?",
    answer:
      "Traditional question banks often fail to explain why wrong options are incorrect. MedMaster AI deconstructs each question with differential diagnostic logic, clarifying concepts on demand.",
    keywords: ["problem", "solution", "medical students", "rationale", "mcq bank"],
    synonyms: ["why was medmaster built", "what issue does it solve", "pain point"],
    relatedQuestions: ["medmaster-01", "medmaster-05", "medmaster-06"],
  },
  {
    id: "medmaster-05",
    category: "MEDMASTER AI",
    question: "What core features are included in MedMaster AI?",
    answer:
      "Key features include a custom question engine with immediate diagnostic feedback, targeted topic revision, adaptive testing based on weak areas, and a distraction-free clinical interface.",
    keywords: ["features", "capabilities", "practice tests", "question engine", "feedback"],
    synonyms: ["what can medmaster do", "medmaster feature list", "tools in medmaster"],
    relatedQuestions: ["medmaster-01", "medmaster-04", "medmaster-07"],
  },
  {
    id: "medmaster-06",
    category: "MEDMASTER AI",
    question: "What is Rayan's role in MedMaster AI?",
    answer:
      "Rayan is the Founder, Product Architect, and Lead Developer of MedMaster AI. He designed the UX architecture, developed the full frontend, and engineered the AI prompt workflows.",
    keywords: ["role", "founder", "architect", "lead developer", "creator"],
    synonyms: ["did rayan create medmaster", "what did rayan do on medmaster", "his contribution"],
    relatedQuestions: ["medmaster-01", "about-01", "arven-01"],
  },
  {
    id: "medmaster-07",
    category: "MEDMASTER AI",
    question: "What tech stack powers MedMaster AI?",
    answer:
      "MedMaster AI is built with Next.js, TypeScript, Tailwind CSS, Supabase for authentication and data storage, and AI inference workflows for clinical reasoning.",
    keywords: ["tech stack", "nextjs", "supabase", "typescript", "tailwind", "ai inference"],
    synonyms: ["how is medmaster built", "technologies behind medmaster", "stack"],
    relatedQuestions: ["skills-01", "medmaster-01", "skills-04"],
  },
  {
    id: "medmaster-08",
    category: "MEDMASTER AI",
    question: "Is MedMaster AI a finished product or an active venture?",
    answer:
      "MedMaster AI has an active, working prototype currently in testing and feedback refinement, with the complete commercial platform slated for release on 1 January 2027.",
    keywords: ["status", "prototype", "development", "active venture", "roadmap"],
    synonyms: ["is medmaster complete", "current state of medmaster", "is it ready"],
    relatedQuestions: ["medmaster-02", "medmaster-03", "arven-01"],
  },
  {
    id: "medmaster-09",
    category: "MEDMASTER AI",
    question: "How does the AI clinical reasoning engine work in MedMaster?",
    answer:
      "The engine analyzes the medical scenario presented in an MCQ, validates the correct diagnosis, and breaks down the pathophysiology behind why each distractor is inaccurate.",
    keywords: ["reasoning engine", "diagnostic", "pathophysiology", "distractor", "logic"],
    synonyms: ["how does the ai work", "explain the ai feature", "clinical explanations"],
    relatedQuestions: ["medmaster-05", "skills-04", "medmaster-01"],
  },
  {
    id: "medmaster-10",
    category: "MEDMASTER AI",
    question: "Does MedMaster AI support mobile study?",
    answer:
      "Yes. The interface is engineered with a mobile-first responsive layout so medical candidates can practice clinical questions seamlessly on smartphones, tablets, and laptops.",
    keywords: ["mobile study", "responsive", "smartphone", "on the go", "tablet"],
    synonyms: ["can i use medmaster on phone", "is medmaster mobile friendly", "mobile app"],
    relatedQuestions: ["skills-10", "medmaster-01", "medmaster-05"],
  },
  {
    id: "medmaster-11",
    category: "MEDMASTER AI",
    question: "What is the parent brand behind MedMaster AI?",
    answer:
      "MedMaster AI is an official product and venture incubated under ARVÉN, Rayan Zaib's technology and venture studio.",
    keywords: ["parent brand", "arven", "holding", "incubated", "venture"],
    synonyms: ["who owns medmaster", "is medmaster under arven", "company behind medmaster"],
    relatedQuestions: ["arven-01", "arven-02", "medmaster-01"],
  },
  {
    id: "medmaster-12",
    category: "MEDMASTER AI",
    question: "Can medical educators or institutions pilot MedMaster AI?",
    answer:
      "Yes. Rayan welcomes conversations with medical educators, tutors, and test-takers to gather feedback and explore educational pilot collaborations.",
    keywords: ["pilot", "educators", "institutions", "collaborate", "partnership"],
    synonyms: ["can teachers use medmaster", "medical school pilot", "institutional demo"],
    relatedQuestions: ["collab-01", "contact-01", "medmaster-03"],
  },
  {
    id: "medmaster-13",
    category: "MEDMASTER AI",
    question: "How does MedMaster AI help with medical exam preparation?",
    answer:
      "By focusing on active recall, diagnostic discrimination, and immediate clarity on distractor options, it builds high-yield exam readiness faster than passive reading.",
    keywords: ["exam prep", "active recall", "usmle", "plab", "board exams", "high yield"],
    synonyms: ["does it help for exams", "board exam preparation", "active recall study"],
    relatedQuestions: ["medmaster-04", "medmaster-05", "medmaster-01"],
  },
  {
    id: "medmaster-14",
    category: "MEDMASTER AI",
    question: "Does MedMaster AI hallucinate medical facts?",
    answer:
      "The system is designed with structured prompts and medical curriculum guardrails to ground explanations in verified clinical concepts, prioritizing accuracy over speculative generation.",
    keywords: ["hallucination", "accuracy", "clinical validity", "guardrails", "safety"],
    synonyms: ["is medmaster accurate", "does it make up medical answers", "safe to use"],
    relatedQuestions: ["medmaster-09", "skills-04", "medmaster-04"],
  },
  {
    id: "medmaster-15",
    category: "MEDMASTER AI",
    question: "Where can I read the full case study for MedMaster AI?",
    answer:
      "You can read the full case study in this portfolio under the Work section at /work/medmaster-ai.",
    keywords: ["case study", "read case study", "deep dive", "work page", "details"],
    synonyms: ["medmaster case study", "where is the writeup", "full project review"],
    relatedQuestions: ["medmaster-01", "other-01", "about-14"],
    actionLink: { label: "Read Case Study", href: "/work/medmaster-ai" },
  },

  // =========================================================================
  // CATEGORY 5 — ARVÉN (10 questions: arven-01 to arven-10)
  // =========================================================================
  {
    id: "arven-01",
    category: "ARVÉN",
    question: "What is ARVÉN?",
    answer:
      "ARVÉN is the founding umbrella brand, holding entity, and technology venture lab of Rayan Zaib. It drives his proprietary digital products, software initiatives, and educational platforms.",
    keywords: ["arven", "parent company", "holding", "venture lab", "studio", "umbrella"],
    synonyms: ["tell me about arven", "what does arven do", "arven overview"],
    relatedQuestions: ["arven-02", "arven-03", "about-01"],
    actionLink: { label: "Explore ARVÉN Ecosystem", href: "#ecosystem" },
  },
  {
    id: "arven-02",
    category: "ARVÉN",
    question: "What is the relationship between Rayan Zaib and ARVÉN?",
    answer:
      "Rayan Zaib is the founder of ARVÉN. He operates all his digital ventures, technology tools, and client services under the ARVÉN umbrella.",
    keywords: ["relationship", "founder", "owner", "venture", "rayan zaib"],
    synonyms: ["who founded arven", "is rayan the owner of arven", "rayan's role in arven"],
    relatedQuestions: ["arven-01", "about-01", "arven-04"],
  },
  {
    id: "arven-03",
    category: "ARVÉN",
    question: "What products are part of the ARVÉN ecosystem?",
    answer:
      "The ARVÉN ecosystem includes MedMaster AI (medical EdTech), Social Umbralea (content publishing suite), Excel Learning Hub (spreadsheet training), and upcoming software utilities.",
    keywords: ["ecosystem", "ventures", "products", "portfolio of brands", "subsidiaries"],
    synonyms: ["what ventures are under arven", "arven products", "all arven brands"],
    relatedQuestions: ["medmaster-01", "social-01", "other-03"],
    actionLink: { label: "View Ecosystem", href: "#ecosystem" },
  },
  {
    id: "arven-04",
    category: "ARVÉN",
    question: "Is ARVÉN a registered company or a venture lab?",
    answer:
      "ARVÉN operates as Rayan's personal brand umbrella and digital venture studio through which he incubates software products and delivers client engineering.",
    keywords: ["venture studio", "entity", "company structure", "venture lab"],
    synonyms: ["what kind of company is arven", "is arven a startup studio", "venture format"],
    relatedQuestions: ["arven-01", "about-07", "arven-05"],
  },
  {
    id: "arven-05",
    category: "ARVÉN",
    question: "What is the difference between ARVÉN and RAYVÉN?",
    answer:
      "ARVÉN is the technology holding and digital venture studio. RAYVÉN, by contrast, is a distinct streetwear and apparel brand concept and is not the technology parent company.",
    keywords: ["rayven", "difference", "clothing", "streetwear", "distinction", "apparel"],
    synonyms: ["is rayven the same as arven", "what is rayven", "arven vs rayven"],
    relatedQuestions: ["arven-01", "about-01", "arven-06"],
  },
  {
    id: "arven-06",
    category: "ARVÉN",
    question: "What does the name ARVÉN stand for?",
    answer:
      "ARVÉN represents a modern, forward-thinking aesthetic—blending innovation, design discipline, and structured venture creation.",
    keywords: ["meaning", "name", "origin", "symbolism", "branding"],
    synonyms: ["what does the word arven mean", "why the name arven", "brand name meaning"],
    relatedQuestions: ["arven-01", "about-05", "arven-07"],
  },
  {
    id: "arven-07",
    category: "ARVÉN",
    question: "How does ARVÉN finance its proprietary products?",
    answer:
      "ARVÉN balances bespoke client engineering and consulting revenue with long-term internal software equity, allowing agile bootstrapping without premature external debt.",
    keywords: ["business model", "bootstrap", "funding", "revenue", "equity", "finance"],
    synonyms: ["how is arven funded", "does arven have investors", "bootstrapped"],
    relatedQuestions: ["arven-01", "about-09", "collab-01"],
  },
  {
    id: "arven-08",
    category: "ARVÉN",
    question: "Where can I view the ARVÉN section on this website?",
    answer:
      "You can scroll to the '#ecosystem' section on the homepage to explore the full interactive ARVÉN venture grid and product breakdown.",
    keywords: ["ecosystem section", "where to find", "homepage", "grid", "navigation"],
    synonyms: ["show me arven section", "arven on portfolio", "ecosystem link"],
    relatedQuestions: ["arven-01", "arven-03", "about-14"],
    actionLink: { label: "Jump to Ecosystem", href: "#ecosystem" },
  },
  {
    id: "arven-09",
    category: "ARVÉN",
    question: "Can I partner or invest in an ARVÉN venture?",
    answer:
      "Yes. Rayan is open to strategic partnerships, distribution collaborations, and technical co-development conversations for ARVÉN ventures like MedMaster AI.",
    keywords: ["partner", "invest", "investment", "collaboration", "strategic"],
    synonyms: ["how can i invest in arven", "partner with arven", "business development"],
    relatedQuestions: ["collab-01", "contact-01", "medmaster-12"],
    actionLink: { label: "Discuss Partnership", href: "#contact" },
  },
  {
    id: "arven-10",
    category: "ARVÉN",
    question: "What is ARVÉN's long-term product vision?",
    answer:
      "The long-term vision is to establish a respected suite of AI-first micro-SaaS, educational platforms, and digital tools that provide genuine utility to thousands of global users.",
    keywords: ["long term vision", "future", "roadmap", "goals", "milestones"],
    synonyms: ["where is arven going", "arven in 5 years", "future of arven"],
    relatedQuestions: ["arven-01", "about-13", "medmaster-02"],
  },

  // =========================================================================
  // CATEGORY 6 — SOCIAL UMBRALEA (10 questions: social-01 to social-10)
  // =========================================================================
  {
    id: "social-01",
    category: "SOCIAL UMBRALEA",
    question: "What is Social Umbralea?",
    answer:
      "Social Umbralea is a social media publishing platform and brand management suite created by Rayan Zaib under ARVÉN, with the official tagline 'One Upload. Everywhere.'",
    keywords: ["social umbralea", "tagline", "one upload everywhere", "social media", "publishing"],
    synonyms: ["tell me about social umbralea", "what is social umbralea", "social media platform"],
    relatedQuestions: ["social-02", "social-03", "arven-01"],
    actionLink: { label: "Read Case Study", href: "/work/social-umbralea" },
  },
  {
    id: "social-02",
    category: "SOCIAL UMBRALEA",
    question: "What is the core tagline of Social Umbralea?",
    answer:
      "The official tagline of Social Umbralea is 'One Upload. Everywhere.' It reflects the core value of writing or scheduling content once and publishing across channels.",
    keywords: ["tagline", "one upload everywhere", "slogan", "branding", "mission"],
    synonyms: ["what is the slogan", "social umbralea tagline", "motto"],
    relatedQuestions: ["social-01", "social-04", "social-05"],
  },
  {
    id: "social-03",
    category: "SOCIAL UMBRALEA",
    question: "What problem does Social Umbralea address?",
    answer:
      "Creators and small agencies currently juggle bloated, fragmented, and overpriced social media dashboards that make simple daily publishing feel slow and tedious.",
    keywords: ["problem", "solution", "fragmentation", "clutter", "creators", "agencies"],
    synonyms: ["why build social umbralea", "what problem does it solve", "why is it needed"],
    relatedQuestions: ["social-01", "social-04", "about-06"],
  },
  {
    id: "social-04",
    category: "SOCIAL UMBRALEA",
    question: "What are the main features of Social Umbralea?",
    answer:
      "Features include a unified multi-account scheduler, a visual content calendar with status cards, a shared brand asset library, and smart formatting previews for major social graphs.",
    keywords: ["features", "content calendar", "scheduler", "asset library", "previews"],
    synonyms: ["what can social umbralea do", "feature list", "capabilities"],
    relatedQuestions: ["social-01", "social-05", "social-06"],
  },
  {
    id: "social-05",
    category: "SOCIAL UMBRALEA",
    question: "What is the current development status of Social Umbralea?",
    answer:
      "Social Umbralea is in active development as a product concept and interface architecture, with UX prototypes ready for official social API integrations.",
    keywords: ["status", "active development", "in progress", "roadmap", "stage"],
    synonyms: ["is social umbralea live", "can i use it now", "current stage"],
    relatedQuestions: ["social-01", "social-07", "other-01"],
  },
  {
    id: "social-06",
    category: "SOCIAL UMBRALEA",
    question: "What technologies were used to design Social Umbralea?",
    answer:
      "The prototype is built with Next.js, TypeScript, Tailwind CSS, clean REST API patterns, and modern cloud asset storage structures.",
    keywords: ["tech stack", "nextjs", "typescript", "tailwind", "rest api"],
    synonyms: ["how is it built", "social umbralea stack", "technologies"],
    relatedQuestions: ["skills-01", "social-01", "skills-02"],
  },
  {
    id: "social-07",
    category: "SOCIAL UMBRALEA",
    question: "What is Rayan's role in Social Umbralea?",
    answer:
      "Rayan is the Concept Architect and Lead Full-Stack UI Developer, responsible for the end-to-end interface design, state flow, and product definition.",
    keywords: ["role", "concept architect", "developer", "contribution", "creator"],
    synonyms: ["what did rayan do on this project", "rayan's involvement", "creator"],
    relatedQuestions: ["social-01", "about-01", "arven-01"],
  },
  {
    id: "social-08",
    category: "SOCIAL UMBRALEA",
    question: "Who is the primary audience for Social Umbralea?",
    answer:
      "The platform is designed specifically for independent content creators, solopreneurs, digital marketers, and boutique social media agencies.",
    keywords: ["audience", "target users", "creators", "marketers", "agencies"],
    synonyms: ["who is it for", "target customer", "who should use it"],
    relatedQuestions: ["social-01", "social-03", "services-08"],
  },
  {
    id: "social-09",
    category: "SOCIAL UMBRALEA",
    question: "Is Social Umbralea an official ARVÉN venture?",
    answer:
      "Yes. Social Umbralea is developed under ARVÉN as one of its proprietary SaaS product concepts.",
    keywords: ["arven venture", "holding", "brand", "product of arven", "saas"],
    synonyms: ["is it an arven product", "arven brand", "venture portfolio"],
    relatedQuestions: ["arven-01", "arven-03", "social-01"],
  },
  {
    id: "social-10",
    category: "SOCIAL UMBRALEA",
    question: "Where can I read the case study for Social Umbralea?",
    answer:
      "You can read the full case study breakdown at /work/social-umbralea on this portfolio website.",
    keywords: ["case study", "read more", "article", "work page", "breakdown"],
    synonyms: ["where is the case study", "social umbralea writeup", "project details"],
    relatedQuestions: ["social-01", "other-01", "about-14"],
    actionLink: { label: "Read Case Study", href: "/work/social-umbralea" },
  },

  // =========================================================================
  // CATEGORY 7 — OTHER PROJECTS (10 questions: other-01 to other-10)
  // =========================================================================
  {
    id: "other-01",
    category: "OTHER PROJECTS",
    question: "What major projects has Rayan built?",
    answer:
      "Rayan has built MedMaster AI (AI medical EdTech), Social Umbralea (social media scheduler), AO Spicy Grill (restaurant platform), Excel Learning Hub (interactive spreadsheet training), and custom Shopify storefronts.",
    keywords: ["projects", "portfolio work", "featured projects", "what has he built", "apps"],
    synonyms: ["list his projects", "all projects by rayan", "what has he worked on"],
    relatedQuestions: ["other-02", "other-03", "medmaster-01"],
    actionLink: { label: "View All Projects", href: "#work" },
  },
  {
    id: "other-02",
    category: "OTHER PROJECTS",
    question: "What is AO Spicy Grill?",
    answer:
      "AO Spicy Grill is a live digital restaurant portal and online menu engineered for a dining destination, featuring mouth-watering menus, mobile ordering, and sub-second loading speeds.",
    keywords: ["ao spicy grill", "restaurant", "menu", "hospitality", "food"],
    synonyms: ["tell me about ao spicy grill", "restaurant website", "food portal"],
    relatedQuestions: ["other-01", "other-04", "other-05"],
    actionLink: { label: "Visit AO Spicy Grill Live", href: "https://ao-spicy-grill.vercel.app/" },
  },
  {
    id: "other-03",
    category: "OTHER PROJECTS",
    question: "What is Excel Learning Hub?",
    answer:
      "Excel Learning Hub is an educational portal built by Rayan under ARVÉN that helps students and analysts master Microsoft Excel through formula cheat-sheets, business scenarios, and structured lessons.",
    keywords: ["excel learning hub", "spreadsheets", "excel", "formulas", "edtech"],
    synonyms: ["tell me about excel hub", "excel learning project", "spreadsheet training"],
    relatedQuestions: ["other-01", "arven-03", "other-06"],
    actionLink: { label: "Visit Excel Learning Hub", href: "https://excel-learning-hub-omega.vercel.app/" },
  },
  {
    id: "other-04",
    category: "OTHER PROJECTS",
    question: "What tech stack was used for AO Spicy Grill?",
    answer:
      "AO Spicy Grill was engineered with Next.js, React, Tailwind CSS, and deployed on the Vercel Edge Network for rapid localized content delivery.",
    keywords: ["ao spicy grill stack", "tech", "nextjs", "react", "tailwind"],
    synonyms: ["how was ao spicy grill built", "restaurant site stack"],
    relatedQuestions: ["other-02", "skills-01", "skills-09"],
  },
  {
    id: "other-05",
    category: "OTHER PROJECTS",
    question: "Is AO Spicy Grill currently live?",
    answer:
      "Yes. AO Spicy Grill is live in production at https://ao-spicy-grill.vercel.app/.",
    keywords: ["live", "url", "status", "production", "ao spicy grill"],
    synonyms: ["is the restaurant site live", "can i see ao spicy grill", "restaurant link"],
    relatedQuestions: ["other-02", "other-04", "about-14"],
    actionLink: { label: "Launch AO Spicy Grill", href: "https://ao-spicy-grill.vercel.app/" },
  },
  {
    id: "other-06",
    category: "OTHER PROJECTS",
    question: "Is Excel Learning Hub currently live?",
    answer:
      "Yes. Excel Learning Hub is live and actively accessible at https://excel-learning-hub-omega.vercel.app/.",
    keywords: ["excel learning hub live", "excel url", "live edtech", "link"],
    synonyms: ["is excel hub live", "where can i view excel learning hub", "excel link"],
    relatedQuestions: ["other-03", "arven-03", "about-14"],
    actionLink: { label: "Launch Excel Learning Hub", href: "https://excel-learning-hub-omega.vercel.app/" },
  },
  {
    id: "other-07",
    category: "OTHER PROJECTS",
    question: "What makes Excel Learning Hub unique?",
    answer:
      "Instead of long, passive video lectures, it offers search-as-you-type formula references (XLOOKUP, INDEX/MATCH) paired with real office use cases and concise syntax notes.",
    keywords: ["excel unique", "active learning", "formula index", "practical"],
    synonyms: ["why use excel learning hub", "how is excel hub different", "excel benefits"],
    relatedQuestions: ["other-03", "skills-05", "about-06"],
  },
  {
    id: "other-08",
    category: "OTHER PROJECTS",
    question: "What was Rayan's role in the AO Spicy Grill project?",
    answer:
      "Rayan was the Full-Stack Web Developer and UI Designer, responsible for the dark culinary aesthetic, performance optimization, menu filtering, and direct WhatsApp order links.",
    keywords: ["role", "ao spicy grill", "developer", "designer", "contribution"],
    synonyms: ["what did rayan do for ao spicy grill", "his work on restaurant site"],
    relatedQuestions: ["other-02", "services-01", "about-01"],
  },
  {
    id: "other-09",
    category: "OTHER PROJECTS",
    question: "Are case studies available for all of Rayan's projects?",
    answer:
      "Yes, detailed case study writeups covering problems, solutions, deliverables, and tech stacks are available under the /work/[slug] section of this website.",
    keywords: ["case studies", "writeups", "work", "slug", "deep dives"],
    synonyms: ["can i read case studies", "where are the project writeups", "project documentation"],
    relatedQuestions: ["other-01", "medmaster-15", "social-10"],
    actionLink: { label: "Browse Featured Work", href: "#work" },
  },
  {
    id: "other-10",
    category: "OTHER PROJECTS",
    question: "What upcoming projects is Rayan planning?",
    answer:
      "Beyond MedMaster AI's 2027 launch, Rayan is developing utility tools for creators, expanding ARVÉN product prototypes, and exploring new AI workflow micro-apps.",
    keywords: ["upcoming", "future projects", "next", "planning", "pipeline"],
    synonyms: ["what is next for rayan", "future software", "upcoming apps"],
    relatedQuestions: ["about-09", "arven-10", "medmaster-02"],
  },

  // =========================================================================
  // CATEGORY 8 — SHOPIFY AND ECOMMERCE (5 questions: shopify-01 to shopify-05)
  // =========================================================================
  {
    id: "shopify-01",
    category: "SHOPIFY AND ECOMMERCE",
    question: "What kind of Shopify stores does Rayan build?",
    answer:
      "Rayan builds custom, high-speed Shopify stores focused on D2C brands. He strips away theme bloat and engineers streamlined product detail pages, instant cart drawers, and frictionless mobile checkouts.",
    keywords: ["shopify", "ecommerce", "d2c", "custom stores", "theme development"],
    synonyms: ["can rayan build shopify stores", "shopify developer", "ecommerce expertise"],
    relatedQuestions: ["shopify-02", "shopify-03", "services-03"],
    actionLink: { label: "Explore Shopify Services", href: "#services" },
  },
  {
    id: "shopify-02",
    category: "SHOPIFY AND ECOMMERCE",
    question: "Can Rayan customize existing Shopify themes?",
    answer:
      "Yes. He customizes existing themes via Liquid, HTML, CSS, and modern JavaScript, adding bespoke sections, variant selectors, bundle builders, and upsell modules without sacrificing site speed.",
    keywords: ["customize", "liquid", "existing themes", "sections", "custom code"],
    synonyms: ["can he edit my shopify theme", "shopify liquid customization", "theme tweaks"],
    relatedQuestions: ["shopify-01", "shopify-04", "services-03"],
  },
  {
    id: "shopify-03",
    category: "SHOPIFY AND ECOMMERCE",
    question: "How does Rayan improve Shopify store conversion rates?",
    answer:
      "He conducts UX friction audits, eliminates slow tracking scripts, simplifies mobile product storytelling, highlights trust badges, and optimizes one-click add-to-cart flows.",
    keywords: ["conversion rate", "cro", "speed audit", "sales", "store optimization"],
    synonyms: ["how to increase shopify sales", "ecommerce conversion", "improve shopify store"],
    relatedQuestions: ["shopify-01", "services-06", "skills-09"],
  },
  {
    id: "shopify-04",
    category: "SHOPIFY AND ECOMMERCE",
    question: "Does Rayan handle payment and shipping configuration on Shopify?",
    answer:
      "Yes. He configures payment gateways, local and international shipping tiers, tax zones, email notifications, and essential app integrations.",
    keywords: ["payment", "shipping", "gateway", "taxes", "configuration", "apps"],
    synonyms: ["setup payments on shopify", "shipping rates setup", "store configuration"],
    relatedQuestions: ["shopify-01", "services-03", "collab-01"],
  },
  {
    id: "shopify-05",
    category: "SHOPIFY AND ECOMMERCE",
    question: "Why choose custom Shopify development over generic templates?",
    answer:
      "Generic templates often load heavy unused code, look identical to competitors, and perform poorly on mobile devices. Custom development ensures distinct brand credibility, sub-second speeds, and higher checkout conversion.",
    keywords: ["custom vs template", "speed", "branding", "advantage", "why custom"],
    synonyms: ["is custom shopify better", "why not use a free theme", "custom store benefits"],
    relatedQuestions: ["shopify-01", "shopify-03", "about-08"],
  },

  // =========================================================================
  // CATEGORY 9 — WORK AND COLLABORATION (10 questions: collab-01 to collab-10)
  // =========================================================================
  {
    id: "collab-01",
    category: "WORK AND COLLABORATION",
    question: "Is Rayan currently available for freelance or client work?",
    answer:
      "Yes. Rayan is available for select client projects, venture co-building, frontend engineering contracts, and e-commerce optimizations.",
    keywords: ["available", "availability", "freelance", "hire", "work together", "open"],
    synonyms: ["is rayan taking new clients", "can i hire him", "is he free for projects"],
    relatedQuestions: ["collab-02", "collab-03", "contact-01"],
    actionLink: { label: "Initiate Collaboration", href: "#contact" },
  },
  {
    id: "collab-02",
    category: "WORK AND COLLABORATION",
    question: "What types of collaboration does Rayan accept?",
    answer:
      "Rayan accepts end-to-end web builds, frontend contracts for startups, Shopify storefront setups, AI product MVP builds, and strategic technical consulting.",
    keywords: ["types of collaboration", "projects", "contracts", "mvp", "consulting"],
    synonyms: ["what projects does he take", "collaboration types", "how can we work"],
    relatedQuestions: ["collab-01", "services-01", "collab-04"],
  },
  {
    id: "collab-03",
    category: "WORK AND COLLABORATION",
    question: "What is Rayan's typical project pricing and budget structure?",
    answer:
      "Pricing depends on scope, complexity, and timeline. His contact form offers standard project tiers (such as $1,000–$3,000, $3,000–$6,000, and $6,000+), with fixed-price milestone options.",
    keywords: ["pricing", "budget", "cost", "rates", "fees", "how much"],
    synonyms: ["what are his rates", "project cost", "budget ranges"],
    relatedQuestions: ["collab-01", "services-10", "contact-01"],
    actionLink: { label: "Check Contact Form", href: "#contact" },
  },
  {
    id: "collab-04",
    category: "WORK AND COLLABORATION",
    question: "What is the typical workflow when working with Rayan?",
    answer:
      "The workflow starts with a discovery discussion to align on requirements, followed by milestone scoping, rapid iterative design/code staging on Vercel, client review, and seamless production deployment.",
    keywords: ["workflow", "process", "steps", "discovery", "timeline", "milestones"],
    synonyms: ["how do we start", "what is the process", "collaboration steps"],
    relatedQuestions: ["services-09", "collab-05", "about-06"],
  },
  {
    id: "collab-05",
    category: "WORK AND COLLABORATION",
    question: "How does Rayan keep clients updated during a project?",
    answer:
      "Rayan provides clear asynchronous updates, regular video demonstrations or Loom walkthroughs, live preview links on staging environments, and prompt responses via email or chat.",
    keywords: ["updates", "communication", "progress", "demos", "transparency"],
    synonyms: ["how will i know progress", "client updates", "communication during project"],
    relatedQuestions: ["about-12", "collab-04", "contact-01"],
  },
  {
    id: "collab-06",
    category: "WORK AND COLLABORATION",
    question: "Can Rayan work across different time zones?",
    answer:
      "Yes. Rayan has extensive experience coordinating asynchronously with founders across North America, Europe, the Middle East, and Asia.",
    keywords: ["time zones", "remote", "global", "async", "schedule"],
    synonyms: ["can he work with us clients", "time difference", "remote scheduling"],
    relatedQuestions: ["about-03", "about-10", "collab-01"],
  },
  {
    id: "collab-07",
    category: "WORK AND COLLABORATION",
    question: "Does Rayan provide post-launch support and maintenance?",
    answer:
      "Yes. Rayan offers post-launch maintenance, bug fixes, feature iterations, and technical handoff documentation to ensure long-term stability.",
    keywords: ["maintenance", "support", "post launch", "bug fixes", "handoff"],
    synonyms: ["do you support after launch", "maintenance retainer", "aftercare"],
    relatedQuestions: ["services-09", "collab-04", "services-01"],
  },
  {
    id: "collab-08",
    category: "WORK AND COLLABORATION",
    question: "Can Rayan sign a Non-Disclosure Agreement (NDA)?",
    answer:
      "Yes. Rayan respects intellectual property and client privacy, and is comfortable signing standard NDAs before reviewing sensitive business requirements.",
    keywords: ["nda", "confidentiality", "privacy", "agreement", "ip"],
    synonyms: ["will he sign an nda", "confidential project", "protect my idea"],
    relatedQuestions: ["collab-01", "collab-04", "contact-01"],
  },
  {
    id: "collab-09",
    category: "WORK AND COLLABORATION",
    question: "Does Rayan collaborate with other developers or designers?",
    answer:
      "Yes. Rayan integrates smoothly into existing teams, working alongside UI/UX designers, backend architects, and product managers.",
    keywords: ["team", "collaboration", "designers", "engineers", "cross functional"],
    synonyms: ["can he join our team", "works with designers", "team player"],
    relatedQuestions: ["services-05", "about-07", "skills-06"],
  },
  {
    id: "collab-10",
    category: "WORK AND COLLABORATION",
    question: "What is Rayan's response time for new inquiries?",
    answer:
      "Rayan typically reviews and responds to serious project inquiries within 24 hours.",
    keywords: ["response time", "turnaround", "how fast", "inquiry", "reply"],
    synonyms: ["when will he reply", "how fast does he respond", "response window"],
    relatedQuestions: ["collab-01", "contact-01", "contact-05"],
  },

  // =========================================================================
  // CATEGORY 10 — CONTACT AND SOCIAL MEDIA (5 questions: contact-01 to contact-05)
  // =========================================================================
  {
    id: "contact-01",
    category: "CONTACT AND SOCIAL MEDIA",
    question: "What is Rayan's official email address?",
    answer:
      "You can reach Rayan for business inquiries, creator collaborations, or direct projects at rayanzaib.support@gmail.com.",
    keywords: ["email", "contact", "reach", "inbox", "support", "address"],
    synonyms: ["how can i email rayan", "what is his email", "send an email"],
    relatedQuestions: ["contact-02", "contact-05", "collab-01"],
    actionLink: { label: "Email Rayan Now", href: "mailto:rayanzaib.support@gmail.com" },
  },
  {
    id: "contact-02",
    category: "CONTACT AND SOCIAL MEDIA",
    question: "Where can I find Rayan Zaib on LinkedIn?",
    answer:
      "You can connect with Rayan on LinkedIn at https://www.linkedin.com/in/rayan-zaib-225b5a328/ for professional updates and discussions.",
    keywords: ["linkedin", "social", "profile", "connect", "network"],
    synonyms: ["rayan linkedin profile", "find him on linkedin", "linkedin link"],
    relatedQuestions: ["contact-01", "contact-04", "about-15"],
    actionLink: { label: "Visit LinkedIn Profile", href: "https://www.linkedin.com/in/rayan-zaib-225b5a328/" },
  },
  {
    id: "contact-03",
    category: "CONTACT AND SOCIAL MEDIA",
    question: "How can I contact Rayan through this website?",
    answer:
      "You can use the interactive contact form at the bottom of the page in the '#contact' section, where you can specify your project type, budget, and details.",
    keywords: ["contact form", "website form", "reach out", "send message", "inquiry"],
    synonyms: ["how do i get in touch", "contact section", "message form"],
    relatedQuestions: ["contact-01", "collab-03", "collab-01"],
    actionLink: { label: "Jump to Contact Form", href: "#contact" },
  },
  {
    id: "contact-04",
    category: "CONTACT AND SOCIAL MEDIA",
    question: "Does Rayan have other social channels or platforms?",
    answer:
      "Rayan's primary professional hub is LinkedIn (linkedin.com/in/rayan-zaib-225b5a328/) alongside his deployed project links and live portfolio at rayanzaib.vercel.app.",
    keywords: ["social media", "profiles", "channels", "networks", "twitter", "github"],
    synonyms: ["where else is rayan online", "social links", "find rayan online"],
    relatedQuestions: ["contact-02", "about-14", "contact-01"],
  },
  {
    id: "contact-05",
    category: "CONTACT AND SOCIAL MEDIA",
    question: "What is the best way to get a fast response from Rayan?",
    answer:
      "Sending a concise project brief via email to rayanzaib.support@gmail.com or messaging him on LinkedIn with your project goals is the quickest route to an answer.",
    keywords: ["fast response", "quickest way", "best way", "urgent", "connect"],
    synonyms: ["how to reach him fastest", "best contact method", "fastest communication"],
    relatedQuestions: ["contact-01", "contact-02", "collab-10"],
    actionLink: { label: "Send Email", href: "mailto:rayanzaib.support@gmail.com" },
  },
];

// =========================================================================
// RUNTIME SELF-VALIDATION
// =========================================================================
export function validateKnowledgeBase(): {
  isValid: boolean;
  total: number;
  categoryCounts: Record<string, number>;
  errors: string[];
} {
  const errors: string[] = [];
  const idSet = new Set<string>();
  const categoryCounts: Record<string, number> = {};

  const EXPECTED_COUNTS: Record<string, number> = {
    "ABOUT RAYAN": 15,
    "SKILLS AND EXPERTISE": 10,
    SERVICES: 10,
    "MEDMASTER AI": 15,
    "ARVÉN": 10,
    "SOCIAL UMBRALEA": 10,
    "OTHER PROJECTS": 10,
    "SHOPIFY AND ECOMMERCE": 5,
    "WORK AND COLLABORATION": 10,
    "CONTACT AND SOCIAL MEDIA": 5,
  };

  ZAIVEX_KNOWLEDGE.forEach((entry, idx) => {
    // ID checks
    if (!entry.id) {
      errors.push(`Entry at index ${idx} is missing an ID.`);
    } else if (idSet.has(entry.id)) {
      errors.push(`Duplicate ID detected: "${entry.id}".`);
    } else {
      idSet.add(entry.id);
    }

    // Question / Answer checks
    if (!entry.question || !entry.question.trim()) {
      errors.push(`Entry "${entry.id}" has an empty question.`);
    }
    if (!entry.answer || !entry.answer.trim()) {
      errors.push(`Entry "${entry.id}" has an empty answer.`);
    }

    // Category count
    categoryCounts[entry.category] = (categoryCounts[entry.category] || 0) + 1;
  });

  // Verify total count
  if (ZAIVEX_KNOWLEDGE.length !== 100) {
    errors.push(`Expected exactly 100 entries, but found ${ZAIVEX_KNOWLEDGE.length}.`);
  }

  // Verify category quotas
  Object.entries(EXPECTED_COUNTS).forEach(([cat, expected]) => {
    const actual = categoryCounts[cat] || 0;
    if (actual !== expected) {
      errors.push(`Category "${cat}" expected ${expected} entries, but has ${actual}.`);
    }
  });

  // Verify related questions refer to actual IDs
  ZAIVEX_KNOWLEDGE.forEach((entry) => {
    entry.relatedQuestions.forEach((relId) => {
      if (!idSet.has(relId)) {
        errors.push(`Entry "${entry.id}" refers to non-existent related question ID: "${relId}".`);
      }
    });
  });

  return {
    isValid: errors.length === 0,
    total: ZAIVEX_KNOWLEDGE.length,
    categoryCounts,
    errors,
  };
}
