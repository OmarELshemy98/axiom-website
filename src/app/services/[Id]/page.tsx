import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactElement } from "react";
import "../../../../src/css/general.css";
import "../../../../src/css/sectors.css";
import content from "../../../content.json";

// Define interfaces for your JSON data structure for type safety
interface Section {
  number?: string;
  title: string;
  firstParagraph?: string;
  secondParagraph?: string;
  line?: string; // FIX: Changed from boolean to string to match JSON data
  space?: string;
}

interface HeaderSection {
  firstParagraph?: string;
  secondParagraph?: string;
  imgUrl?: string;
}

interface ServiceContent {
  breadcrumbs: string;
  bgSection?: HeaderSection;
  greenbgSection?: HeaderSection;
  section1?: Section;
  section2?: Section;
  section3?: Section;
  section4?: Section;
  section5?: Section;
  section6?: Section;
  section7?: Section;
  section8?: Section;
  section9?: Section;
  section10?: Section;
  section11?: Section;
  section12?: Section;
  section13?: Section;
  section14?: Section;
  banner1?: { imgUrl: string };
  [key: string]: unknown; // Allows for other potential properties
}

export async function generateStaticParams() {
  const services = [
    { id: "informationTechnology" },
    { id: "cyberSecurity" },
    { id: "SmartManufacturing" },
    { id: "Training" },
    { id: "TransportationandMobility" },
    { id: "EngineeringandSystemsIntegration" },
    { id: "Logistics" },
  ];
  return services.map((service) => ({
    Id: service.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ Id: string }>;
}): Promise<Metadata> {
  const { Id } = await params;

  // This assertion will now work correctly
  const sectorContent = content.services[
    Id as keyof typeof content.services
  ] as ServiceContent;
  const headerSection =
    sectorContent?.bgSection || sectorContent?.greenbgSection;

  const canonical = `https://staging.axiomais.com/services/${Id}`;
  const title = `${sectorContent?.breadcrumbs || "Service"} | services - Axiomais`;
  const description = `${(headerSection?.firstParagraph || "").trim()} ${(
    headerSection?.secondParagraph || ""
  ).trim()}`.trim();

  const ogImage = headerSection?.imgUrl
    ? headerSection.imgUrl.startsWith("http")
      ? headerSection.imgUrl
      : `https://staging.axiomais.com${headerSection.imgUrl}`
    : "https://staging.axiomais.com/og/services-default.jpg";

  const valueProps: string[] = [];
  for (let i = 1; i <= 14; i++) {
    const sec = sectorContent?.[`section${i}`] as Section | undefined;
    if (sec?.title) {
      valueProps.push(sec.title);
    }
  }

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${canonical}#webpage`,
    url: canonical,
    name: sectorContent?.breadcrumbs || "Sectors",
    description,
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: ogImage,
      width: 1200,
      height: 630,
    },
    publisher: {
      "@id": "https://staging.axiomais.com/#organization",
    },
    ...(valueProps.length > 0 && {
      mainEntity: {
        "@type": "ItemList",
        itemListElement: valueProps.map((name, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name,
        })),
      },
    }),
  };

  const organizationSchema = {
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
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: "+201055007500",
        areaServed: "EG",
        availableLanguage: ["en", "ar"],
      },
    ],
  };

  const breadcrumbSchema = {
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
        name: "Services",
        item: "https://staging.axiomais.com/services",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: sectorContent?.breadcrumbs || "Service",
        item: canonical,
      },
    ],
  };

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      type: "website",
      siteName: "Axiomais",
      title,
      description,
      url: canonical,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      site: "@Axiomais",
      title,
      description,
      images: [ogImage],
    },
    other: {
      "application/ld+json": JSON.stringify([
        organizationSchema,
        webPageSchema,
        breadcrumbSchema,
      ]),
    },
  };
}

