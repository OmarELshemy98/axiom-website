export const ENHANCED_SEO_CONFIG = {
  language: {
    default: "en",
    supported: ["en", "ar"],
    hreflang: true,
  },

  geo: {
    country: "EG",
    region: "Cairo",
    city: "New Cairo",
    coordinates: {
      latitude: 30.0444,
      longitude: 31.2357,
    },
  },

  business: {
    name: "Axiom",
    legalName: "Axiom Advanced Industrial Solutions",
    description:
      "Leading provider of innovative engineering and technology solutions",
    industry: ["Technology", "Engineering", "Manufacturing", "Education"],
    founded: "2020",
    employees: "50-100",
    revenue: "1M-10M",
    certifications: ["ISO 9001", "ISO 27001"],
  },

  contact: {
    phone: ["+201055007500", "+201055007600"],
    email: "info@axiomais.com",
    address: {
      street: "25 El Nasr Axis",
      city: "New Cairo",
      state: "Cairo",
      country: "Egypt",
      postalCode: "11835",
    },
    workingHours: {
      monday: "09:00-17:00",
      tuesday: "09:00-17:00",
      wednesday: "09:00-17:00",
      thursday: "09:00-17:00",
      friday: "09:00-17:00",
      saturday: "Closed",
      sunday: "Closed",
    },
  },

  social: {
    facebook: "https://www.facebook.com/Axiomais",
    twitter: "https://x.com/Axiomais",
    instagram: "https://www.instagram.com/axiomais/",
    linkedin: "https://www.linkedin.com/company/axiomais",
    tiktok: "https://www.tiktok.com/@axiomais",
    youtube: "https://www.youtube.com/@Axiomais",
  },
};

export const ADVANCED_SCHEMAS = {
  webpage: (pageData: {
    url: string;
    title: string;
    description: string;
    datePublished?: string;
    dateModified?: string;
    author?: string;
    publisher?: string;
  }) => ({
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageData.url}#webpage`,
    url: pageData.url,
    name: pageData.title,
    description: pageData.description,
    datePublished: pageData.datePublished || new Date().toISOString(),
    dateModified: pageData.dateModified || new Date().toISOString(),
    author: pageData.author || ENHANCED_SEO_CONFIG.business.name,
    publisher: {
      "@type": "Organization",
      name: pageData.publisher || ENHANCED_SEO_CONFIG.business.name,
    },
    isPartOf: {
      "@type": "WebSite",
      "@id": "https://axiomais.com/#website",
    },
    about: {
      "@type": "Organization",
      "@id": "https://axiomais.com/#organization",
    },
    mainEntity: {
      "@type": "Organization",
      "@id": "https://axiomais.com/#organization",
    },
  }),

  organization: () => ({
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://axiomais.com/#organization",
    name: ENHANCED_SEO_CONFIG.business.name,
    legalName: ENHANCED_SEO_CONFIG.business.legalName,
    description: ENHANCED_SEO_CONFIG.business.description,
    url: "https://axiomais.com",
    logo: "https://axiomais.com/images/axiom-navbar.png",
    image: "https://axiomais.com/images/axiom-og-image.jpg",
    foundingDate: ENHANCED_SEO_CONFIG.business.founded,
    numberOfEmployees: ENHANCED_SEO_CONFIG.business.employees,
    industry: ENHANCED_SEO_CONFIG.business.industry,
    address: {
      "@type": "PostalAddress",
      streetAddress: ENHANCED_SEO_CONFIG.contact.address.street,
      addressLocality: ENHANCED_SEO_CONFIG.contact.address.city,
      addressRegion: ENHANCED_SEO_CONFIG.contact.address.state,
      addressCountry: ENHANCED_SEO_CONFIG.contact.address.country,
      postalCode: ENHANCED_SEO_CONFIG.contact.address.postalCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: ENHANCED_SEO_CONFIG.geo.coordinates.latitude,
      longitude: ENHANCED_SEO_CONFIG.geo.coordinates.longitude,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: ENHANCED_SEO_CONFIG.contact.phone[0],
        contactType: "customer service",
        areaServed: ENHANCED_SEO_CONFIG.geo.country,
        availableLanguage: ENHANCED_SEO_CONFIG.language.supported,
      },
      {
        "@type": "ContactPoint",
        telephone: ENHANCED_SEO_CONFIG.contact.phone[1],
        contactType: "customer service",
        areaServed: ENHANCED_SEO_CONFIG.geo.country,
        availableLanguage: ENHANCED_SEO_CONFIG.language.supported,
      },
    ],
    email: ENHANCED_SEO_CONFIG.contact.email,
    sameAs: Object.values(ENHANCED_SEO_CONFIG.social),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "17:00",
      },
    ],
  }),

  service: (serviceData: {
    name: string;
    description: string;
    url: string;
    category?: string;
    provider?: string;
    areaServed?: string[];
    serviceType?: string;
  }) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${serviceData.url}#service`,
    name: serviceData.name,
    description: serviceData.description,
    url: serviceData.url,
    category: serviceData.category || "Technology Services",
    provider: {
      "@type": "Organization",
      "@id": "https://axiomais.com/#organization",
      name: serviceData.provider || ENHANCED_SEO_CONFIG.business.name,
    },
    areaServed: serviceData.areaServed || [ENHANCED_SEO_CONFIG.geo.country],
    serviceType: serviceData.serviceType || "Professional Services",
    availableLanguage: ENHANCED_SEO_CONFIG.language.supported,
  }),

  // Product schema
  product: (productData: {
    name: string;
    description: string;
    url: string;
    image?: string;
    category?: string;
    brand?: string;
    manufacturer?: string;
    offers?: {
      price?: string;
      priceCurrency?: string;
      availability?: string;
    };
  }) => ({
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${productData.url}#product`,
    name: productData.name,
    description: productData.description,
    url: productData.url,
    image:
      productData.image || "https://axiomais.com/images/products/default.jpg",
    category: productData.category || "Technology Solutions",
    brand: {
      "@type": "Brand",
      name: productData.brand || ENHANCED_SEO_CONFIG.business.name,
    },
    manufacturer: {
      "@type": "Organization",
      "@id": "https://axiomais.com/#organization",
      name: productData.manufacturer || ENHANCED_SEO_CONFIG.business.name,
    },
    offers: productData.offers
      ? {
          "@type": "Offer",
          price: productData.offers.price,
          priceCurrency: productData.offers.priceCurrency || "USD",
          availability:
            productData.offers.availability || "https://schema.org/InStock",
          seller: {
            "@type": "Organization",
            "@id": "https://axiomais.com/#organization",
          },
        }
      : undefined,
  }),
};

