import Head from "next/head"; // 👈 تم إضافة استيراد Head
import "../../../../src/css/general.css";
import "../../../../src/css/sectors.css";
import content from "../../../content.json";

export async function generateStaticParams() {
  const products = [
    { id: "engineeringLearningSystems" },
    { id: "robotics" },
    { id: "informationTechnology" },
    { id: "simulation" },
    { id: "manufacturing" },
    { id: "vocationalTrainingSolutions" },
    { id: "scienceLabEquipment" },
  ];

  return products.map((sector) => ({
    Id: sector.id,
  }));
}

const page = async ({ params }) => {
  const { Id } = await params;
  const productContent = content?.products[Id];
  const headerSection =
    productContent?.bgSection || productContent?.greenbgSection;

  // === Inserted code as per instructions ===
  const canonical = `https://staging.axiomais.com/products/${Id}`;
  const title = `${productContent?.breadcrumbs} | Products - Axiomais`;
  const description =
    `${(headerSection?.firstParagraph || "").trim()} ${(headerSection?.secondParagraph || "").trim()}`.trim();

  // absolute OG image (fallback provided)
  const ogImage = headerSection?.imgUrl
    ? headerSection.imgUrl.startsWith("http")
      ? headerSection.imgUrl
      : `https://staging.axiomais.com${headerSection.imgUrl}`
    : "https://staging.axiomais.com/og/products-default.jpg";
  // === End inserted code ===

  return (
    <>
      <Head>
        {/* === Primary === */}
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonical} />
        <meta name="robots" content="index,follow,max-image-preview:large" />

        {/* === Open Graph === */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Axiomais" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="en_US" />

        {/* === Twitter === */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@Axiomais" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={ogImage} />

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

        {/* === JSON-LD: WebPage for each product sector === */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebPage",
              "@id": `${canonical}#webpage`,
              url: canonical,
              name: productContent?.breadcrumbs || "Products",
              description,
              primaryImageOfPage: ogImage
                ? {
                    "@type": "ImageObject",
                    url: ogImage,
                    width: 1200,
                    height: 630,
                  }
                : undefined,
              publisher: {
                "@id": "https://staging.axiomais.com/#organization",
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
                  name: "Products",
                  item: "https://staging.axiomais.com/products",
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: productContent?.breadcrumbs,
                  item: canonical,
                },
              ],
            }),
          }}
        />
      </Head>

      {headerSection && (
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="head-contains d-none d-lg-flex align-items-center rounded">
            <a href="/" className="m-2 fw-bold">
              Home
            </a>
            <i className="ms-1 fa-solid fa-play fa-2xs"></i>
            <span className="m-2">Products</span>
            <i className="ms-1 fa-solid fa-play fa-2xs"></i>
            <a href={`/products/${Id}`} className="m-2">
              {productContent?.breadcrumbs}
            </a>
          </div>
          <div className="line"></div>
        </div>
      )}

      {headerSection && (
        <section className="first-section position-relative py-5">
          <div className="container">
            <div className="firstPart Row text-center">
              <p>{headerSection.firstParagraph}</p>
              <div className="ellipse-background end-0"></div>
            </div>
            <div className="secondPart row pb-5">
              <p>{headerSection.secondParagraph}</p>
            </div>
          </div>
        </section>
      )}

      {headerSection?.imgUrl && (
        <header className="EngHeader" style={{ position: "relative" }}>
          <img
            src={headerSection.imgUrl}
            alt={`${productContent?.breadcrumbs} Product Header`} // 👈 تحسين الـ alt text
            style={{
              width: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
        </header>
      )}

      {[...Array(14)].map((_, index) => {
        const sectionNum = index + 1;
        const section = productContent?.[`section${sectionNum}`];

        if (!section) return null;

        return (
          <section key={sectionNum} className="position-relative">
            <div className="container mb-5">
              {section.number && (
                <div className="Heade text-center">
                  <p className="number">{section.number}</p>
                </div>
              )}
              <div className="Heade text-center pt-3">
                <p>{section.title}</p>
              </div>
              <div className="FirstParagh ">
                <p>{section.firstParagraph}</p>
              </div>
              <div className="SecondParagh">
                <p>{section.secondParagraph}</p>
              </div>
              {section.space && (
                <div className="Space">
                  <p>{section.space}</p>
                </div>
              )}
              <div className="ellipse-background"></div>
              {section.line && (
                <div className="line-with-symbol my-5">
                  <i className="fa-solid fa-diamond fa-rotate-270"></i>
                </div>
              )}
            </div>
          </section>
        );
      })}

      {[1, 2, 3].map((num) => {
        const banner = productContent?.[`banner${num}`];
        if (!banner) return null;

        return (
          <div key={`banner${num}`}>
            <img
              src={banner.imgUrl}
              className="w-100"
              alt={`${productContent?.breadcrumbs} Banner ${num}`}
            />{" "}
            // 👈 تحسين الـ alt text
          </div>
        );
      })}

      {productContent?.lastBanner && (
        <div className="photo">
          <img
            src={productContent.lastBanner.imgUrl}
            className="w-100"
            alt={`${productContent?.breadcrumbs} Last Banner`} // 👈 تحسين الـ alt text
          />
        </div>
      )}
    </>
  );
};

export default page;
