// SEO optimization utilities and configurations

export const SEO_BEST_PRACTICES = {
  title: {
    maxLength: 60,
    minLength: 30,
    recommendedLength: 50,
  },
  description: {
    maxLength: 160,
    minLength: 120,
    recommendedLength: 150,
  },
  keywords: {
    maxCount: 10,
    recommendedCount: 5,
  },
};

// Page-specific SEO templates
export const PAGE_SEO_TEMPLATES = {
  home: {
    title: "Axiom - Connecting Technology Across Industries",
    description:
      "Discover Axiom's robotics, smart manufacturing, simulation, vocational training, and cybersecurity solutions—connecting technology across industries.",
    keywords: [
      "technology solutions",
      "engineering",
      "robotics",
      "manufacturing",
      "training",
      "cybersecurity",
    ],
  },
  about: {
    title: "About Us - Innovative Engineering & Technology Solutions",
    description:
      "Learn about Axiom's mission, vision, and core values. We deliver innovative, secure, and scalable engineering and technology solutions.",
    keywords: [
      "about axiom",
      "company mission",
      "engineering solutions",
      "technology company",
      "team values",
    ],
  },
  contact: {
    title: "Contact Us - Get in Touch",
    description:
      "Contact Axiom for personalized support and inquiries. We're here to help with engineering and technology solutions. Reach us via form, phone, or email.",
    keywords: [
      "contact axiom",
      "support",
      "inquiry",
      "engineering help",
      "technology consultation",
    ],
  },
  products: {
    title: "Products - Technology Solutions & Training Systems",
    description:
      "Explore Axiom's comprehensive range of technology products including robotics, simulation systems, engineering learning platforms, and manufacturing solutions.",
    keywords: [
      "products",
      "robotics",
      "simulation",
      "training systems",
      "manufacturing solutions",
    ],
  },
  sectors: {
    title: "Industry Sectors - Technology Solutions by Industry",
    description:
      "Discover how Axiom provides specialized technology solutions across education, engineering, manufacturing, logistics, transportation, and cybersecurity sectors.",
    keywords: [
      "industry sectors",
      "education technology",
      "manufacturing solutions",
      "logistics",
      "transportation",
      "cybersecurity",
    ],
  },
  services: {
    title: "Services - Engineering & Technology Solutions",
    description:
      "Explore Axiom's comprehensive services including IT solutions, cybersecurity, smart manufacturing, and systems integration across multiple industries.",
    keywords: [
      "services",
      "IT solutions",
      "cybersecurity",
      "smart manufacturing",
      "systems integration",
    ],
  },
};

// Generate optimized titles and descriptions
export function optimizeTitle(
  title: string,
  maxLength: number = SEO_BEST_PRACTICES.title.maxLength,
): string {
  if (title.length <= maxLength) return title;

  // Try to cut at a word boundary
  const truncated = title.substring(0, maxLength - 3);
  const lastSpace = truncated.lastIndexOf(" ");

  if (lastSpace > maxLength * 0.8) {
    return truncated.substring(0, lastSpace) + "...";
  }

  return truncated + "...";
}

export function optimizeDescription(
  description: string,
  maxLength: number = SEO_BEST_PRACTICES.description.maxLength,
): string {
  if (description.length <= maxLength) return description;

  // Try to cut at a sentence boundary
  const truncated = description.substring(0, maxLength - 3);
  const lastPeriod = truncated.lastIndexOf(".");
  const lastExclamation = truncated.lastIndexOf("!");
  const lastQuestion = truncated.lastIndexOf("?");

  const lastSentence = Math.max(lastPeriod, lastExclamation, lastQuestion);

  if (lastSentence > maxLength * 0.7) {
    return truncated.substring(0, lastSentence + 1);
  }

  return truncated + "...";
}

// Generate keyword-rich content suggestions
export const KEYWORD_SUGGESTIONS = {
  primary: [
    "axiom",
    "engineering solutions",
    "technology training",
    "robotics",
    "manufacturing",
    "simulation",
    "vocational training",
    "cybersecurity",
    "smart manufacturing",
    "industrial automation",
  ],
  secondary: [
    "STEM education",
    "engineering learning systems",
    "training simulators",
    "CNC technology",
    "process control",
    "system integration",
    "digital transformation",
    "workforce development",
    "skills training",
    "automation solutions",
  ],
  longTail: [
    "engineering training solutions",
    "robotics education systems",
    "manufacturing automation training",
    "industrial simulation platforms",
    "vocational skills development",
    "cybersecurity training programs",
    "smart manufacturing solutions",
    "engineering learning platforms",
    "technology workforce development",
    "automation training systems",
  ],
};

// Generate semantic keywords for better content optimization
export function generateSemanticKeywords(baseKeywords: string[]): string[] {
  const semanticVariations = [
    "solutions",
    "systems",
    "platforms",
    "services",
    "programs",
    "training",
    "education",
    "learning",
    "development",
    "solutions",
    "technology",
    "engineering",
    "industrial",
    "automation",
    "digital",
  ];

  const combinations: string[] = [];

  baseKeywords.forEach((keyword) => {
    semanticVariations.forEach((variation) => {
      combinations.push(`${keyword} ${variation}`);
    });
  });

  return [...new Set(combinations)].slice(0, 20); // Remove duplicates and limit
}

// Content optimization suggestions
export const CONTENT_OPTIMIZATION = {
  headings: {
    h1: "Use only one H1 per page with primary keyword",
    h2: "Use H2 for main sections with secondary keywords",
    h3: "Use H3 for subsections with long-tail keywords",
  },
  images: {
    altText: "Include descriptive alt text with relevant keywords",
    fileNames: "Use descriptive, keyword-rich file names",
    captions: "Add captions for better context and SEO",
  },
  links: {
    internal: "Use descriptive anchor text for internal links",
    external: "Use nofollow for external links when appropriate",
    structure: "Create logical link hierarchy",
  },
  content: {
    keywordDensity: "Maintain 1-2% keyword density",
    readability: "Use short sentences and paragraphs",
    structure: "Use bullet points and numbered lists",
  },
};

// Performance optimization recommendations
export const PERFORMANCE_RECOMMENDATIONS = {
  images: {
    formats: "Use WebP or AVIF for better compression",
    sizes: "Provide multiple image sizes for responsive design",
    lazy: "Implement lazy loading for below-the-fold images",
  },
  fonts: {
    preload: "Preload critical fonts",
    display: "Use font-display: swap for better loading",
    subset: "Use font subsets to reduce file size",
  },
  scripts: {
    defer: "Use defer or async for non-critical scripts",
    minify: "Minify JavaScript and CSS files",
    bundle: "Bundle and split code appropriately",
  },
  caching: {
    static: "Set appropriate cache headers for static assets",
    cdn: "Use CDN for global content delivery",
    compression: "Enable gzip/brotli compression",
  },
};
