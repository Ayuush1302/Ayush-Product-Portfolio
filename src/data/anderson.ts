export interface ProjectItem {
  title: string;
  image: string;
  aspectRatio: string;
  url?: string;
}

export interface FolderTopic {
  slug: string;
  title: string;
  subtitle?: string;
  type?: 'default' | 'stack';
  textColor: string;
  backImg: string;
  card1: string;
  card2: string;
  card3: string;
  card4?: string;
  frontImg: string;
  frontShadow: string;
  description: string;
  projects: ProjectItem[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  description?: string;
  bullets?: string[];
  skills: string[];
}

export interface EducationItem {
  period: string;
  institution: string;
  degree: string;
  grade?: string;
  details?: string[];
}

export interface CaseStudyItem {
  title: string;
  industry: string;
  type: string;
  cardImage?: string;
  openedImage?: string;
  image?: string;
  link?: string;
  embedUrl?: string;
  challenge?: string;
  process?: {
    title: string;
    description: string;
  }[];
  outcome?: {
    title: string;
    description: string;
  }[];
}

export interface SkillCategoryItem {
  category: string;
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  image: string;
  link: string;
}

export interface AIProjectDetailItem {
  title: string;
  tools: string[];
  link: string;
  bullets: string[];
}

export interface TechStackItem {
  name: string;
  logo: string;
}

export interface AndersonPortfolioData {
  name: string;
  heading: string;
  portrait: string;
  rating: {
    score: string;
    trustText: string;
  };
  socials: {
    linkedin: string;
    github: string;
    instagram: string;
    resume: string;
    phone: string;
    email: string;
  };
  stats: {
    experience: {
      value: string;
      label: string;
    };
    projects: {
      value: string;
      label: string;
    };
    features: {
      value: string;
      label: string;
    };
  };
  bookCallUrl: string;
  statement: {
    paragraphs: string[];
  };
  experiences: ExperienceItem[];
  education: EducationItem[];
  caseStudies: CaseStudyItem[];
  certifications: CertificationItem[];
  aiProjects: AIProjectDetailItem[];
  techStacks: TechStackItem[];
  skills: SkillCategoryItem[];
  aiGoal: {
    title: string;
    subtitle: string;
    categories: SkillCategoryItem[];
  };
  folders: FolderTopic[];
}

const SLATE_BLUE = {
  backImg: "https://framerusercontent.com/images/gn1Pt8BlqnqCQl3jrG0qczqEWCo.png?width=633&height=565",
  frontImg: "https://framerusercontent.com/images/G7fs9zZdCYZJpH0DdlPk7Wy7B8.png?width=636&height=444",
  frontShadow:
    "rgba(11, 112, 167, 0.3) 0px -5.38513px 21.5405px 0px inset, rgba(255, 255, 255, 0.2) 0px 1.00971px 1.00971px 0px inset, rgba(0, 132, 205, 0.5) 0px -2.69257px 10.7703px 0px",
  textColor: "rgb(30, 110, 150)",
};

export const andersonData: AndersonPortfolioData = {
  name: "Ayush Chaurasia",
  heading: "Hi, I am Ayush Chaurasia,\nfrom New Delhi, India,\nan AI-first Product Manager",
  portrait: "/assets/me.jpeg",
  rating: {
    score: "5/5",
    trustText: "Builds first, pitches later. Prefers honest pushback over polite agreement. Skips the jargon.",
  },
  socials: {
    linkedin: "https://www.linkedin.com/in/ayush-chaurasia-a447651b7/",
    github: "https://github.com/Ayuush1302",
    instagram: "https://www.instagram.com/ayuush1302/",
    resume: "https://drive.google.com/file/d/1yZfqB7Brz19aMk1EXOOxYgE_eeuDXkYm/view?usp=sharing",
    phone: "8800191922",
    email: "ayushchaurasia1302@gmail.com",
  },
  stats: {
    experience: {
      value: "1+",
      label: "years of experience",
    },
    projects: {
      value: "5+",
      label: "projects completed",
    },
    features: {
      value: "More than 20+",
      label: "features shipped",
    },
  },
  bookCallUrl: "/topics/connect",
  statement: {
    paragraphs: [
      "Hey reader, I'm a Product Manager who comes from an AI/ML engineering background — which means I don't just write the PRD; I often go build the first version myself before handing it to engineering.",
      "What I like most is the 0-to-1 problem: taking something ambiguous and turning it into a valuable system. I'm happiest in the messy early stage of a product, where the job is as much \"figure out what should even be true\" as it is \"ship it.\"",
      "I'm drawn to fintech and AI-driven products specifically — places where the logic is genuinely hard, and the stakes for getting it right are real. And I care a lot about backing decisions with numbers rather than opinions; if I can't point to a metric, I don't fully trust the decision yet.",
      "Always happy to connect with other PMs, founders, and builders.",
    ],
  },
  experiences: [
    {
      period: "Nov 2026 – Present",
      role: "Product Analyst",
      company: "Paytm",
      location: "Noida, Uttar Pradesh",
      description: "Driving product analytics, metric funnels, and data instrumentation for payments and financial products.",
      skills: ["Product Analytics", "SQL & Data Modeling", "Funnel Telemetry", "A/B Testing", "Fintech Metrics", "Conversion Optimization"],
    },
    {
      period: "Mar 2026 – Aug 2026",
      role: "Associate Product Manager Intern",
      company: "Droom",
      location: "Gurugram, Haryana",
      bullets: [
        "Designed and launched Vehicle Challan Service from 0-to-1, establishing a new monetizable product line across both B2B and B2C segments of Droom’s platform in 6 weeks.",
        "Architected the order state machine logic and behavioral event triggers governing automated settlement workflows, and independently mapped user flows and prototypes from concept to launch.",
        "Reduced operational Turnaround Time by 30% by eliminating redundant workflow steps and advancing AI self-inspection accuracy through expanded training data and parameters, reducing manual QC review load.",
        "Architected end-to-end vehicle loan journeys, mapping borrower onboarding flows and admin portal operations across digital KYC, e-NACH mandate, and loan disbursal handoffs.",
        "Integrated and tested financial APIs for NSDL PAN verification, Aadhaar DigiLocker e-KYC, soft credit bureau pulls, and bank statement fetch to streamline underwriting and automate straight-through processing (STP).",
        "Orchestrated end-to-end partner onboarding and API integrations, streamlining complex technical testing phases for enterprise partners.",
      ],
      skills: ["0-to-1 Launch", "Fintech APIs", "e-KYC & DigiLocker", "State Machine Logic", "Process Automation", "AI Self-Inspection", "B2B & B2C Platforms"],
    },
    {
      period: "Sept 2025 – Mar 2026",
      role: "Product Management Intern",
      company: "ARM Worldwide",
      location: "Gurugram, Haryana",
      bullets: [
        "Led pre-launch product discovery and competitive analysis for MVPs, conducting market feature benchmarking to define and lock the core MVP scope.",
        "Validated roadmap decisions and prioritized feature backlogs by conducting 12 in-depth user interviews leveraging the Jobs-to-be-Done framework.",
        "Mapped end-to-end user workflows in Figma and built a functional AI-driven prototype using LLM-based development tools to validate technical feasibility and support engineering handoff.",
        "Established a comprehensive product metrics framework; defined the North Star metric, mapped supporting KPIs, and instrumented funnel telemetry for feature tracking.",
        "Identified and resolved critical bugs in pre-production through comprehensive UAT and API validation, achieving a 98% test case pass rate prior to release.",
      ],
      skills: ["Product Discovery", "Jobs-to-be-Done (JTBD)", "MVP Scoping", "Figma Wireframing", "AI Prototype Development", "Telemetry & North Star KPIs", "UAT Validation"],
    },
    {
      period: "Apr 2025 – Sept 2025",
      role: "Project Management Intern",
      company: "Arete Consultants Pvt Ltd",
      location: "South Ex, New Delhi",
      bullets: [
        "Planned timelines and milestones for 10+ client projects, improving visibility and on-time delivery rates.",
        "Coordinated cross-functional teams to streamline execution for 3 simultaneous client projects.",
        "Tracked project progress using Jira and supported Agile ceremonies, helping to improve sprint task completion by 15%.",
        "Communicated with clients to gather requirements and provide regular updates.",
        "Conducted quality checks to ensure deliverables met client expectations.",
        "Drafted 20+ client proposals and led outreach efforts that secured 5 new clients, expanding the firm’s SaaS portfolio.",
      ],
      skills: ["Agile & Scrum", "Jira Sprint Tracking", "Cross-Functional Leadership", "Client Management", "Quality Assurance", "Proposal Writing & BD"],
    },
  ],
  education: [
    {
      period: "Dec 2021 – Dec 2025",
      institution: "Guru Gobind Singh Indraprastha University",
      degree: "Bachelor of Technology - BTech, Artificial Intelligence and Machine Learning",
    },
    {
      period: "Mar 2019 – Mar 2021",
      institution: "Crescent Public School",
      degree: "12th, Science",
      grade: "Grade: B1",
    },
    {
      period: "Mar 2009 – Mar 2019",
      institution: "Delhi City School",
      degree: "10th, CBSE",
      grade: "Grade: B1",
      details: ["Activities and societies: Speedball, Cricket and badminton"],
    },
  ],
  caseStudies: [
    {
      title: "Blinkit | When AOV Rises, But Orders Fail",
      industry: "Quick Commerce",
      type: "Root-Cause & Metric Trade-off Case Study",
      cardImage: "/assets/case-studies/blinkit-logo.png",
      openedImage: "/assets/case-studies/blinkit-overview.jpg",
      image: "/assets/case-studies/blinkit-overview.jpg",
      link: "https://pitch.com/v/blinkit-case-study-by-ayush-chaurasia-apm-m29i78",
      challenge:
        "Raising Blinkit’s free delivery threshold and stacking small-cart and handling fees boosted Average Order Value (AOV) by +12%, but caused weekly orders per household to fall −18%. Net monthly household spend dropped by ~8% as high-frequency \"top-up\" buyers (3–4 orders/week) abandoned carts and returned to local kirana stores.",
      process: [
        {
          title: "Cohort Diagnosis",
          description:
            "Separated harmless order consolidation from destructive checkout abandonment among top-up households.",
        },
        {
          title: "North Star Shift",
          description:
            "Replaced single-order AOV with 30-Day Net Contribution Margin per Household (CM30d) to prioritize cumulative retention.",
        },
        {
          title: "Solution & UX",
          description:
            "Evaluated 6 options and built a rule-based Tiered Brand-Sponsored Fee Waiver—letting users add 1 of 2–3 curated FMCG trial SKUs at checkout to waive small-cart/handling fees (under ₹99) or delivery fees (₹100–₹148), protected by daily caps and pre-sponsored cart floors.",
        },
      ],
      outcome: [
        {
          title: "Zero-Margin-Erosion Arbitrage",
          description:
            "FMCG brands fund consumer fee waivers out of trade-sampling budgets in exchange for guaranteed in-home trials.",
        },
        {
          title: "Projected Pilot Impact",
          description:
            "Lifts weekly top-up order cadence (3.2 → 3.8 orders/week), cuts fee-gate cart abandonment by 34%, and increases monthly profit per household by +21.7% without diluting operating margins.",
        },
      ],
    },
    {
      title: "CRED | Product Teardown",
      industry: "Fintech",
      type: "Product Teardown",
      embedUrl:
        "https://embed.figma.com/deck/9qgfzJh28eDXRHauoPL1DY/CRED---Product-Teardown?node-id=2-299&embed-host=share",
      link: "https://www.figma.com/deck/9qgfzJh28eDXRHauoPL1DY/CRED---Product-Teardown?node-id=2-299",
    },
    {
      title: "INDmoney | Product Teardown",
      industry: "Fintech / Wealthtech",
      type: "Product Teardown",
      embedUrl:
        "https://embed.figma.com/slides/Stf1EQQaniSN1oX4wW6qA7/IndMoney---Product-Teardown?node-id=1-196&embed-host=share",
      link: "https://www.figma.com/slides/Stf1EQQaniSN1oX4wW6qA7/IndMoney---Product-Teardown?node-id=1-196",
    },
    {
      title: "District by Zomato | Product Teardown",
      industry: "Going-Out & Dining",
      type: "Product Teardown",
      cardImage: "/assets/case-studies/district-logo.png",
      embedUrl:
        "https://embed.figma.com/deck/oysBJNXY9SUdr50fWhEhsd/District---Product-Case-Study?node-id=1-252&viewport=-100%2C-89%2C0.48&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&embed-host=share",
      link: "https://www.figma.com/deck/oysBJNXY9SUdr50fWhEhsd/District---Product-Case-Study?node-id=1-252",
    },
  ],
  skills: [
    {
      category: "Product Management",
      items: [
        "Product Strategy & Roadmapping",
        "Discovery & User Research",
        "PRD & Spec Writing",
        "Stakeholder Alignment",
        "OKRs & North Star Metrics",
      ],
    },
    {
      category: "Product Design & UX",
      items: [
        "User Research (Qualitative & Quantitative)",
        "Wireframing",
        "Interactive Prototyping",
        "UX/UI Principles",
        "Figma",
        "Miro",
        "Whimsical",
      ],
    },
    {
      category: "Tech Fluency",
      items: [
        "MySQL",
        "Python (Basic Analysis)",
        "Mixpanel",
        "Figma",
        "Antigravity",
        "Lovable",
        "n8n",
        "Make",
        "Jira",
        "Confluence",
        "Notion",
      ],
    },
    {
      category: "Leadership",
      items: [
        "Cross-Functional Team Leadership",
        "Executive Communication",
        "Partner & Vendor Management",
        "Conflict Resolution",
      ],
    },
  ],
  aiGoal: {
    title: "Future Goal: AI Product Manager",
    subtitle:
      "I am actively building deep, hands-on fluency around AI systems to transition into an AI Product Manager role — combining core product sense with the foundational hard skills, tooling, and judgment required to ship reliable AI products.",
    categories: [
      {
        category: "Hard Skills",
        items: [
          "LLM Evals & Benchmarking",
          "Prompt Engineering & System Design",
          "RAG Architecture & Context Design",
          "AI Product Metrics & Guardrails",
          "Cost, Latency & Accuracy Trade-offs",
          "Fine-Tuning vs. Prompting Decisions",
        ],
      },
      {
        category: "Tools & Stack",
        items: [
          "OpenAI / Gemini / Claude APIs",
          "LangSmith & Eval Frameworks",
          "Vector Databases & Embeddings",
          "Antigravity & Lovable",
          "n8n & Make (Agentic Workflows)",
          "Cursor & Rapid AI Prototyping",
        ],
      },
      {
        category: "Soft Skills & Judgment",
        items: [
          "Probabilistic Thinking & Edge-Case Empathy",
          "Human-in-the-Loop (HITL) UX Design",
          "Responsible AI & Hallucination Mitigation",
          "Translating ML Capabilities to User Value",
          "Cross-Functional Alignment with ML Engineers",
        ],
      },
    ],
  },
  certifications: [
    {
      title: "AI Product Management",
      issuer: "Duke University",
      image: "/assets/certifications/duke-logo.png",
      link: "https://drive.google.com/file/d/1gJLD7WCVAju1If0Qd6XbEZ0cyHnj1SHB/view?usp=sharing",
    },
    {
      title: "Generative AI for Product Managers",
      issuer: "IBM",
      image: "/assets/certifications/ibm-logo.png",
      link: "https://drive.google.com/file/d/17934mwAG8rglEW31QKzGluPFbsREASGh/view?usp=sharing",
    },
    {
      title: "Becoming a Product Manager: A Complete Guide",
      issuer: "Udemy",
      image: "/assets/certifications/udemy-logo.png",
      link: "https://drive.google.com/file/d/1G4q82FNlVwroSvTcy5fPCNsTPkc6Ymdr/view?usp=sharing",
    },
  ],
  aiProjects: [
    {
      title: "Vehicle Loan Origination Platform",
      tools: ["Lovable", "Antigravity"],
      link: "https://vehicle-loans-demo.vercel.app/",
      bullets: [
        "Designed and built a working borrower journey for new and used Vehicles, covering KYC verification, eligibility, and EMI calculation.",
        "Mapped RBI regulatory requirements to each stage of the loan, including KYC norms, Key Fact Statement and APR disclosure under the Digital Lending Guidelines, borrower consent and data privacy, and credit bureau reporting.",
        "Defined document and eligibility requirements separately.",
        "Designed for B2B use by Direct Selling Agents (DSAs), NBFCs, banks, and Lending Service Providers (LSPs) as a configurable loan origination layer.",
      ],
    },
  ],
  techStacks: [
    { name: "MySQL", logo: "/assets/tech-stacks/mysql.svg" },
    { name: "Python", logo: "/assets/tech-stacks/python.svg" },
    { name: "Mixpanel", logo: "/assets/tech-stacks/mixpanel.svg" },
    { name: "Figma", logo: "/assets/tech-stacks/figma.svg" },
    { name: "Antigravity", logo: "/assets/tech-stacks/antigravity.png" },
    { name: "Lovable", logo: "/assets/tech-stacks/lovable.png" },
    { name: "n8n", logo: "/assets/tech-stacks/n8n.svg" },
    { name: "Make", logo: "/assets/tech-stacks/make.svg" },
    { name: "Jira", logo: "/assets/tech-stacks/jira.svg" },
    { name: "Confluence", logo: "/assets/tech-stacks/confluence.svg" },
    { name: "Notion", logo: "/assets/tech-stacks/notion.svg" },
    { name: "OpenAI", logo: "/assets/tech-stacks/openai.png" },
    { name: "Gemini", logo: "/assets/tech-stacks/gemini.svg" },
    { name: "Claude", logo: "/assets/tech-stacks/claude.svg" },
    { name: "LangSmith", logo: "/assets/tech-stacks/langsmith.svg" },
    { name: "Cursor", logo: "/assets/tech-stacks/cursor.svg" },
  ],
  folders: [
    {
      slug: "education",
      title: "Education",
      subtitle: "Degrees & Certifications",
      textColor: SLATE_BLUE.textColor,
      backImg: SLATE_BLUE.backImg,
      card1: "/assets/education/crescent.svg",
      card2: "/assets/education/vivekananda_institute_of_professional_studies_logo.svg",
      card3: "/assets/education/dcs.svg",
      frontImg: SLATE_BLUE.frontImg,
      frontShadow: SLATE_BLUE.frontShadow,
      description:
        "Academic foundation in engineering and specialized certifications in AI, Machine Learning, and Modern Product Management.",
      projects: [
        {
          title: "Bachelor of Technology - Computer Science & Engineering",
          image: "https://framerusercontent.com/images/NDPsIhjqr1QxiSDGwAQ84ecWg.png?width=470&height=602",
          aspectRatio: "470 / 602",
          url: "https://www.linkedin.com/in/ayush-chaurasia-a447651b7/",
        },
        {
          title: "AI & Machine Learning Specialization",
          image: "https://framerusercontent.com/images/vhNWQ26wPaCqrcOPnKSzz8bnR2Q.png?width=470&height=408",
          aspectRatio: "470 / 408",
          url: "https://www.linkedin.com/in/ayush-chaurasia-a447651b7/",
        },
        {
          title: "Product Analytics & Growth Certification",
          image: "https://framerusercontent.com/images/0mSnWtDmh6d93hUBmoFLpygqIo.png?width=470&height=408",
          aspectRatio: "470 / 408",
          url: "https://www.linkedin.com/in/ayush-chaurasia-a447651b7/",
        },
        {
          title: "Data-Driven Product Management",
          image: "https://framerusercontent.com/images/YHf2e5VDI80IDVkoW0QXgMKq6I.png?width=470&height=602",
          aspectRatio: "470 / 602",
          url: "https://www.linkedin.com/in/ayush-chaurasia-a447651b7/",
        },
      ],
    },
    {
      slug: "experience",
      title: "Experience",
      subtitle: "PM & AI Engineering",
      textColor: SLATE_BLUE.textColor,
      backImg: SLATE_BLUE.backImg,
      card1: "/assets/experience/Paytm-Logo.svg",
      card2: "/assets/experience/droom_logo_d10062b9e0.svg",
      card3: "/assets/experience/arm_brand_logo.svg",
      frontImg: SLATE_BLUE.frontImg,
      frontShadow: SLATE_BLUE.frontShadow,
      description:
        "Product Management and technical leadership across 0-to-1 initiatives, shipping scalable AI features and collaborating closely with engineering and business stakeholders.",
      projects: [
        {
          title: "Product Manager - AI Products & Growth",
          image: "https://framerusercontent.com/images/NDPsIhjqr1QxiSDGwAQ84ecWg.png?width=470&height=602",
          aspectRatio: "470 / 602",
          url: "https://www.linkedin.com/in/ayush-chaurasia-a447651b7/",
        },
        {
          title: "AI/ML Engineer - Conversational & Predictive Systems",
          image: "https://framerusercontent.com/images/vhNWQ26wPaCqrcOPnKSzz8bnR2Q.png?width=470&height=408",
          aspectRatio: "470 / 408",
          url: "https://www.linkedin.com/in/ayush-chaurasia-a447651b7/",
        },
        {
          title: "0-to-1 Rapid Prototyping & Technical PRD Delivery",
          image: "https://framerusercontent.com/images/0mSnWtDmh6d93hUBmoFLpygqIo.png?width=470&height=408",
          aspectRatio: "470 / 408",
          url: "https://www.linkedin.com/in/ayush-chaurasia-a447651b7/",
        },
        {
          title: "Cross-Functional Agile Leadership",
          image: "https://framerusercontent.com/images/YHf2e5VDI80IDVkoW0QXgMKq6I.png?width=470&height=602",
          aspectRatio: "470 / 602",
          url: "https://www.linkedin.com/in/ayush-chaurasia-a447651b7/",
        },
      ],
    },
    {
      slug: "case-studies",
      title: "Case Studies",
      subtitle: "0-to-1 Teardowns",
      textColor: SLATE_BLUE.textColor,
      backImg: SLATE_BLUE.backImg,
      card1: "/assets/case-studies/blinkit-logo.png",
      card2: "/assets/case-studies/cred-logo.png",
      card3: "/assets/case-studies/indmoney-logo.png",
      card4: "/assets/case-studies/district-logo.png",
      frontImg: SLATE_BLUE.frontImg,
      frontShadow: SLATE_BLUE.frontShadow,
      description:
        "Comprehensive case studies deconstructing ambiguous product problems, mapping customer journeys, scoping MVP feature sets, and establishing quantitative success metrics.",
      projects: [
        {
          title: "Fintech Onboarding Optimization - Reducing KYC Drop-off",
          image: "https://framerusercontent.com/images/NDPsIhjqr1QxiSDGwAQ84ecWg.png?width=470&height=602",
          aspectRatio: "470 / 602",
          url: "https://www.linkedin.com/in/ayush-chaurasia-a447651b7/",
        },
        {
          title: "AI Agent Orchestration for Enterprise Workflows",
          image: "https://framerusercontent.com/images/vhNWQ26wPaCqrcOPnKSzz8bnR2Q.png?width=470&height=408",
          aspectRatio: "470 / 408",
          url: "https://www.linkedin.com/in/ayush-chaurasia-a447651b7/",
        },
        {
          title: "Data-Backed Feature Prioritization Framework",
          image: "https://framerusercontent.com/images/0mSnWtDmh6d93hUBmoFLpygqIo.png?width=470&height=408",
          aspectRatio: "470 / 408",
          url: "https://www.linkedin.com/in/ayush-chaurasia-a447651b7/",
        },
        {
          title: "User Retention Loop in High-Frequency Products",
          image: "https://framerusercontent.com/images/YHf2e5VDI80IDVkoW0QXgMKq6I.png?width=470&height=602",
          aspectRatio: "470 / 602",
          url: "https://www.linkedin.com/in/ayush-chaurasia-a447651b7/",
        },
      ],
    },
    {
      slug: "ai-projects",
      title: "AI Projects",
      subtitle: "LLMs, Agents & Systems",
      textColor: SLATE_BLUE.textColor,
      backImg: SLATE_BLUE.backImg,
      card1: "/assets/ai-projects/crux-auto-finance-logo.png",
      card2: "text:Coming Soon",
      card3: "text:Coming Soon",
      frontImg: SLATE_BLUE.frontImg,
      frontShadow: SLATE_BLUE.frontShadow,
      description:
        "Applied generative AI systems, RAG pipelines, intelligent copilot prototypes, and algorithmic workflows built end-to-end.",
      projects: [
        {
          title: "Autonomous Workflow Agent - Multi-Step Reasoning",
          image: "https://framerusercontent.com/images/NDPsIhjqr1QxiSDGwAQ84ecWg.png?width=470&height=602",
          aspectRatio: "470 / 602",
          url: "https://github.com/Ayuush1302",
        },
        {
          title: "Financial Document Analyzer with Semantic Search",
          image: "https://framerusercontent.com/images/vhNWQ26wPaCqrcOPnKSzz8bnR2Q.png?width=470&height=408",
          aspectRatio: "470 / 408",
          url: "https://github.com/Ayuush1302",
        },
        {
          title: "Generative UI Assistant for Fast Prototyping",
          image: "https://framerusercontent.com/images/0mSnWtDmh6d93hUBmoFLpygqIo.png?width=470&height=408",
          aspectRatio: "470 / 408",
          url: "https://github.com/Ayuush1302",
        },
        {
          title: "LLM Evaluation & Guardrails Pipeline",
          image: "https://framerusercontent.com/images/YHf2e5VDI80IDVkoW0QXgMKq6I.png?width=470&height=602",
          aspectRatio: "470 / 602",
          url: "https://github.com/Ayuush1302",
        },
      ],
    },
    {
      slug: "skills",
      title: "Skills",
      subtitle: "Product & Strategy",
      textColor: SLATE_BLUE.textColor,
      backImg: SLATE_BLUE.backImg,
      card1: "text:Product Management",
      card2: "text:Tools",
      card3: "text:Future Goals",
      frontImg: SLATE_BLUE.frontImg,
      frontShadow: SLATE_BLUE.frontShadow,
      description:
        "Comprehensive product toolkit: 0-to-1 Discovery, PRD Authoring, Metric Funnels, A/B Testing, User Interviews, Technical Architecture Alignment, and Go-to-Market Strategy.",
      projects: [
        {
          title: "0-to-1 Product Strategy & Scoping",
          image: "https://framerusercontent.com/images/NDPsIhjqr1QxiSDGwAQ84ecWg.png?width=470&height=602",
          aspectRatio: "470 / 602",
          url: "https://www.linkedin.com/in/ayush-chaurasia-a447651b7/",
        },
        {
          title: "Technical PRDs & API Spec Authoring",
          image: "https://framerusercontent.com/images/vhNWQ26wPaCqrcOPnKSzz8bnR2Q.png?width=470&height=408",
          aspectRatio: "470 / 408",
          url: "https://www.linkedin.com/in/ayush-chaurasia-a447651b7/",
        },
        {
          title: "Quantitative Analytics & Funnel Instrumentation",
          image: "https://framerusercontent.com/images/0mSnWtDmh6d93hUBmoFLpygqIo.png?width=470&height=408",
          aspectRatio: "470 / 408",
          url: "https://www.linkedin.com/in/ayush-chaurasia-a447651b7/",
        },
        {
          title: "Customer Discovery & User Interview Loops",
          image: "https://framerusercontent.com/images/YHf2e5VDI80IDVkoW0QXgMKq6I.png?width=470&height=602",
          aspectRatio: "470 / 602",
          url: "https://www.linkedin.com/in/ayush-chaurasia-a447651b7/",
        },
      ],
    },
    {
      slug: "tech-stacks",
      title: "Tech Stacks",
      subtitle: "Tools & Infrastructure",
      textColor: SLATE_BLUE.textColor,
      backImg: SLATE_BLUE.backImg,
      card1: "https://framerusercontent.com/images/aUqoAyQO9UdAAi7HwtNGjcMwHcg.png?width=470&height=602",
      card2: "https://framerusercontent.com/images/2fNrwpQXq0QtZAVvMQG76oS704.png?width=470&height=408",
      card3: "https://framerusercontent.com/images/gn1Pt8BlqnqCQl3jrG0qczqEWCo.png?width=470&height=566",
      frontImg: SLATE_BLUE.frontImg,
      frontShadow: SLATE_BLUE.frontShadow,
      description:
        "Deep hands-on stack across Python, PyTorch, LangChain, Next.js, React, TypeScript, SQL, Vector DBs (Pinecone/Weaviate), PostHog, Mixpanel, Figma, and Linear.",
      projects: [
        {
          title: "AI/ML: Python, PyTorch, HuggingFace, OpenAI, Anthropic",
          image: "https://framerusercontent.com/images/NDPsIhjqr1QxiSDGwAQ84ecWg.png?width=470&height=602",
          aspectRatio: "470 / 602",
          url: "https://github.com/Ayuush1302",
        },
        {
          title: "Web & Prototyping: React, Next.js, Tailwind, TypeScript",
          image: "https://framerusercontent.com/images/vhNWQ26wPaCqrcOPnKSzz8bnR2Q.png?width=470&height=408",
          aspectRatio: "470 / 408",
          url: "https://github.com/Ayuush1302",
        },
        {
          title: "Product & Analytics: Mixpanel, PostHog, SQL, GA4",
          image: "https://framerusercontent.com/images/0mSnWtDmh6d93hUBmoFLpygqIo.png?width=470&height=408",
          aspectRatio: "470 / 408",
          url: "https://github.com/Ayuush1302",
        },
        {
          title: "Design & Project Ops: Figma, Linear, Notion, Jira",
          image: "https://framerusercontent.com/images/YHf2e5VDI80IDVkoW0QXgMKq6I.png?width=470&height=602",
          aspectRatio: "470 / 602",
          url: "https://github.com/Ayuush1302",
        },
      ],
    },
    {
      slug: "certifications",
      title: "Certifications",
      subtitle: "Licenses & Credentials",
      textColor: SLATE_BLUE.textColor,
      backImg: SLATE_BLUE.backImg,
      card1: "/assets/certifications/duke-logo.png",
      card2: "/assets/certifications/ibm-logo.png",
      card3: "/assets/certifications/udemy-logo.png",
      frontImg: SLATE_BLUE.frontImg,
      frontShadow: SLATE_BLUE.frontShadow,
      description:
        "Professional credentials and specialized certifications in AI/ML Engineering, Product Strategy, Agile Methodologies, and Data Analytics.",
      projects: [
        {
          title: "Deep Learning & Generative AI - DeepLearning.AI",
          image: "https://framerusercontent.com/images/NDPsIhjqr1QxiSDGwAQ84ecWg.png?width=470&height=602",
          aspectRatio: "470 / 602",
          url: "https://www.linkedin.com/in/ayush-chaurasia-a447651b7/",
        },
        {
          title: "Product Analytics Certification - Amplitude & Mixpanel",
          image: "https://framerusercontent.com/images/vhNWQ26wPaCqrcOPnKSzz8bnR2Q.png?width=470&height=408",
          aspectRatio: "470 / 408",
          url: "https://www.linkedin.com/in/ayush-chaurasia-a447651b7/",
        },
        {
          title: "Agile & Scrum Product Owner (CSPO)",
          image: "https://framerusercontent.com/images/0mSnWtDmh6d93hUBmoFLpygqIo.png?width=470&height=408",
          aspectRatio: "470 / 408",
          url: "https://www.linkedin.com/in/ayush-chaurasia-a447651b7/",
        },
        {
          title: "Machine Learning Engineering - Stanford Online",
          image: "https://framerusercontent.com/images/YHf2e5VDI80IDVkoW0QXgMKq6I.png?width=470&height=602",
          aspectRatio: "470 / 602",
          url: "https://www.linkedin.com/in/ayush-chaurasia-a447651b7/",
        },
      ],
    },
    {
      slug: "connect",
      title: "Connect",
      subtitle: "Let's Collaborate",
      textColor: SLATE_BLUE.textColor,
      backImg: SLATE_BLUE.backImg,
      card1: "/assets/connect/linkedin-logo.svg",
      card2: "/assets/connect/instagram-logo.svg",
      card3: "/assets/connect/github-logo.svg",
      frontImg: SLATE_BLUE.frontImg,
      frontShadow: SLATE_BLUE.frontShadow,
      description:
        "Always happy to connect with other PMs, founders, engineers, and builders. Reach out on LinkedIn, GitHub, or Instagram.",
      projects: [
        {
          title: "LinkedIn - Professional Network & Discussions",
          image: "https://framerusercontent.com/images/NDPsIhjqr1QxiSDGwAQ84ecWg.png?width=470&height=602",
          aspectRatio: "470 / 602",
          url: "https://www.linkedin.com/in/ayush-chaurasia-a447651b7/",
        },
        {
          title: "GitHub - Code Repositories & Prototypes",
          image: "https://framerusercontent.com/images/vhNWQ26wPaCqrcOPnKSzz8bnR2Q.png?width=470&height=408",
          aspectRatio: "470 / 408",
          url: "https://github.com/Ayuush1302",
        },
        {
          title: "Instagram - Personal & Social Updates",
          image: "https://framerusercontent.com/images/0mSnWtDmh6d93hUBmoFLpygqIo.png?width=470&height=408",
          aspectRatio: "470 / 408",
          url: "https://www.instagram.com/ayuush1302/",
        },
        {
          title: "Resume & Portfolio CV",
          image: "https://framerusercontent.com/images/YHf2e5VDI80IDVkoW0QXgMKq6I.png?width=470&height=602",
          aspectRatio: "470 / 602",
          url: "https://drive.google.com/file/d/1yZfqB7Brz19aMk1EXOOxYgE_eeuDXkYm/view?usp=sharing",
        },
      ],
    },
  ],
};
