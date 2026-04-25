// SEO configuration and utilities
export const SITE_CONFIG = {
  name: "Axiom",
  description:
    "Axiom is a leader in innovative solutions, empowering businesses and individuals by enhancing productivity, fostering growth, and bridging the gap between technology and learning for a brighter future.",
  url: "https://axiomais.com",
  ogImage: "https://axiomais.com/images/axiom-og-image.jpg",
  twitterHandle: "@Axiomais",
  keywords: [
    "Axiom",
    "education",
    "robotics",
    "engineering",
    "vocational training",
    "digital learning solutions",
    "technology training",
    "interactive learning",
    "STEM education",
    "vocational training systems",
    "robotics education",
    "training simulators",
    "e-learning",
    "online education",
    "workforce development",
    "skills training",
    "smart manufacturing",
    "CNC",
    "industry 4.0",
    "maritime training",
    "port simulators",
    "construction simulators",
    "mining simulators",
    "agricultural simulators",
    "programming simulations",
    "gamification",
    "AI in education",
    "virtual labs",
    "learning management systems",
    "ground robotics",
    "aerial robotics",
    "underwater robotics",
    "heavy equipment simulators",
    "light vehicle simulators",
    "welding simulators",
    "electrical engineering",
    "mechanical engineering",
    "mechatronics engineering",
    "industrial engineering",
    "chemical engineering",
    "drone technology",
    "coding education",
    "renewable energy",
    "process optimization",
    "manufacturing training",
    "manufacturing solutions",
    "advanced manufacturing technologies",
    "CNC turning",
    "CNC milling",
    "precision machining",
    "IoT in manufacturing",
    "AI in manufacturing",
    "data analytics in manufacturing",
    "automation training",
    "HVAC training",
    "automotive training",
    "industrial automation",
    "PLC programming",
    "fluid power training",
    "process control training",
  ],
  social: {
    facebook: "https://www.facebook.com/Axiomais",
    twitter: "https://x.com/Axiomais",
    instagram: "https://www.instagram.com/axiomais/",
    linkedin: "https://www.linkedin.com/company/axiomais",
    tiktok: "https://www.tiktok.com/@axiomais",
    youtube: "https://www.youtube.com/@Axiomais",
  },
  contact: {
    email: "info@axiomais.com",
    phone1: "+201055007500",
    phone2: "+201055007600",
    address: {
      street: "25 El Nasr Axis, New Cairo",
      city: "Cairo",
      country: "EG",
    },
  },
};

export interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogImage?: string;
  noIndex?: boolean;
  structuredData?: any[];
}

export function generateSEO({
  title,
  description,
  canonical,
  ogImage,
  noIndex = false,
  structuredData = [],
}: SEOProps) {
  const fullTitle = title ? `${title} | ${SITE_CONFIG.name}` : SITE_CONFIG.name;
  const metaDescription = description || SITE_CONFIG.description;
  const canonicalUrl = canonical || SITE_CONFIG.url;
  const ogImageUrl = ogImage || SITE_CONFIG.ogImage;

  return {
    title: fullTitle,
    description: metaDescription,
    canonical: canonicalUrl,
    ogImage: ogImageUrl,
    noIndex,
    structuredData,
    keywords: SITE_CONFIG.keywords.join(", "),
  };
}

// Common structured data schemas
export const generateOrganizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_CONFIG.url}/#organization`,
  name: SITE_CONFIG.name,
  url: SITE_CONFIG.url,
  logo: `${SITE_CONFIG.url}/images/axiom-navbar.png`,
  sameAs: Object.values(SITE_CONFIG.social),
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: SITE_CONFIG.contact.phone1,
      contactType: "customer service",
      areaServed: "EG",
      availableLanguage: ["en", "ar"],
    },
    {
      "@type": "ContactPoint",
      telephone: SITE_CONFIG.contact.phone2,
      contactType: "customer service",
      areaServed: "EG",
      availableLanguage: ["en", "ar"],
    },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE_CONFIG.contact.address.street,
    addressLocality: SITE_CONFIG.contact.address.city,
    addressCountry: SITE_CONFIG.contact.address.country,
  },
  email: SITE_CONFIG.contact.email,
});

export const generateWebsiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_CONFIG.url}/#website`,
  url: SITE_CONFIG.url,
  name: SITE_CONFIG.name,
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_CONFIG.url}/search?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
  publisher: {
    "@id": `${SITE_CONFIG.url}/#organization`,
  },
});

export const generateBreadcrumbSchema = (
  items: Array<{ name: string; url: string }>,
) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
});

// Product and Service schemas
export const generateProductSchema = (product: {
  name: string;
  description: string;
  url: string;
  image?: string;
  category?: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  "@id": `${product.url}#product`,
  name: product.name,
  description: product.description,
  url: product.url,
  image: product.image || `${SITE_CONFIG.url}/images/products/default.jpg`,
  category: product.category || "Technology Solutions",
  brand: {
    "@type": "Brand",
    name: SITE_CONFIG.name,
  },
  manufacturer: {
    "@id": `${SITE_CONFIG.url}/#organization`,
  },
});

export const generateServiceSchema = (service: {
  name: string;
  description: string;
  url: string;
  category?: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${service.url}#service`,
  name: service.name,
  description: service.description,
  url: service.url,
  category: service.category || "Technology Services",
  provider: {
    "@id": `${SITE_CONFIG.url}/#organization`,
  },
  areaServed: "EG",
  availableLanguage: ["en", "ar"],
});

export const generateFAQSchema = (
  faqs: Array<{ question: string; answer: string }>,
) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
});

export const generateLocalBusinessSchema = () => ({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_CONFIG.url}/#localbusiness`,
  name: SITE_CONFIG.name,
  description: SITE_CONFIG.description,
  url: SITE_CONFIG.url,
  telephone: SITE_CONFIG.contact.phone1,
  email: SITE_CONFIG.contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE_CONFIG.contact.address.street,
    addressLocality: SITE_CONFIG.contact.address.city,
    addressCountry: SITE_CONFIG.contact.address.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "30.0444",
    longitude: "31.2357",
  },
  openingHours: "Mo-Fr 09:00-17:00",
  sameAs: Object.values(SITE_CONFIG.social),
});