export const CONTENT_OPTIMIZATION = {
  generateMetaDescription: (
    content: string,
    maxLength: number = 160,
  ): string => {
    if (content.length <= maxLength) return content;

    // Try to cut at sentence boundary
    const truncated = content.substring(0, maxLength - 3);
    const lastPeriod = truncated.lastIndexOf(".");
    const lastExclamation = truncated.lastIndexOf("!");
    const lastQuestion = truncated.lastIndexOf("?");

    const lastSentence = Math.max(lastPeriod, lastExclamation, lastQuestion);

    if (lastSentence > maxLength * 0.7) {
      return truncated.substring(0, lastSentence + 1);
    }

    return truncated + "...";
  },

  generateSlug: (title: string): string => {
    return title
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .trim();
  },

  generateInternalLinks: (
    content: string,
    availablePages: string[],
  ): Array<{
    text: string;
    url: string;
    context: string;
  }> => {
    const links: Array<{ text: string; url: string; context: string }> = [];

    availablePages.forEach((page) => {
      const keywords = page.toLowerCase().split("-");
      keywords.forEach((keyword) => {
        const regex = new RegExp(`\\b${keyword}\\b`, "gi");
        const matches = content.match(regex);

        if (matches && matches.length > 0) {
          links.push({
            text: keyword,
            url: `/${page}`,
            context: content.substring(
              Math.max(0, content.toLowerCase().indexOf(keyword) - 20),
              content.toLowerCase().indexOf(keyword) + keyword.length + 20,
            ),
          });
        }
      });
    });

    return links.slice(0, 5);
  },

  calculateKeywordDensity: (content: string, keyword: string): number => {
    const words = content.toLowerCase().split(/\s+/);
    const keywordCount = words.filter((word) =>
      word.includes(keyword.toLowerCase()),
    ).length;
    return keywordCount / words.length;
  },

  generateRelatedKeywords: (primaryKeyword: string): string[] => {
    const keywordMap: Record<string, string[]> = {
      engineering: [
        "technology",
        "manufacturing",
        "automation",
        "design",
        "development",
      ],
      robotics: [
        "automation",
        "AI",
        "manufacturing",
        "engineering",
        "technology",
      ],
      training: [
        "education",
        "learning",
        "development",
        "skills",
        "certification",
      ],
      cybersecurity: [
        "security",
        "protection",
        "defense",
        "privacy",
        "compliance",
      ],
      manufacturing: [
        "production",
        "automation",
        "industry",
        "engineering",
        "technology",
      ],
    };

    return keywordMap[primaryKeyword.toLowerCase()] || [];
  },
};