const page = async ({ params }: { params: Promise<{ Id: string }> }) => {
  const { Id } = await params;

  // This assertion will now work correctly
  const sectorContent = content.services[
    Id as keyof typeof content.services
  ] as ServiceContent;

  // Handle case where content for the given Id might not exist
  if (!sectorContent) {
    // In a real app, you would import and call notFound() from 'next/navigation'
    return <div>Service not found.</div>;
  }

  const headerSection = sectorContent.bgSection || sectorContent.greenbgSection;

  return (
    <>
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
            contactPoint: [
              {
                "@type": "ContactPoint",
                contactType: "customer service",
                telephone: "+201055007500",
                areaServed: "EG",
                availableLanguage: ["en", "ar"],
              },
            ],
          }),
        }}
      />

      {headerSection && (
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="head-contains d-none d-lg-flex align-items-center rounded ">
            <Link href="/" className="m-2 fw-bold">
              Home
            </Link>
            <i className="ms-1 fa-solid fa-play fa-2xs"></i>
            <span className="m-2">Services</span>
            <i className="ms-1 fa-solid fa-play fa-2xs"></i>
            <a href={`/services/${Id}`} className="">
              {sectorContent.breadcrumbs || "Service"}
            </a>
          </div>
          <div className="line"></div>
        </div>
      )}

      {(sectorContent.bgSection || (sectorContent as any).flxSection) && (
        <section className="first-section position-relative py-5">
          <div className="container">
            <div className="firstPart Row text-center">
              <p>{headerSection?.firstParagraph}</p>
              <div className="ellipse-background end-0"></div>
            </div>
            <div className="secondPart row pb-5">
              <p>{headerSection?.secondParagraph}</p>
            </div>
          </div>
        </section>
      )}

      {headerSection?.imgUrl && (
        <header
          className="EngHeader"
          style={{ position: "relative", width: "100%", height: "500px" }}
        >
          <img
            src={headerSection.imgUrl}
            alt={`${sectorContent?.breadcrumbs} Product Header`} // 👈 تحسين الـ alt text
            style={{
              width: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
        </header>
      )}

      <section className="Robotics position-relative">
        <div className="ellipse-background end-0 top-0"></div>
        <div className="container">
          <div className="Heade text-center">
            <p className="number">{sectorContent.section1?.number || ""}</p>
          </div>
          <div className="Heade text-center">
            <p>{sectorContent.section1?.title || ""}</p>
          </div>
          <div className="FirstParagh pt-4 text-center">
            <p>{sectorContent.section1?.firstParagraph || ""}</p>
          </div>
          <div className="SecondParagh pb-5 text-center">
            <p>{sectorContent.section1?.secondParagraph || ""}</p>
          </div>
          {sectorContent.section1?.line && (
            <div className="line-with-symbol my-4">
              <i className="fa-solid fa-diamond fa-rotate-270"></i>
            </div>
          )}
        </div>
        {sectorContent.banner1?.imgUrl && (
          <div
            className="robotics-img"
            style={{ position: "relative", width: "100%", height: "400px" }}
          >
            <Image
              src={sectorContent.banner1.imgUrl}
              alt={`${sectorContent.breadcrumbs || "Service"} Banner 1`}
              fill
              style={{ objectFit: "cover" }}
            />
          </div>
        )}
      </section>

      <section className="EngineeringLearningSystems">
        <div className="container position-relative">
          <div className="ellipse-background"></div>
          <div className="Heade text-center">
            <p className="number">{sectorContent.section2?.number || ""}</p>
          </div>
          <div className="Heade text-center">
            <p>{sectorContent.section2?.title || ""}</p>
          </div>
          <div className="FirstParagh text-center">
            <p>{sectorContent.section2?.firstParagraph || ""}</p>
          </div>
          {sectorContent.section2?.secondParagraph && (
            <div className="SecondParagh text-center">
              <p>{sectorContent.section2.secondParagraph}</p>
            </div>
          )}
          <div className="Space">
            <p>{sectorContent.section2?.space || ""}</p>
          </div>
          {sectorContent.section2?.line && (
            <div className="line-with-symbol my-5">
              <i className="fa-solid fa-diamond fa-rotate-270"></i>
            </div>
          )}
        </div>
      </section>

      {[3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]
        .map((num): ReactElement | null => {
          const section = sectorContent[`section${num}`] as Section | undefined;
          if (!section) return null;

          return (
            <section
              key={`section${num}`}
              className="DigitalLearningSolutions position-relative"
            >
              <div className="container mb-5">
                {section.number && (
                  <div className="Heade text-center">
                    <p className="number">{section.number}</p>
                  </div>
                )}
                <div className="Heade text-center pt-3">
                  <p>{section.title || ""}</p>
                </div>
                <div
                  className={
                    num <= 5 ? "FirstParagh text-center" : "FirstParagh"
                  }
                >
                  <p>{section.firstParagraph || ""}</p>
                </div>
                {section.secondParagraph && (
                  <div
                    className={
                      num <= 5 ? "SecondParagh text-center" : "SecondParagh"
                    }
                  >
                    <p>{section.secondParagraph}</p>
                  </div>
                )}
                {section.space && (
                  <div className="Space">
                    <p>{section.space}</p>
                  </div>
                )}
                {section.line && (
                  <div className="line-with-symbol my-5">
                    <i className="fa-solid fa-diamond fa-rotate-270"></i>
                  </div>
                )}
                <div className="ellipse-background"></div>
              </div>
            </section>
          );
        })
        .filter((item): item is ReactElement => item !== null)}
    </>
  );
};

export default page;
