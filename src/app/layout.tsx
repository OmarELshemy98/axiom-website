import "@fortawesome/fontawesome-free/css/all.min.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Footer from "../../components/footer";
import Navbar from "../../components/navbar";
import { SITE_CONFIG, generateSEO } from "../lib/seo";
import "./globals.css";

// Initialize the Inter font with the subsets you need
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// Generate default metadata
const defaultSEO = generateSEO({});

export const metadata: Metadata = {
  title: {
    default: defaultSEO.title,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: defaultSEO.description,
  keywords: defaultSEO.keywords,
  authors: [{ name: SITE_CONFIG.name }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: defaultSEO.title,
    description: defaultSEO.description,
    images: [
      {
        url: defaultSEO.ogImage,
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name} - Connecting Technology Across Industries`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: SITE_CONFIG.twitterHandle,
    creator: SITE_CONFIG.twitterHandle,
    title: defaultSEO.title,
    description: defaultSEO.description,
    images: [defaultSEO.ogImage],
  },
  alternates: {
    canonical: SITE_CONFIG.url,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    // Add other verification methods as needed
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />

        {/* Favicon and PWA Icons */}
        <link rel="icon" href="/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#009DFF" />

        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />

        {/* Preload critical resources */}
        <link rel="preload" as="image" href="/images/axiom-navbar.png" />
        <link rel="preload" as="image" href="/images/home/header.png" />

        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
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
              ],
              address: {
                "@type": "PostalAddress",
                streetAddress: SITE_CONFIG.contact.address.street,
                addressLocality: SITE_CONFIG.contact.address.city,
                addressCountry: SITE_CONFIG.contact.address.country,
              },
              email: SITE_CONFIG.contact.email,
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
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
            }),
          }}
        />
      </head>
      <body className={`w-screen ${inter.className}`}>
        <Navbar />
        {children}
        <Footer />
        <script src="/script.js" />
      </body>
    </html>
  );
}
