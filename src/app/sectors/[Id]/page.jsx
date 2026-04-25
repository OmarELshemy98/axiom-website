import Head from "next/head"; // 👈 تم إضافة استيراد Head
import "../../../../src/css/general.css";
import "../../../../src/css/sectors.css";
import content from "../../../content.json";

export async function generateStaticParams() {
  // Define or fetch the list of possible sector IDs
  const sectors = [
    { id: "education" },
    { id: "engineering" },
    { id: "informationTechnology" },
    { id: "logistics" },
    { id: "manufacturing" },
    { id: "transportation" },
    { id: "WaterandElectricityPlants" },
    { id: "defenseSolutions" },
    { id: "oilGas" },
  ];

  // Map each sector to a params object
  return sectors.map((sector) => ({
    Id: sector.id,
  }));
}

const page = async ({ params }) => {
  const { Id } = await params;

  const sectorContent = content?.sectors[Id];
  const headerSection = sectorContent?.bgSection || sectorContent?.flxSection;

  // استخراج محتوى الوصف من الـ JSON
  const metaDescription = headerSection?.firstParagraph
    ? `${headerSection.firstParagraph} ${headerSection.secondParagraph || ""}`
    : "";
  const canonical = `https://staging.axiomais.com/sectors/${Id}`;
  const title = `${sectorContent?.breadcrumbs} | Sectors - Axiomais`;
  const description =
    `${(headerSection?.firstParagraph || "").trim()} ${(headerSection?.secondParagraph || "").trim()}`.trim();

  const ogImage = headerSection?.imgUrl
    ? headerSection.imgUrl.startsWith("http")
      ? headerSection.imgUrl
      : `https://staging.axiomais.com${headerSection.imgUrl}`
    : "https://staging.axiomais.com/og/sectors-default.jpg";

  // Optional: collect visible section headings for JSON-LD ItemList
  const valueProps = [];
  for (let i = 1; i <= 14; i++) {
    const sec = sectorContent?.[`section${i}`];
    if (sec?.title) valueProps.push(sec.title);
  }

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

        {/* === JSON-LD: WebPage + sector’s key sections as ItemList (if available) === */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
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
              mainEntity: valueProps.length
                ? {
                    "@type": "ItemList",
                    itemListElement: valueProps.map((name, idx) => ({
                      "@type": "ListItem",
                      position: idx + 1,
                      name,
                    })),
                  }
                : undefined,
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
                  name: "Sectors",
                  item: "https://staging.axiomais.com/sectors",
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: sectorContent?.breadcrumbs,
                  item: canonical,
                },
              ],
            }),
          }}
        />
      </Head>

      {headerSection && (
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="head-contains d-none d-lg-flex align-items-center  rounded ">
            <a href="/" className="m-2 fw-bold">
              Home
            </a>
            <i className="ms-1 fa-solid fa-play fa-2xs"></i>
            <span className="m-2">Sectors</span>
            <i className="ms-1 fa-solid fa-play fa-2xs"></i>
            <a href={`/sectors/${Id}`} className="m-2">
              {sectorContent?.breadcrumbs}
            </a>
          </div>
          <div className="line"></div>
        </div>
      )}
      {/* Content sections go here, after the main image header */}
      {(sectorContent?.bgSection || sectorContent?.flxSection) && (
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

      {headerSection && (
        <header className="EngHeader" style={{ position: "relative" }}>
          {headerSection.imgUrl && (
            <img
              src={`${headerSection.imgUrl}`}
              alt={`${sectorContent?.breadcrumbs} Sector Header`} // 👈 تحسين الـ alt text
              style={{
                width: "100%",

                objectFit: "cover",
                display: "block",
              }}
            />
          )}
        </header>
      )}

      {sectorContent?.section1 && (
        <section className="Robotics position-relative">
          <div className="ellipse-background end-0 top-0"></div>
          <div className="container">
            <div className="Heade text-center">
              <p className="number">{sectorContent?.section1.number}</p>
            </div>
            <div className="Heade text-center">
              <p>{sectorContent?.section1.title}</p>
            </div>
            <div className="FirstParagh pt-4 text-center">
              <p>{sectorContent?.section1.firstParagraph}</p>
            </div>
            <div className="SecondParagh pb-5 text-center">
              <p>{sectorContent?.section1.secondParagraph}</p>
            </div>
            {sectorContent?.section1.line && (
              <div className="line-with-symbol my-4">
                <i className="fa-solid fa-diamond fa-rotate-270"></i>
              </div>
            )}
          </div>
          {sectorContent?.banner1 && (
            <div className="robotics-img">
              <img
                src={`${sectorContent?.banner1.imgUrl}`}
                className="w-100"
                alt={`${sectorContent?.breadcrumbs} Banner 1`}
              />{" "}
              // 👈 تحسين الـ alt text
            </div>
          )}
        </section>
      )}

      {sectorContent?.section2 && (
        <section className="EngineeringLearningSystems">
          <div className="container position-relative">
            <div className="ellipse-background"></div>
            <div className="Heade text-center">
              <p className="number">{sectorContent?.section2.number}</p>
            </div>
            <div className="Heade text-center">
              <p>{`${sectorContent?.section2.title}`}</p>
            </div>
            <div className="FirstParagh text-center">
              <p>{`${sectorContent?.section2.firstParagraph}`}</p>
            </div>
            {sectorContent?.section2.secondParagraph && (
              <div className="SecondParagh text-center">
                <p>{`${sectorContent?.section2.secondParagraph}`}</p>
              </div>
            )}
            <div className="Space">
              <p>{`${sectorContent?.section2.space}`}</p>
            </div>
            {sectorContent?.section2.line && (
              <div className="line-with-symbol my-5">
                <i className="fa-solid fa-diamond fa-rotate-270"></i>
              </div>
            )}
          </div>
        </section>
      )}

      {sectorContent?.section3 && (
        <section className="VocationalTrainingSystems">
          <div className="container">
            <div className="Heade text-center">
              <p className="number">{sectorContent?.section3.number}</p>
            </div>
            <div className="Heade text-center pt-3">
              <p>{`${sectorContent?.section3.title}`}</p>
            </div>
            <div className="FirstParagh text-center">
              <p>{`${sectorContent?.section3.firstParagraph}`}</p>
            </div>
            {sectorContent?.section3.secondParagraph && (
              <div className="SecondParagh text-center">
                <p>{`${sectorContent?.section3.secondParagraph}`}</p>
              </div>
            )}
            <div className="Space">
              <p>{`${sectorContent?.section3.space}`}</p>
            </div>
            {sectorContent?.section3.line && (
              <div className="line-with-symbol my-5">
                <i className="fa-solid fa-diamond fa-rotate-270"></i>
              </div>
            )}
          </div>
        </section>
      )}

      {sectorContent?.section4 && (
        <section className="DigitalLearningSolutions position-relative">
          <div className="container">
            <div className="Heade text-center">
              <p className="number">{sectorContent?.section4.number}</p>
            </div>
            <div className="Heade text-center pt-3">
              <p>{`${sectorContent?.section4.title}`}</p>
            </div>
            <div className="FirstParagh text-center">
              <p>{`${sectorContent?.section4.firstParagraph}`}</p>
            </div>
            <div className="SecondParagh text-center">
              <p>{`${sectorContent?.section4.secondParagraph}`}</p>
            </div>
            <div className="Space">
              <p>{`${sectorContent?.section4.space}`}</p>
            </div>
            {sectorContent?.section4.line && (
              <div className="line-with-symbol my-5">
                <i className="fa-solid fa-diamond fa-rotate-270"></i>
              </div>
            )}
            <div className="ellipse-background"></div>
          </div>
        </section>
      )}

      {sectorContent?.section5 && (
        <section className="DigitalLearningSolutions position-relative">
          <div className="container mb-5">
            <div className="Heade text-center">
              <p className="number">{sectorContent?.section5.number}</p>
            </div>
            <div className="Heade text-center pt-3">
              <p>{`${sectorContent?.section5.title}`}</p>
            </div>
            <div className="FirstParagh text-center">
              <p>{`${sectorContent?.section5.firstParagraph}`}</p>
            </div>
            <div className="SecondParagh text-center">
              <p>{`${sectorContent?.section5.secondParagraph}`}</p>
            </div>
            <div className="Space">
              <p>{`${sectorContent?.section5.space}`}</p>
            </div>
            {sectorContent?.section5.line && (
              <div className="line-with-symbol my-5">
                <i className="fa-solid fa-diamond fa-rotate-270"></i>
              </div>
            )}
            <div className="ellipse-background"></div>
          </div>
        </section>
      )}
      {sectorContent?.section6 && (
        <section className="DigitalLearningSolutions position-relative">
          <div className="container mb-5">
            <div className="Heade text-center">
              <p className="number">{sectorContent?.section6.number}</p>
            </div>
            <div className="Heade text-center pt-3">
              <p>{`${sectorContent?.section6.title}`}</p>
            </div>
            <div className="FirstParagh">
              <p>{`${sectorContent?.section6.firstParagraph}`}</p>
            </div>
            <div className="SecondParagh">
              <p>{`${sectorContent?.section6.secondParagraph}`}</p>
            </div>
            <div className="Space">
              <p>{`${sectorContent?.section6.space}`}</p>
            </div>
            {sectorContent?.section6.line && (
              <div className="line-with-symbol my-5">
                <i className="fa-solid fa-diamond fa-rotate-270"></i>
              </div>
            )}
            <div className="ellipse-background"></div>
          </div>
        </section>
      )}
      {sectorContent?.section7 && (
        <section className="DigitalLearningSolutions position-relative">
          <div className="container mb-5">
            <div className="Heade text-center">
              <p className="number">{sectorContent?.section7.number}</p>
            </div>
            <div className="Heade text-center pt-3">
              <p>{`${sectorContent?.section7.title}`}</p>
            </div>
            <div className="FirstParagh">
              <p>{`${sectorContent?.section7.firstParagraph}`}</p>
            </div>
            <div className="SecondParagh">
              <p>{`${sectorContent?.section7.secondParagraph}`}</p>
            </div>
            <div className="Space">
              <p>{`${sectorContent?.section7.space}`}</p>
            </div>
            {sectorContent?.section7.line && (
              <div className="line-with-symbol my-5">
                <i className="fa-solid fa-diamond fa-rotate-270"></i>
              </div>
            )}
            <div className="ellipse-background"></div>
          </div>
        </section>
      )}
      {sectorContent?.section8 && (
        <section className="DigitalLearningSolutions position-relative">
          <div className="container mb-5">
            <div className="Heade text-center">
              <p className="number">{sectorContent?.section8.number}</p>
            </div>
            <div className="Heade text-center pt-3">
              <p>{`${sectorContent?.section8.title}`}</p>
            </div>
            <div className="FirstParagh">
              <p>{`${sectorContent?.section8.firstParagraph}`}</p>
            </div>
            <div className="SecondParagh">
              <p>{`${sectorContent?.section8.secondParagraph}`}</p>
            </div>
            <div className="Space">
              <p>{`${sectorContent?.section8.space}`}</p>
            </div>
            {sectorContent?.section8.line && (
              <div className="line-with-symbol my-5">
                <i className="fa-solid fa-diamond fa-rotate-270"></i>
              </div>
            )}
            <div className="ellipse-background"></div>
          </div>
        </section>
      )}
      {sectorContent?.section9 && (
        <section className="DigitalLearningSolutions position-relative">
          <div className="container mb-5">
            <div className="Heade text-center">
              <p className="number">{sectorContent?.section9.number}</p>
            </div>
            <div className="Heade text-center pt-3">
              <p>{`${sectorContent?.section9.title}`}</p>
            </div>
            <div className="FirstParagh">
              <p>{`${sectorContent?.section9.firstParagraph}`}</p>
            </div>
            <div className="SecondParagh">
              <p>{`${sectorContent?.section9.secondParagraph}`}</p>
            </div>
            <div className="Space">
              <p>{`${sectorContent?.section9.space}`}</p>
            </div>
            {sectorContent?.section9.line && (
              <div className="line-with-symbol my-5">
                <i className="fa-solid fa-diamond fa-rotate-270"></i>
              </div>
            )}
            <div className="ellipse-background"></div>
          </div>
        </section>
      )}
      {sectorContent?.section10 && (
        <section className="DigitalLearningSolutions position-relative">
          <div className="container mb-5">
            <div className="Heade text-center">
              <p className="number">{sectorContent?.section10.number}</p>
            </div>
            <div className="Heade text-center pt-3">
              <p>{`${sectorContent?.section10.title}`}</p>
            </div>
            <div className="FirstParagh">
              <p>{`${sectorContent?.section10.firstParagraph}`}</p>
            </div>
            <div className="SecondParagh">
              <p>{`${sectorContent?.section10.secondParagraph}`}</p>
            </div>
            <div className="Space">
              <p>{`${sectorContent?.section10.space}`}</p>
            </div>
            {sectorContent?.section10.line && (
              <div className="line-with-symbol my-5">
                <i className="fa-solid fa-diamond fa-rotate-270"></i>
              </div>
            )}
            <div className="ellipse-background"></div>
          </div>
        </section>
      )}
      {sectorContent?.section11 && (
        <section className="DigitalLearningSolutions position-relative">
          <div className="container mb-5">
            <div className="Heade text-center">
              <p className="number">{sectorContent?.section11.number}</p>
            </div>
            <div className="Heade text-center pt-3">
              <p>{`${sectorContent?.section11.title}`}</p>
            </div>
            <div className="FirstParagh">
              <p>{`${sectorContent?.section11.firstParagraph}`}</p>
            </div>
            <div className="SecondParagh">
              <p>{`${sectorContent?.section11.secondParagraph}`}</p>
            </div>
            <div className="Space">
              <p>{`${sectorContent?.section11.space}`}</p>
            </div>
            {sectorContent?.section11.line && (
              <div className="line-with-symbol my-5">
                <i className="fa-solid fa-diamond fa-rotate-270"></i>
              </div>
            )}
            <div className="ellipse-background"></div>
          </div>
        </section>
      )}
      {sectorContent?.section12 && (
        <section className="DigitalLearningSolutions position-relative">
          <div className="container mb-5">
            <div className="Heade text-center">
              <p className="number">{sectorContent?.section12.number}</p>
            </div>
            <div className="Heade text-center pt-3">
              <p>{`${sectorContent?.section12.title}`}</p>
            </div>
            <div className="FirstParagh">
              <p>{`${sectorContent?.section12.firstParagraph}`}</p>
            </div>
            <div className="SecondParagh">
              <p>{`${sectorContent?.section12.secondParagraph}`}</p>
            </div>
            <div className="Space">
              <p>{`${sectorContent?.section12.space}`}</p>
            </div>
            {sectorContent?.section12.line && (
              <div className="line-with-symbol my-5">
                <i className="fa-solid fa-diamond fa-rotate-270"></i>
              </div>
            )}
            <div className="ellipse-background"></div>
          </div>
        </section>
      )}
      {sectorContent?.section13 && (
        <section className="DigitalLearningSolutions position-relative">
          <div className="container mb-5">
            <div className="Heade text-center">
              <p className="number">{sectorContent?.section13.number}</p>
            </div>
            <div className="Heade text-center pt-3">
              <p>{`${sectorContent?.section13.title}`}</p>
            </div>
            <div className="FirstParagh">
              <p>{`${sectorContent?.section13.firstParagraph}`}</p>
            </div>
            <div className="SecondParagh">
              <p>{`${sectorContent?.section13.secondParagraph}`}</p>
            </div>
            <div className="Space">
              <p>{`${sectorContent?.section13.space}`}</p>
            </div>
            {sectorContent?.section13.line && (
              <div className="line-with-symbol my-5">
                <i className="fa-solid fa-diamond fa-rotate-270"></i>
              </div>
            )}
            <div className="ellipse-background"></div>
          </div>
        </section>
      )}
      {sectorContent?.section14 && (
        <section className="DigitalLearningSolutions position-relative">
          <div className="container mb-5">
            <div className="Heade text-center">
              <p className="number">{sectorContent?.section14.number}</p>
            </div>
            <div className="Heade text-center pt-3">
              <p>{`${sectorContent?.section14.title}`}</p>
            </div>
            <div className="FirstParagh">
              <p>{`${sectorContent?.section14.firstParagraph}`}</p>
            </div>
            <div className="SecondParagh">
              <p>{`${sectorContent?.section14.secondParagraph}`}</p>
            </div>
            <div className="Space">
              <p>{`${sectorContent?.section14.space}`}</p>
            </div>
            {sectorContent?.section14.line && (
              <div className="line-with-symbol my-5">
                <i className="fa-solid fa-diamond fa-rotate-270"></i>
              </div>
            )}
            <div className="ellipse-background"></div>
          </div>
        </section>
      )}
    </>
  );
};

export default page;