export const SEO_MONITORING = {
  trackSEOMetrics: (
    page: string,
    metrics: {
      title: string;
      description: string;
      keywords: string[];
      structuredData: boolean;
      internalLinks: number;
      externalLinks: number;
      imagesWithAlt: number;
      totalImages: number;
      h1Count: number;
      h2Count: number;
      wordCount: number;
    },
  ) => {
    // Log SEO metrics for monitoring
    console.log(`SEO Metrics for ${page}:`, {
      ...metrics,
      altTextCoverage: (metrics.imagesWithAlt / metrics.totalImages) * 100,
      keywordDensity: metrics.keywords.length,
      headingStructure: { h1: metrics.h1Count, h2: metrics.h2Count },
      contentLength: metrics.wordCount,
    });
  },

  validateSEO: (pageData: {
    title: string;
    description: string;
    keywords: string[];
    h1: string;
    images: Array<{ alt: string }>;
  }): {
    isValid: boolean;
    issues: string[];
    suggestions: string[];
  } => {
    const issues: string[] = [];
    const suggestions: string[] = [];

    if (pageData.title.length < 30) {
      issues.push("Title too short");
      suggestions.push("Increase title length to 30-60 characters");
    } else if (pageData.title.length > 60) {
      issues.push("Title too long");
      suggestions.push("Reduce title length to 30-60 characters");
    }

    if (pageData.description.length < 120) {
      issues.push("Description too short");
      suggestions.push("Increase description length to 120-160 characters");
    } else if (pageData.description.length > 160) {
      issues.push("Description too long");
      suggestions.push("Reduce description length to 120-160 characters");
    }

    if (pageData.keywords.length > 10) {
      issues.push("Too many keywords");
      suggestions.push("Reduce keywords to maximum 10");
    }

    if (!pageData.h1) {
      issues.push("Missing H1 tag");
      suggestions.push("Add a single H1 tag to the page");
    }

    const imagesWithoutAlt = pageData.images.filter((img) => !img.alt);
    if (imagesWithoutAlt.length > 0) {
      issues.push(`${imagesWithoutAlt.length} images without alt text`);
      suggestions.push("Add descriptive alt text to all images");
    }

    return {
      isValid: issues.length === 0,
      issues,
      suggestions,
    };
  },
};

export const ADVANCED_SEO_FEATURES = {
  generateSitemap: (
    pages: Array<{
      url: string;
      lastModified: string;
      changeFrequency:
        | "always"
        | "hourly"
        | "daily"
        | "weekly"
        | "monthly"
        | "yearly"
        | "never";
      priority: number;
    }>,
  ) => {
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (page) => `  <url>
    <loc>${page.url}</loc>
    <lastmod>${page.lastModified}</lastmod>
    <changefreq>${page.changeFrequency}</changefreq>
    <priority>${page.priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>`;
    return sitemap;
  },

  generateRobotsTxt: (sitemapUrl: string, disallowPaths: string[] = []) => {
    const robotsTxt = `User-agent: *
Allow: /
${disallowPaths.map((path) => `Disallow: ${path}`).join("\n")}

User-agent: GPTBot
Disallow: /

User-agent: ChatGPT-User
Disallow: /

User-agent: CCBot
Disallow: /

Sitemap: ${sitemapUrl}`;

    return robotsTxt;
  },

  generateHreflangTags: (pageUrl: string, supportedLanguages: string[]) => {
    return supportedLanguages.map((lang) => ({
      rel: "alternate",
      hreflang: lang,
      href: lang === "en" ? pageUrl : `${pageUrl}?lang=${lang}`,
    }));
  },
};
