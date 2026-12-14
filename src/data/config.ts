export const config = {
  studio: {
    name: "NEXUS STUDIO",
    tagline: "Engineering Digital Experiences.",
    subtitle: "Built beyond expectations.",
    email: "hello@nexus-studio.example",
    location: "Remote / Worldwide"
  },
  social: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://x.com"
  },
  translations: {
    en: {
      explore: "Explore My Work",
      startProject: "Start a Project",
      selectedWork: "Selected Work",
      services: "Services",
      lab: "NEXUS LAB",
      process: "Process",
      about: "About",
      contact: "Contact",
      letsWork: "Let's Work Together",
      requestQuote: "Request a Quote",
      exploreServices: "Explore Services"
    },
    pl: {
      explore: "Zobacz Moje Prace",
      startProject: "Rozpocznij Projekt",
      selectedWork: "Wybrane Prace",
      services: "Usługi",
      lab: "NEXUS LAB",
      process: "Proces",
      about: "O mnie",
      contact: "Kontakt",
      letsWork: "Współpracujmy",
      requestQuote: "Zapytaj o wycenę",
      exploreServices: "Poznaj Usługi"
    }
  },
  projects: [
    {
      id: "nexus",
      title: "NEXUS",
      subtitle: "Creative Digital Experience",
      description: "A flagship conceptual experience showcasing cinematic scrolling, interactive 3D core, and precision engineering of digital space.",
      businessGoal: "Demonstrate the highest level of immersive web experiences possible today.",
      concept: "Industrial luxury meets futuristic laboratory. Metallic core as central metaphor.",
      technologies: ["React", "Three.js", "GSAP", "WebGL"],
      conceptual: true
    },
    {
      id: "forma",
      title: "FORMA",
      subtitle: "Luxury Product Showcase",
      description: "Premium product presentation with photorealistic materials, controlled lighting, and seamless color configuration.",
      businessGoal: "Elevate product perception for high-end consumer brands.",
      concept: "Floating industrial light as hero object with material fidelity.",
      technologies: ["React Three Fiber", "PBR Materials", "GSAP"],
      conceptual: true
    },
    {
      id: "void",
      title: "VOID",
      subtitle: "Interactive 3D Website",
      description: "Abstract spatial navigation through architectural volumes and dynamic materials.",
      businessGoal: "Prove capability in complex spatial storytelling.",
      concept: "Brutalist architecture in digital form.",
      technologies: ["Three.js", "Shaders", "ScrollTrigger"],
      conceptual: true
    },
    {
      id: "apex",
      title: "APEX",
      subtitle: "Modern Dashboard Interface",
      description: "Clean, high-contrast data visualization with precise typography and micro-interactions.",
      businessGoal: "Show mastery of complex UI systems.",
      concept: "Industrial minimalism applied to information design.",
      technologies: ["React", "TypeScript", "CSS"],
      conceptual: true
    },
    {
      id: "monolith",
      title: "MONOLITH",
      subtitle: "Architecture Experience",
      description: "Spatial visualization of concrete, brushed aluminum and glass structures.",
      businessGoal: "Demonstrate architectural visualization in the browser.",
      concept: "Massive forms with precise material response.",
      technologies: ["Three.js", "PBR", "Postprocessing"],
      conceptual: true
    },
    {
      id: "velocity",
      title: "VELOCITY",
      subtitle: "Automotive Landing Page",
      description: "Dynamic motion-focused presentation with speed lines and metallic surfaces.",
      businessGoal: "Capture the essence of performance and precision.",
      concept: "Cinematic product reveal through motion.",
      technologies: ["GSAP", "WebGL", "Canvas"],
      conceptual: true
    }
  ],
  services: [
    {
      title: "Web Development",
      benefit: "Fast, maintainable, and scalable digital products that convert visitors into clients.",
      details: "Modern React applications with TypeScript, optimized for performance and long-term evolution."
    },
    {
      title: "Creative Development",
      benefit: "Experiences that stay in memory and differentiate your brand from competitors.",
      details: "Advanced scroll-driven narratives, custom interactions, and cinematic transitions."
    },
    {
      title: "3D & WebGL",
      benefit: "Photorealistic product configurators and spatial presentations that increase perceived value.",
      details: "Interactive models, real-time materials, and optimized WebGL scenes."
    },
    {
      title: "UI/UX Design",
      benefit: "Interfaces that feel inevitable — clear, precise, and emotionally resonant.",
      details: "Research-informed design systems with industrial luxury aesthetic."
    },
    {
      title: "E-commerce Experiences",
      benefit: "Product presentations that justify premium pricing and reduce returns.",
      details: "Immersive showcases, material accuracy, and seamless purchasing flows."
    },
    {
      title: "Performance Optimization",
      benefit: "Sites that load instantly and remain smooth on any device.",
      details: "Core Web Vitals excellence, dynamic quality scaling, and resource discipline."
    }
  ],
  process: [
    { step: "01", title: "Discovery", desc: "Deep understanding of business goals, audience, and constraints." },
    { step: "02", title: "Strategy", desc: "Concept direction, technical architecture, and experience map." },
    { step: "03", title: "Design", desc: "Visual system, interaction design, and material language." },
    { step: "04", title: "Implementation", desc: "Precision engineering of frontend, 3D, and animations." },
    { step: "05", title: "Testing", desc: "Cross-device validation, performance, and accessibility." },
    { step: "06", title: "Launch & Evolution", desc: "Deployment, monitoring, and continuous refinement." }
  ]
};
