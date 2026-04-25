import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import "../css/home.css";
import { SITE_CONFIG, generateBreadcrumbSchema, generateSEO } from "../lib/seo";

// Generate page-specific SEO
const seo = generateSEO({
  title: "Connecting Technology Across Industries",
  description:
    "Discover Axiom's robotics, smart manufacturing, simulation, vocational training, and cybersecurity solutions—connecting technology across industries. Leading provider of engineering excellence and innovative solutions.",
  canonical: `${SITE_CONFIG.url}/`,
});

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  keywords: [
    "axiom",
    "technology solutions",
    "engineering",
    "robotics",
    "manufacturing",
    "training",
    "cybersecurity",
    "smart manufacturing",
    "vocational training",
    "simulation",
    "engineering excellence",
    "innovative solutions",
    "digital transformation",
    "automation",
    "STEM education",
  ],
  openGraph: {
    title: seo.title,
    description: seo.description,
    url: seo.canonical,
    type: "website",
    images: [
      {
        url: seo.ogImage,
        width: 1200,
        height: 630,
        alt: "Axiom - Connecting Technology Across Industries",
      },
    ],
  },
  twitter: {
    title: seo.title,
    description: seo.description,
    images: [seo.ogImage],
    card: "summary_large_image",
  },
  alternates: {
    canonical: seo.canonical,
  },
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
};

