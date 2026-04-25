// Performance optimization utilities and configurations

export const PERFORMANCE_CONFIG = {
  // Image optimization settings
  images: {
    quality: 85,
    formats: ["image/webp", "image/avif"],
    sizes: "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
    placeholder: "blur",
    blurDataURL:
      "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q==",
  },

  // Font optimization
  fonts: {
    display: "swap",
    preload: true,
    fallback: [
      "system-ui",
      "-apple-system",
      "BlinkMacSystemFont",
      "Segoe UI",
      "Roboto",
      "sans-serif",
    ],
  },

  // Script optimization
  scripts: {
    strategy: "afterInteractive",
    defer: true,
    async: true,
  },

  // Critical resource preloading
  preload: [
    "/images/axiom-navbar.png",
    "/images/home/header.png",
    "/images/home/cross-sector-expertise.png",
    "/images/home/comprehensive-product-range.png",
    "/images/home/innovative-and-practical-solutions.png",
  ],
};

// Image optimization component props
export const getImageProps = (src: string, alt: string, priority = false) => ({
  src,
  alt,
  priority,
  quality: PERFORMANCE_CONFIG.images.quality,
  sizes: PERFORMANCE_CONFIG.images.sizes,
  placeholder: PERFORMANCE_CONFIG.images.placeholder,
  blurDataURL: PERFORMANCE_CONFIG.images.blurDataURL,
});

// Critical CSS inlining for above-the-fold content
export const CRITICAL_CSS = `
  /* Critical above-the-fold styles */
  .header-section {
    background: linear-gradient(135deg, #009DFF 0%, #0066CC 100%);
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    color: white;
    position: relative;
  }

  .header-title {
    font-size: 3rem;
    font-weight: 700;
    line-height: 1.2;
    margin-bottom: 1.5rem;
    text-align: center;
  }

  .header-desc {
    font-size: 1.2rem;
    line-height: 1.6;
    max-width: 800px;
    text-align: center;
    margin: 0 auto;
  }

  .home-logo {
    position: absolute;
    top: 2rem;
    left: 2rem;
    z-index: 10;
  }

  @media (max-width: 768px) {
    .header-title {
      font-size: 2rem;
    }

    .header-desc {
      font-size: 1rem;
      padding: 0 1rem;
    }
  }
`;

// Performance monitoring utilities
export const PERFORMANCE_METRICS = {
  // Core Web Vitals thresholds
  LCP: 2.5, // Largest Contentful Paint (seconds)
  FID: 100, // First Input Delay (milliseconds)
  CLS: 0.1, // Cumulative Layout Shift

  // Additional metrics
  TTFB: 600, // Time to First Byte (milliseconds)
  FCP: 1.8, // First Contentful Paint (seconds)
  SI: 3.4, // Speed Index (seconds)
};

// Resource hints for better performance
export const RESOURCE_HINTS = {
  preconnect: ["https://fonts.googleapis.com", "https://fonts.gstatic.com"],
  dnsPrefetch: [
    "https://www.google-analytics.com",
    "https://www.googletagmanager.com",
  ],
  preload: [
    {
      href: "/images/axiom-navbar.png",
      as: "image",
    },
    {
      href: "/images/home/header.png",
      as: "image",
    },
  ],
};

// Bundle optimization
export const BUNDLE_OPTIMIZATION = {
  // Code splitting strategies
  splitting: {
    vendor: true,
    common: true,
    async: true,
  },

  // Tree shaking optimization
  treeShaking: {
    sideEffects: false,
    usedExports: true,
  },

  // Compression settings
  compression: {
    gzip: true,
    brotli: true,
    level: 6,
  },
};

// Caching strategies
export const CACHING_STRATEGIES = {
  // Static assets
  static: {
    maxAge: 31536000, // 1 year
    immutable: true,
  },

  // HTML pages
  html: {
    maxAge: 0,
    mustRevalidate: true,
  },

  // API responses
  api: {
    maxAge: 300, // 5 minutes
    staleWhileRevalidate: 86400, // 1 day
  },
};

// Performance optimization recommendations
export const OPTIMIZATION_TIPS = {
  images: [
    "Use Next.js Image component for automatic optimization",
    "Implement WebP/AVIF formats for better compression",
    "Add proper alt text for accessibility and SEO",
    "Use responsive images with sizes attribute",
    "Implement lazy loading for below-the-fold images",
    "Preload critical above-the-fold images",
  ],

  fonts: [
    "Use font-display: swap for better loading experience",
    "Preload critical fonts",
    "Use font subsets to reduce file size",
    "Implement fallback fonts",
    "Avoid too many font weights",
  ],

  scripts: [
    "Defer non-critical JavaScript",
    "Use async for independent scripts",
    "Implement code splitting",
    "Minify and compress JavaScript",
    "Remove unused code with tree shaking",
  ],

  css: [
    "Inline critical CSS",
    "Defer non-critical CSS",
    "Use CSS modules for better caching",
    "Minify and compress CSS",
    "Remove unused CSS",
  ],

  general: [
    "Enable compression (gzip/brotli)",
    "Use CDN for static assets",
    "Implement proper caching headers",
    "Optimize database queries",
    "Use service workers for caching",
    "Implement progressive web app features",
  ],
};

// Performance monitoring and analytics
export const MONITORING_SETUP = {
  // Google Analytics 4 setup
  analytics: {
    measurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
    config: {
      page_title: document.title,
      page_location: window.location.href,
      custom_map: {
        custom_parameter_1: "performance_metric",
      },
    },
  },

  // Performance monitoring
  performance: {
    enableWebVitals: true,
    enableCoreWebVitals: true,
    enableCustomMetrics: true,
  },

  // Error tracking
  errorTracking: {
    enableConsoleErrors: true,
    enableUnhandledRejections: true,
    enableResourceErrors: true,
  },
};

// SEO performance optimizations
export const SEO_PERFORMANCE = {
  // Meta tags optimization
  meta: {
    titleLength: { min: 30, max: 60, recommended: 50 },
    descriptionLength: { min: 120, max: 160, recommended: 150 },
    keywordsCount: { max: 10, recommended: 5 },
  },

  // Structured data optimization
  structuredData: {
    enableOrganization: true,
    enableWebSite: true,
    enableBreadcrumbs: true,
    enableFAQ: true,
    enableProduct: true,
    enableService: true,
  },

  // Content optimization
  content: {
    headingStructure: true,
    internalLinking: true,
    keywordDensity: 0.02, // 2%
    readabilityScore: 60, // Flesch Reading Ease
  },
};
