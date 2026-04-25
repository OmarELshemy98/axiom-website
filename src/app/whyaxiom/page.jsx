import Head from "next/head"; // 👈 تم إضافة استيراد Head
import "../../css/aboutus.css";
import "../../css/general.css";
import "../../css/why-axiom.css";

const page = () => {
  return (
    <>
      <Head>
        {/* === Primary === */}
        <title>
          Why Choose Axiomais | Innovation, Security & Proven Delivery
        </title>
        <meta
          name="description"
          content="See why organizations choose Axiomais: cross-industry mastery, built-in cybersecurity, cutting-edge innovation, full lifecycle support, and a proven track record."
        />
        <link rel="canonical" href="https://staging.axiomais.com/why-axiom" />
        <meta name="robots" content="index,follow,max-image-preview:large" />

        {/* === Open Graph (Facebook/LinkedIn/etc.) === */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Axiomais" />
        <meta
          property="og:title"
          content="Why Choose Axiomais | Innovation, Security & Proven Delivery"
        />
        <meta
          property="og:description"
          content="Cross-industry expertise, security by design, and end-to-end delivery. Learn what sets Axiomais apart."
        />
        <meta
          property="og:url"
          content="https://staging.axiomais.com/why-axiom"
        />
        {/* Host a 1200×630 image here */}
        <meta
          property="og:image"
          content="https://staging.axiomais.com/og/why-axiom.jpg"
        />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="en_US" />

        {/* === Twitter === */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@Axiomais" />
        <meta
          name="twitter:title"
          content="Why Choose Axiomais | Innovation, Security & Proven Delivery"
        />
        <meta
          name="twitter:description"
          content="Cross-industry expertise, security by design, and end-to-end delivery. Learn what sets Axiomais apart."
        />
        <meta
          name="twitter:image"
          content="https://staging.axiomais.com/og/why-axiom.jpg"
        />

        {/* === JSON-LD: Organization (with socials) === */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": "https://staging.axiomais.com/#organization",
              name: "Axiomais",
              url: "https://staging.axiomais.com/",
              logo: "https://staging.axiomais.com/icons/android-chrome-512x512.png",
              sameAs: [
                "https://www.facebook.com/Axiomais",
                "https://x.com/Axiomais",
                "https://www.instagram.com/axiomais/",
                "https://www.linkedin.com/company/axiomais",
                "https://www.tiktok.com/@axiomais",
                "https://www.youtube.com/@Axiomais",
              ],
            }),
          }}
        />

        {/* === JSON-LD: WebPage + value props as ItemList === */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebPage",
              "@id": "https://staging.axiomais.com/why-axiom#webpage",
              url: "https://staging.axiomais.com/why-axiom",
              name: "Why Choose Axiomais",
              description:
                "Cross-industry mastery, built-in cybersecurity, cutting-edge innovation, full lifecycle support, proven success, and client-centered collaboration.",
              isPartOf: { "@id": "https://staging.axiomais.com/#website" },
              publisher: {
                "@id": "https://staging.axiomais.com/#organization",
              },
              primaryImageOfPage: {
                "@type": "ImageObject",
                url: "https://staging.axiomais.com/og/why-axiom.jpg",
                width: 1200,
                height: 630,
              },
              mainEntity: {
                "@type": "ItemList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Cross-Industry Mastery",
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "Built-In Cybersecurity",
                  },
                  {
                    "@type": "ListItem",
                    position: 3,
                    name: "Cutting-Edge Innovation",
                  },
                  {
                    "@type": "ListItem",
                    position: 4,
                    name: "Full Lifecycle Support",
                  },
                  {
                    "@type": "ListItem",
                    position: 5,
                    name: "Track Record of Success",
                  },
                  {
                    "@type": "ListItem",
                    position: 6,
                    name: "Client-Centered Collaboration",
                  },
                ],
              },
            }),
          }}
        />

        {/* === JSON-LD: Breadcrumbs === */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: "https://staging.axiomais.com/",
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Why Axiom",
                  item: "https://staging.axiomais.com/why-axiom",
                },
              ],
            }),
          }}
        />
      </Head>

      <header>
        <div className="container">
          <div className="head-contains d-none d-lg-flex align-items-center">
            <a href="/" className="m-2 fw-bold">
              Home
            </a>
            <i className="ms-1 fa-solid fa-play fa-2xs"></i>
            <a href="/why-axiom" className="ms-3">
              Why Axiom
            </a>
          </div>
          <div className="line"></div>
        </div>

        <div className="container">
          <div className="briefzz">
            <p>
              We are a trusted partner delivering bespoke, forward-thinking, and
              reliable solutions across diverse industries. Our commitment to
              excellence, innovation, and client collaboration ensures
              measurable value and sustainable outcomes.
            </p>
          </div>
        </div>

        <div className="d-none d-lg-block">
          <img
            src="/images/why-axiom/mask-group.png"
            className="w-100"
            alt="Core values"
          />
        </div>
        <div className="d-block d-lg-none">
          <img
            src="/images/why-axiom/mask-group-mob.png"
            className="w-100"
            alt="Core values (mobile)"
          />
        </div>
      </header>
      <main className="color">
        <section className="who-we ">
          <div className="container">
            <h1 className="who-title">Cross-Industry Mastery</h1>
            <p className="who-desc ">
              Leveraging comprehensive expertise and a nuanced understanding of
              diverse sectors, we design and implement solutions tailored
              precisely to your unique operational needs and business
              objectives.
            </p>

            <div className="line-with-symbol mt-5">
              <i className="fa-solid fa-diamond fa-rotate-270"></i>
            </div>
          </div>
        </section>
        <section className="who-we ">
          <div className="container">
            <h1 className="who-title">Built-In Cybersecurity</h1>
            <p className="who-desc ">
              Security is an integral part of everything we do. From inception
              to deployment, our solutions incorporate robust cybersecurity
              frameworks to protect your most critical assets against evolving
              threats.
            </p>

            <div className="line-with-symbol mt-5">
              <i className="fa-solid fa-diamond fa-rotate-270"></i>
            </div>
          </div>
        </section>
        <section className="who-we ">
          <div className="container">
            <h1 className="who-title">Cutting-Edge Innovation</h1>
            <p className="who-desc ">
              We stay ahead of the curve by leveraging the latest advancements
              in technology and industry trends. Our solutions are not just
              reactive to current challenges but proactively anticipate and
              address future opportunities.
            </p>

            <div className="line-with-symbol mt-5">
              <i className="fa-solid fa-diamond fa-rotate-270"></i>
            </div>
          </div>
        </section>
        <section className="who-we ">
          <div className="container">
            <h1 className="who-title">Full Lifecycle Support</h1>
            <p className="who-desc ">
              With end-to-end project delivery capabilities, we guide you
              seamlessly from initial concept and engineering through
              implementation, commissioning, and ongoing optimization, ensuring
              smooth transitions and continuous improvement.
            </p>

            <div className="line-with-symbol mt-5">
              <i className="fa-solid fa-diamond fa-rotate-270"></i>
            </div>
          </div>
        </section>
        <section className="who-we ">
          <div className="container">
            <h1 className="who-title">Track Record of Success</h1>
            <p className="who-desc ">
              Our portfolio and client testimonials reflect a history of
              delivering high-impact projects on time and on budget, earning us
              a reputation for quality and dependable partnership.
            </p>

            <div className="line-with-symbol mt-5">
              <i className="fa-solid fa-diamond fa-rotate-270"></i>
            </div>
          </div>
        </section>
        <section className="who-we mb-5 ">
          <div className="container">
            <h1 className="who-title">Client-Centered Collaboration</h1>
            <p className="who-desc ">
              We foster transparent, long-term relationships by aligning our
              goals closely with those of our clients, promoting open
              communication, agility, and co-creation at every stage.
            </p>
          </div>
        </section>
      </main>
    </>
  );
};
export default page;