export default function Home() {
  // Generate breadcrumb schema
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: SITE_CONFIG.url },
  ]);

  // Homepage-specific structured data
  const homePageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_CONFIG.url}/#webpage`,
    url: SITE_CONFIG.url,
    name: seo.title,
    description: seo.description,
    isPartOf: {
      "@id": `${SITE_CONFIG.url}/#website`,
    },
    about: {
      "@id": `${SITE_CONFIG.url}/#organization`,
    },
    breadcrumb: breadcrumbSchema,
  };

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homePageSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      <section className="header-section position-relative ">
        <div className="home-logo">
          <Link href="/">
            <Image
              src="/images/axiom-navbar.png"
              alt="axiom-logo"
              width={200}
              height={40}
              priority
            />
          </Link>
        </div>

        <div className="content   responsive-container">
          <h1 className="my-3 header-title">
            Connecting Technology Across Industries
          </h1>
          <p className="my-5 header-desc">
            <span className="axiom-welcome">Welcome to Axiom</span> - where
            engineering excellence meets innovative solutions, driving progress
            across industries. We provide future-ready technologies, integrated
            systems, and customized solutions spanning engineering,
            manufacturing, information technology, transportation,
            cybersecurity, logistics, oil &amp; gas, and education.
          </p>
        </div>
      </section>

      <section>
        <div className=" mb-5  responsive-container">
          <div className="firstHeader">
            <p>
              Axiom is a leading providers of manufacturing, Engineering and
              automation services
            </p>
          </div>
          <div className="secondHeader">
            <p>
              We are committed to helping our customers achieve their goals by
              providing them with the best possible solutions.
            </p>
          </div>
        </div>
        <div className="line-with-symbol mt-4">
          <i className="fa-solid fa-diamond fa-rotate-270"></i>
        </div>
      </section>

      <section>
        <div className=" mt-5  responsive-container">
          <div className="card-section">
            <div className="card-item">
              <Image
                src="/images/home/cross-sector-expertise.png"
                alt="Cross-Sector Expertise"
                width={300}
                height={200}
              />
              <div className="card-item-title">Cross-Sector Expertise</div>
              <div className="card-item-desc">
                Delivering integrated technologies and systems that empower
                engineering, manufacturing, IT, cybersecurity, logistics, and
                education sectors.
              </div>
            </div>

            <div className="card-item">
              <Image
                src="/images/home/eye.png"
                alt="Comprehensive Product Range"
                width={300}
                height={200}
              />
              <div className="card-item-title">Comprehensive Product Range</div>
              <div className="card-item-desc">
                Providing advanced robotics, digital manufacturing platforms,
                industrial skills development solutions, and robust
                cybersecurity frameworks tailored to diverse operational
                requirements.
              </div>
            </div>

            <div className="card-item">
              <Image
                src="/images/home/vr.png"
                alt="Innovative and Practical Solutions"
                width={300}
                height={200}
              />
              <div className="card-item-title">
                Innovative and Practical Solutions
              </div>
              <div className="card-item-desc">
                Combining cutting-edge technology with real-world applications
                to enhance operational efficiency, workforce competency, and
                safety standards across industries.
              </div>
            </div>
          </div>
        </div>

        <div className="line-with-symbol mt-4">
          <i className="fa-solid fa-diamond fa-rotate-270"></i>
        </div>
      </section>

      <section>
        <div className="  responsive-container">
          <div>
            <div className="overflow-hidden">
              <div
                className="carousel-slides flex align-items-center justify-content-between"
                suppressHydrationWarning
              >
                <div className="carousel-slide w-full text-center p-4">
                  <span className="slide-number py-4">0.1</span>
                  <h3 className="slide-title py-4">
                    Cybersecurity & Information Technology
                  </h3>
                  <p className="slide-description py-4">
                    We deliver end-to-end cybersecurity and IT solutions that
                    safeguard critical assets, ensure operational continuity,
                    and uphold compliance across OT and IT environments.
                  </p>
                </div>

                <div className="carousel-slide w-full text-center p-4">
                  <span className="slide-number py-4">0.2</span>
                  <h3 className="slide-title py-4">
                    Smart Manufacturing 4.0 & Automation
                  </h3>
                  <p className="slide-description py-4">
                    We help industries harness intelligent, connected
                    technologies to optimize production, enhance efficiency, and
                    drive sustainable growth in the Industry 4.0 era.
                  </p>
                </div>

                <div className="carousel-slide w-full text-center p-4">
                  <span className="slide-number py-4">0.3</span>
                  <h3 className="slide-title py-4">
                    Engineering & Systems Integration
                  </h3>
                  <p className="slide-description py-4">
                    Our multidisciplinary engineering expertise enables seamless
                    technology integration, robust infrastructure development,
                    and customized end-to-end industrial system solutions.
                  </p>
                </div>

                <div className="carousel-slide w-full text-center p-4">
                  <span className="slide-number py-4">0.4</span>
                  <h3 className="slide-title py-4">
                    Transportation & Mobility
                  </h3>
                  <p className="slide-description py-4">
                    We understand the critical importance of reliable,
                    efficient, and secure infrastructure, especially in the
                    transportation sector
                  </p>
                </div>

                <div className="carousel-slide w-full text-center p-4">
                  <span className="slide-number py-4">0.5</span>
                  <h3 className="slide-title py-4">Training</h3>
                  <p className="slide-description py-4">
                    We empower the workforce with industry-relevant, job-ready
                    skills through hands-on training that ensures technical
                    excellence and professional growth.
                  </p>
                </div>

                <div className="carousel-slide w-full text-center p-4">
                  <span className="slide-number py-4">0.6</span>
                  <h3 className="slide-title py-4">Logistics</h3>
                  <p className="slide-description py-4">
                    We transform logistics through data-driven intelligence,
                    enabling safe, efficient, and optimized operations across
                    every level of the supply chain.
                  </p>
                </div>
              </div>
            </div>

            <div className="carousel-dots flex space-x-2 d-flex justify-content-center items-center gap-4">
              <button className="carousel-control prev text-gray-800 hover:text-gray-600 border-0 bg-transparent focus:outline-none p-2 d-flex align-items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="25"
                  viewBox="0 0 14 25"
                  fill="none"
                >
                  <path
                    d="M12.7513 24.1066L1.198 12.5532L12.7513 0.999878"
                    stroke="black"
                  />
                </svg>
              </button>
              <div className="dots-container d-flex align-items-center gap-2">
                <button
                  className="dot active"
                  aria-label="Go to slide 1"
                ></button>
                <button className="dot" aria-label="Go to slide 2"></button>
                <button className="dot" aria-label="Go to slide 3"></button>
                <button className="dot" aria-label="Go to slide 4"></button>
                <button className="dot" aria-label="Go to slide 5"></button>
                <button className="dot" aria-label="Go to slide 6"></button>
              </div>
              <button className="carousel-control next text-gray-800 hover:text-gray-600 border-0 bg-transparent focus:outline-none p-2 d-flex align-items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="25"
                  viewBox="0 0 14 25"
                  fill="none"
                >
                  <path
                    d="M1.02991 0.999878L12.5833 12.5532L1.02991 24.1066"
                    stroke="black"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
        <div className="line-with-symbol mt-4">
          <i className="fa-solid fa-diamond fa-rotate-270"></i>
        </div>
      </section>

      {/* last section: the cards */}
      <section className="activities-section  responsive-container ">
        {(() => {
          const cardData = [
            {
              description: "01",
              title: "Integrated Systems Engineering",
              img: "/images/home/card-1.png",
            },
            {
              description: "02",
              title: "Cybersecurity by Design",
              img: "/images/home/card-2.png",
            },
            {
              description: "03",
              title: "Simulation & Workforce Training",
              img: "/images/home/card-3.png",
            },
            {
              description: "04",
              title: "Academy Management",
              img: "/images/home/card-4.png",
            },
          ] as const;

          return (
            <div className="container carousel-section ">
              <h2 className="activities-title">
                Discover some of our activities
              </h2>
              <p className="activities-description">
                In an era of rapid technological advancement, our commitment to
                enhancing education is unwavering. Axiom is a leader in
                providing innovative solutions, dedicated to enhancing
                productivity and fostering growth across multiple sectors.
              </p>

              <div className="row justify-content-center g-4">
                {cardData.map((card, index) => (
                  <div className="col-12 col-md-6 col-lg-3 d-flex" key={index}>
                    <div
                      className="card-custom w-100"
                      style={{ backgroundImage: `url(${card.img})` }}
                    >
                      {/* The blue overlay that covers the left side */}
                      <div className="card-overlay" />
                      {/* The content box with white background and text */}
                      <div className="card-content">
                        <p className="card-description-custom">
                          {card.description}
                        </p>
                        <h3 className="card-title-custom">{card.title}</h3>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}

        {/* Bootstrap bundle via next/script */}
        <Script
          src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"
          strategy="afterInteractive"
        />
      </section>
    </>
  );
}
