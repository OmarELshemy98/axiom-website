// @ts-check
import ContactForm from "../../../components/contactForm";
import "../../css/contacus.css";
import "../../css/general.css";
import {
  SITE_CONFIG,
  generateBreadcrumbSchema,
  generateSEO,
} from "../../lib/seo";

// Generate page-specific SEO
const seo = generateSEO({
  title: "Contact Us - Get in Touch",
  description:
    "Contact Axiom for personalized support and inquiries. We're here to help with engineering and technology solutions. Reach us via form, phone, or email.",
  canonical: `${SITE_CONFIG.url}/contactus`,
  ogImage: `${SITE_CONFIG.url}/images/contactus/gradient.jpg`,
});

export const metadata = {
  title: seo.title,
  description: seo.description,
  openGraph: {
    title: seo.title,
    description: seo.description,
    url: seo.canonical,
    images: [
      {
        url: seo.ogImage,
        width: 1200,
        height: 630,
        alt: "Contact Axiom - Get in Touch",
      },
    ],
  },
  twitter: {
    title: seo.title,
    description: seo.description,
    images: [seo.ogImage],
  },
  alternates: {
    canonical: seo.canonical,
  },
};

const page = () => {
  // Generate breadcrumb schema
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: SITE_CONFIG.url },
    { name: "Contact Us", url: `${SITE_CONFIG.url}/contactus` },
  ]);

  // Contact page-specific structured data
  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${seo.canonical}#contactpage`,
    url: seo.canonical,
    name: "Contact Us",
    description: seo.description,
    isPartOf: {
      "@id": `${SITE_CONFIG.url}/#website`,
    },
    breadcrumb: breadcrumbSchema,
    publisher: {
      "@id": `${SITE_CONFIG.url}/#organization`,
    },
  };

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(contactPageSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      <header id="contact-us">
        <div className="container">
          <div className="row">
            <div className=" p-2 containted">
              <div className="d-none d-lg-flex align-items-center">
                <a href="/" className="m-2 fw-bold">
                  Home
                </a>
                <i className="ms-1 fa-solid fa-play fa-2xs"></i>
                <a href="/contactus" className="m-2">
                  Contact Us
                </a>
              </div>
            </div>
            <div className="head-content">
              <p>
                Have questions? Reach out through our contact form for
                personalized support and inquiries.
              </p>
            </div>
          </div>
        </div>
      </header>

      <section className="user-data">
        <div className="container position-relative">
          <div className="userEllipse"></div>
          <div className="ellipse-background end-0"></div>

          <div className="row">
            <h2 className="text-center mb-4 mt-4">Contact us</h2>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="static-data pb-3 position-relative">
        <div className="container position-relative">
          <div className="Axiom-data">
            <p>Address: 25 El Nasr Axis, New Cairo – Egypt </p>
            <p>Phone 1 : +2 010 5500 7500 </p>
            <p>Phone 2 : +2 010 5500 7600</p>
            <p>Email: info@axiomais.com</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default page;
