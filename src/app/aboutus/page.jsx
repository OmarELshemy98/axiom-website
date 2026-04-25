import Image from "next/image";
import "../../css/aboutus.css";
import "../../css/general.css";
import {
  SITE_CONFIG,
  generateBreadcrumbSchema,
  generateSEO,
} from "../../lib/seo";

const seo = generateSEO({
  title: "About Us - Innovative Engineering & Technology Solutions",
  description:
    "Axiom is an engineering and technology company delivering innovative, secure, and scalable solutions. Learn about our mission, vision, and core values including integrity, innovation, and security-first approach.",
  canonical: `${SITE_CONFIG.url}/aboutus`,
  ogImage: `${SITE_CONFIG.url}/images/aboutus/2Mask_group.png`,
});

export const metadata = {
  title: seo.title,
  description: seo.description,
  keywords: [
    "about axiom",
    "company mission",
    "engineering solutions",
    "technology company",
    "team values",
    "integrity",
    "innovation",
    "customer commitment",
    "security-first approach",
    "systems integration",
    "engineering excellence",
    "digital transformation",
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
        alt: "About Axiom - Innovative Engineering & Technology Solutions",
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

const Page = () => {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: SITE_CONFIG.url },
    { name: "About Us", url: `${SITE_CONFIG.url}/aboutus` },
  ]);

  const aboutPageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${seo.canonical}#aboutpage`,
    url: seo.canonical,
    name: "About Us",
    description: seo.description,
    isPartOf: {
      "@id": `${SITE_CONFIG.url}/#website`,
    },
    about: {
      "@id": `${SITE_CONFIG.url}/#organization`,
    },
    breadcrumb: breadcrumbSchema,
    publisher: {
      "@id": `${SITE_CONFIG.url}/#organization`,
    },
    mainEntity: {
      "@type": "Organization",
      "@id": `${SITE_CONFIG.url}/#organization`,
      name: SITE_CONFIG.name,
      description:
        "Axiom is a technology and engineering-based company committed to delivering reliable, secure, and future-ready solutions tailored to the demands of today's dynamic operating landscapes.",
      mission:
        "To be recognized as a trusted partner, seamlessly integrating advanced technology with practical, impactful applications to drive the future of smart and secure industrial and critical infrastructure systems.",
      vision:
        "To empower organizations by delivering innovative and secure solutions that enhance operational efficiency, foster sustainable growth, and ensure resilience in a rapidly evolving digital landscape.",
      foundingDate: "2020",
      numberOfEmployees: "50-100",
      industry: ["Technology", "Engineering", "Manufacturing", "Education"],
      keywords: [
        "engineering solutions",
        "technology training",
        "robotics",
        "manufacturing",
        "cybersecurity",
        "smart manufacturing",
      ],
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is Axiom's mission?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "To be recognized as a trusted partner, seamlessly integrating advanced technology with practical, impactful applications to drive the future of smart and secure industrial and critical infrastructure systems.",
        },
      },
      {
        "@type": "Question",
        name: "What are Axiom's core values?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Our core values include integrity, innovation, customer commitment, client focus, collaboration & knowledge sharing, security by design, systems integration, and a security-first approach.",
        },
      },
      {
        "@type": "Question",
        name: "What industries does Axiom serve?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Axiom serves diverse strategic sectors including engineering, manufacturing, information technology, transportation, cybersecurity, logistics, oil & gas, and education.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutPageSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />

      <header>
        <div className="container">
          <div className="head-contains d-none d-lg-flex align-items-center">
            <a href="/" className="m-2 fw-bold">
              Home
            </a>
            <i className="ms-1 fa-solid fa-play fa-2xs"></i>
            <a href="/aboutus" className="ms-3">
              About Us
            </a>
          </div>
          <div className="line"></div>
        </div>

        <div className="container">
          <div className="brief">
            <p>
              We don’t just deploy technology — we engineer ecosystems where
              people, systems, and operations move in harmony. From immersive
              training and simulation to secure digital infrastructure and
              integrated cyber-physical systems, Axiom creates environments
              where people, machines, and missions align. Our solutions are
              grounded in real-world challenges, informed by deep industry
              insight, and tailored to future-proof your capabilities in a world
              driven by AI, automation, and evolving threats.
            </p>
          </div>
        </div>

        <div className="about-img">
          <Image
            src="/images/aboutus/2Mask_group.png"
            alt="Axiom team working on innovative engineering solutions"
            className="w-100"
            width={1200}
            height={600}
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 1200px"
          />
        </div>
      </header>

      <div className="color">
        <main className="">
          <section className="who-we ">
            <div className="container">
              <h1 className="who-title">WHO WE ARE</h1>
              <p className="who-desc text-align-left">
                Axiom is a technology and engineering-based company committed to
                delivering reliable, secure, and future-ready solutions tailored
                to the demands of today’s dynamic operating landscapes. We
                leverage deep technical expertise and a practical,
                results-driven approach to help organizations strengthen
                operational resilience, protect critical assets, and confidently
                navigate digital transformation.
              </p>
              <p className="who-desc">
                Across diverse strategic sectors, we combine technical
                expertise, system integration experience, and a sharp focus on
                risk-managed innovation. Whether deploying cyber-physical
                systems, advancing smart manufacturing, or supporting complex
                engineering projects, we integrate cutting-edge technology with
                specialized knowledge to deliver meaningful, lasting impact.
              </p>
              <div className="line-with-symbol mt-5">
                <i className="fa-solid fa-diamond fa-rotate-270"></i>
              </div>
            </div>
          </section>

          <section className="mission-vision who-we container">
            <div className="container d-flex justify-content-between flex-column flex-md-row gap-4">
              <div className="mission d-flex flex-column ">
                <div className="vision-title d-flex gap-4">
                  <div className="mission-logo">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="63"
                      height="63"
                      viewBox="0 0 57 57"
                      fill="none"
                    >
                      <g clipPath="url(#clip0_1628_692)">
                        <path
                          d="M28.5002 31.2287C30.0048 31.2287 31.2289 30.0046 31.2289 28.5C31.2289 26.9953 30.0048 25.7712 28.5002 25.7712C26.9957 25.7712 25.7715 26.9953 25.7715 28.5C25.7715 30.0046 26.9957 31.2287 28.5002 31.2287ZM28.5002 27.5904C29.0018 27.5904 29.4098 27.9984 29.4098 28.5C29.4098 29.0016 29.0018 29.4095 28.5002 29.4095C27.9986 29.4095 27.5906 29.0016 27.5906 28.5C27.5906 27.9984 27.9986 27.5904 28.5002 27.5904Z"
                          fill="#009DFF"
                        />
                        <path
                          d="M57 28.5C57 20.806 52.1019 14.2347 45.2602 11.7399C42.7654 4.89812 36.194 0 28.5 0C20.8058 0 14.2346 4.89812 11.7398 11.7399C4.89812 14.2347 0 20.806 0 28.5C0 36.194 4.89812 42.7653 11.7398 45.2601C14.2346 52.1019 20.8058 57 28.5 57C36.194 57 42.7654 52.1019 45.2602 45.2601C52.1019 42.7653 57 36.194 57 28.5ZM28.5 1.81915C34.9217 1.81915 40.4716 5.61923 43.0217 11.0883C41.78 10.8136 40.4905 10.6676 39.1675 10.6676C35.2746 10.6676 31.5439 11.9427 28.5001 14.2142C25.4562 11.9427 21.7255 10.6676 17.8326 10.6676C16.5095 10.6676 15.2201 10.8137 13.9785 11.0883C16.5284 5.61923 22.0783 1.81915 28.5 1.81915ZM44.5134 17.8325C44.5134 21.2661 43.4267 24.4505 41.5798 27.0606C38.3204 23.5417 33.6633 21.3351 28.5 21.3351C23.3366 21.3351 18.6796 23.5417 15.4202 27.0606C13.5733 24.4505 12.4866 21.2661 12.4866 17.8325C12.4866 16.2141 12.7288 14.6513 13.1774 13.1776C14.6512 12.7289 16.214 12.4866 17.8325 12.4866C21.178 12.4866 24.3902 13.5357 27.0562 15.4139C26.1127 16.2864 25.2562 17.2657 24.5082 18.3433C24.2217 18.756 24.324 19.3228 24.7368 19.6092C25.1495 19.8958 25.7163 19.7933 26.0027 19.3806C26.7292 18.3339 27.5698 17.3903 28.5 16.5601C29.4306 17.3907 30.2714 18.3346 30.9981 19.3819C31.2844 19.7946 31.851 19.8972 32.2639 19.6107C32.6766 19.3243 32.7791 18.7576 32.4928 18.3448C31.7446 17.2665 30.8877 16.2867 29.9438 15.4139C32.6099 13.5357 35.822 12.4866 39.1675 12.4866C40.7859 12.4866 42.3488 12.7288 43.8226 13.1774C44.2712 14.6513 44.5134 16.2141 44.5134 17.8325ZM43.8226 43.8224C42.3488 44.271 40.786 44.5132 39.1675 44.5132C35.822 44.5132 32.6098 43.4642 29.9438 41.586C30.8875 40.7134 31.7441 39.7337 32.4922 38.6558C32.7786 38.2431 32.6763 37.6764 32.2636 37.3899C31.8507 37.1037 31.2841 37.2058 30.9977 37.6187C30.271 38.6658 29.4303 39.6094 28.5 40.4398C27.5697 39.6094 26.729 38.6659 26.0024 37.6189C25.7161 37.2064 25.1495 37.1037 24.7365 37.3903C24.324 37.6768 24.2215 38.2435 24.5079 38.6562C25.256 39.734 26.1125 40.7135 27.0561 41.586C24.3901 43.4642 21.1779 44.5132 17.8324 44.5132C16.214 44.5132 14.6511 44.2711 13.1773 43.8223C12.7287 42.3486 12.4865 40.7858 12.4865 39.1674C12.4865 35.7338 13.5732 32.5494 15.4201 29.9393C18.6795 33.4581 23.3365 35.6648 28.4999 35.6648C33.6632 35.6648 38.3203 33.4581 41.5797 29.9393C43.4266 32.5494 44.5132 35.7338 44.5132 39.1674C44.5134 40.7859 44.2712 42.3487 43.8226 43.8224ZM33.8458 28.5C33.8458 31.4476 31.4477 33.8458 28.5 33.8458C25.5523 33.8458 23.1542 31.4476 23.1542 28.5C23.1542 25.5524 25.5523 23.1542 28.5 23.1542C31.4477 23.1542 33.8458 25.5524 33.8458 28.5ZM22.7576 32.7803C20.3656 31.8584 18.2492 30.3782 16.5682 28.5C18.2491 26.6218 20.3656 25.1417 22.7576 24.2197C21.8645 25.4147 21.3351 26.8966 21.3351 28.5C21.3351 30.1034 21.8645 31.5852 22.7576 32.7803ZM34.2424 32.7803C35.1355 31.5853 35.6649 30.1034 35.6649 28.5C35.6649 26.8966 35.1355 25.4148 34.2424 24.2197C36.6344 25.1416 38.7508 26.6218 40.4318 28.5C38.7508 30.3782 36.6343 31.8583 34.2424 32.7803ZM1.81915 28.5C1.81915 22.0784 5.61923 16.5287 11.0882 13.9785C10.8135 15.2201 10.6675 16.5095 10.6675 17.8325C10.6675 21.8293 11.9893 25.5231 14.2186 28.5C11.9893 31.4769 10.6675 35.1707 10.6675 39.1675C10.6675 40.4905 10.8135 41.7799 11.0882 43.0215C5.61923 40.4713 1.81915 34.9216 1.81915 28.5ZM28.5 55.1809C22.0783 55.1809 16.5284 51.3808 13.9783 45.9117C15.22 46.1864 16.5095 46.3324 17.8325 46.3324C21.7254 46.3324 25.4562 45.0573 28.5 42.7858C31.5439 45.0573 35.2746 46.3324 39.1675 46.3324C40.4906 46.3324 41.78 46.1863 43.0217 45.9117C40.4716 51.3808 34.9217 55.1809 28.5 55.1809ZM45.9118 43.0215C46.1864 41.7799 46.3325 40.4905 46.3325 39.1675C46.3325 35.1707 45.0107 31.4769 42.7814 28.5C45.0107 25.5231 46.3325 21.8293 46.3325 17.8325C46.3325 16.5095 46.1864 15.2201 45.9118 13.9785C51.3809 16.5285 55.1809 22.0784 55.1809 28.5C55.1809 34.9216 51.3809 40.4715 45.9118 43.0215Z"
                          fill="#009DFF"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_1628_692">
                          <rect width="57" height="57" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                  </div>
                  <h1>Vision</h1>
                </div>
                <div className="mission-desc d-flex align-items-center mt-3">
                  <p>
                    To empower organizations by delivering innovative and secure
                    solutions that enhance operational efficiency, foster
                    sustainable growth, and ensure resilience in a rapidly
                    evolving digital landscape.
                  </p>
                </div>
              </div>
              <div className="mission d-flex flex-column ">
                <div className="mission-title d-flex gap-4">
                  <div className="mission-logo">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="63"
                      height="63"
                      viewBox="0 0 63 63"
                      fill="none"
                    >
                      <path
                        d="M41.9204 18.2956C42.6892 17.5268 43.9355 17.5268 44.7043 18.2956C45.4732 19.0645 45.4732 20.3107 44.7043 21.0796L32.8918 32.8921C32.123 33.6609 30.8767 33.6609 30.1079 32.8921C29.339 32.1232 29.339 30.877 30.1079 30.1081L41.9204 18.2956Z"
                        fill="#009DFF"
                      />
                      <path
                        d="M49.7955 2.54548C50.3586 1.98242 51.2055 1.81393 51.9412 2.11866C52.6767 2.42344 53.1562 3.14125 53.1562 3.93744V9.84369H59.0625C59.8587 9.84369 60.5765 10.3233 60.8813 11.0588C61.186 11.7945 61.0175 12.6414 60.4545 13.2044L52.5795 21.0794C52.2103 21.4486 51.7096 21.6562 51.1875 21.6562H43.3125C42.2252 21.6562 41.3438 20.7748 41.3438 19.6874V11.8124L41.3534 11.6183C41.398 11.1674 41.5974 10.7436 41.9205 10.4205L49.7955 2.54548ZM45.2812 12.6276V17.7187H50.3723L54.3098 13.7812H51.1875C50.1002 13.7812 49.2187 12.8998 49.2187 11.8124V8.69013L45.2812 12.6276Z"
                        fill="#009DFF"
                      />
                      <path
                        d="M41.3438 31.5C41.3438 26.0634 36.9366 21.6562 31.5 21.6562C26.0634 21.6562 21.6562 26.0634 21.6562 31.5C21.6562 36.9366 26.0634 41.3438 31.5 41.3438C36.9366 41.3438 41.3438 36.9366 41.3438 31.5ZM45.2812 31.5C45.2812 39.1112 39.1112 45.2812 31.5 45.2812C23.8888 45.2812 17.7188 39.1112 17.7188 31.5C17.7188 23.8888 23.8888 17.7188 31.5 17.7188C39.1112 17.7188 45.2812 23.8888 45.2812 31.5Z"
                        fill="#009DFF"
                      />
                      <path
                        d="M3.9375 31.5C3.9375 16.2377 16.2377 3.9375 31.5 3.9375C36.9759 3.9375 42.0781 5.413 46.3541 8.19223C47.2656 8.7847 47.5249 10.005 46.9328 10.9166C46.3773 11.7711 45.2706 12.0514 44.3834 11.5952L44.2084 11.4953L43.524 11.0685C40.0635 9.00047 35.9636 7.875 31.5 7.875C18.4123 7.875 7.875 18.4123 7.875 31.5C7.875 44.5877 18.4123 55.125 31.5 55.125C44.5877 55.125 55.125 44.5877 55.125 31.5C55.125 26.7386 53.8441 22.3905 51.5047 18.7916C50.9126 17.88 51.1719 16.6597 52.0834 16.0672C52.938 15.5121 54.0631 15.7053 54.6886 16.4825L54.8078 16.6459L55.3134 17.4573C57.7656 21.5611 59.0625 26.3663 59.0625 31.5C59.0625 46.7623 46.7623 59.0625 31.5 59.0625C16.2377 59.0625 3.9375 46.7623 3.9375 31.5Z"
                        fill="#009DFF"
                      />
                    </svg>
                  </div>
                  <h1>Mission</h1>
                </div>
                <div className="mission-desc d-flex align-items-center mt-3">
                  <p>
                    To be recognized as a trusted partner, seamlessly
                    integrating advanced technology with practical, impactful
                    applications to drive the future of smart and secure
                    industrial and critical infrastructure systems.
                  </p>
                </div>
              </div>
            </div>
            <div className="line-with-symbol mt-5">
              <i className="fa-solid fa-diamond fa-rotate-270"></i>
            </div>
          </section>

          <div className="container">
            <h1 className="who-title">Core Value</h1>
          </div>
          <div className="d-none d-lg-block">
            <Image
              src="/images/why-axiom/mask-group.png"
              className="w-100"
              alt="Axiom core values: integrity, innovation, customer commitment, and security"
              width={1200}
              height={600}
              sizes="(max-width: 1200px) 100vw, 1200px"
            />
          </div>
          <div className="d-block d-lg-none">
            <Image
              src="/images/why-axiom/mask-group-mob.png"
              className="w-100"
              alt="Axiom core values: integrity, innovation, customer commitment, and security"
              width={768}
              height={400}
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>

          <section className="who-we ">
            <div className="container">
              <h1 className="who-title">Integrity</h1>
              <p className="who-desc ">
                We operate with transparency, responsibility, and a steadfast
                commitment to trust.
              </p>
              <div className="line-with-symbol mt-5">
                <i className="fa-solid fa-diamond fa-rotate-270"></i>
              </div>
            </div>
          </section>

          <section className="who-we ">
            <div className="container">
              <h1 className="who-title">Innovation</h1>
              <p className="who-desc ">
                We continuously advance in technology, fostering creativity to
                deliver forward-thinking and effective solutions.
              </p>
              <div className="line-with-symbol mt-5">
                <i className="fa-solid fa-diamond fa-rotate-270"></i>
              </div>
            </div>
          </section>

          <section className="who-we ">
            <div className="container">
              <h1 className="who-title">Customer Commitment</h1>
              <p className="who-desc ">
                We deeply understand our clients' unique needs and strategic
                priorities, working collaboratively to deliver tailored
                solutions that create measurable impact and long-term success.
              </p>
              <div className="line-with-symbol mt-5">
                <i className="fa-solid fa-diamond fa-rotate-270"></i>
              </div>
            </div>
          </section>

          <section className="who-we">
            <div className="container">
              <h1 className="who-title">Client Focus</h1>
              <p className="who-desc ">
                We partner closely with our clients, understanding their
                specific challenges and strategic objectives to provide tailored
                and impactful solutions.
              </p>
              <div className="line-with-symbol mt-5">
                <i className="fa-solid fa-diamond fa-rotate-270"></i>
              </div>
            </div>
          </section>

          <section className="who-we ">
            <div className="container">
              <h1 className="who-title">Collaboration & Knowledge Sharing</h1>
              <p className="who-desc ">
                We believe in teamwork, internal capability building, and
                long-term partnerships.
              </p>
              <div className="line-with-symbol mt-5">
                <i className="fa-solid fa-diamond fa-rotate-270"></i>
              </div>
            </div>
          </section>

          <section className="who-we ">
            <div className="container">
              <h1 className="who-title">Security by Design</h1>
              <p className="who-desc ">
                Cybersecurity is at the core of everything we do. With a
                proactive approach, we design robust and secure systems that
                resist evolving threats and keep operations running without
                disruption.
              </p>
              <div className="line-with-symbol mt-5">
                <i className="fa-solid fa-diamond fa-rotate-270"></i>
              </div>
            </div>
          </section>

          <section className="who-we ">
            <div className="container">
              <h1 className="who-title">Systems integration</h1>
              <p className="who-desc ">
                We address a key market gap by seamlessly integrating diverse
                systems and technologies, bridging disconnected environments to
                enhance efficiency, visibility, and performance where others
                fall short
              </p>
              <div className="line-with-symbol mt-5">
                <i className="fa-solid fa-diamond fa-rotate-270"></i>
              </div>
            </div>
          </section>

          <section className="who-we mb-5 ">
            <div className="container">
              <h1 className="who-title">Security-First Approach</h1>
              <p className="who-desc ">
                Embedding cybersecurity at the core of all our designs, we
                proactively implement robust protections that defend against
                emerging threats, safeguard critical assets, and ensure business
                continuity.
              </p>
            </div>
          </section>
        </main>
      </div>
    </>
  );
};

export default Page;
