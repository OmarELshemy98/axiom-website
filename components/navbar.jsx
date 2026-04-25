// src/components/Navbar.jsx
import Link from "next/link";

import "bootstrap/dist/css/bootstrap.min.css";
import "../src/css/general.css";
import "../src/css/navbar.css";

const Navbar = () => (
  <nav id="navbar" className="navbar navbar-expand-lg" suppressHydrationWarning>
    {/* Top row for the logo */}
    <div className="top-row-logo d-flex justify-content-center align-items-center">
      <div className="logo-container  ">
        <Link href="/">
          <img
            className="w-100 axiom-logo"
            src="/images/axiom-navbar.png"
            alt="axiom-logo"
          />
        </Link>
      </div>

      {/* Mobile burger menu, stays on the top-left */}
      <div
        id="burgerMenu"
        className="burger-menu d-flex d-lg-none position-absolute start-0 ms-3 mt-2"
      >
        <div className="burger-line"></div>
        <div className="burger-line"></div>
        <div className="burger-line"></div>
      </div>
    </div>

    {/* Bottom row for the navigation links and contact info */}
    <div className="bottom-row-links w-100 px-[5%]">
      <div className="sections d-flex justify-content-center align-items-center py-3 w-100">
        <ul
          id="navList"
          className="navbar-nav  h-2 d-none d-lg-flex w-100 me-4 justify-content-center align-items-center"
        >
          <li className="nav-home">
            <Link
              className="nav-link text-white mb-1"
              aria-current="page"
              href="/"
            >
              Home
            </Link>
          </li>
          {/* sectors droplist */}
          <li className="nav-home align nav-sectors has-submenu">
            <button
              className="nav-link btn-custom text-white p-1 mb-1 toggle-submenu"
              id="sectorsBtn"
            >
              Sectors <i className="fa-solid fa-chevron-down submenu-icon"></i>
            </button>
            <div className="sub-menu">
              <div
                id="sectorSubItems"
                className="sub-columns-container d-flex justify-content-center align-items-stretch"
                style={{
                  gap: "48px", // Equal horizontal gap between columns
                }}
              >
                <ul
                  className="list-unstyled d-flex flex-column justify-content-between"
                  style={{
                    gap: "16px", // Equal vertical gap between items
                    height: "100%",
                  }}
                >
                  <li>
                    <Link
                      className="dropdown-item submenu-link"
                      href="/sectors/logistics"
                    >
                      Logistics
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item submenu-link"
                      href="/sectors/education"
                    >
                      Education
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item submenu-link"
                      href="/sectors/engineering"
                    >
                      Engineering
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item submenu-link"
                      href="/sectors/WaterandElectricityPlants"
                    >
                      Water & Electricity Plants
                    </Link>
                  </li>
                </ul>
                <ul
                  className="list-unstyled d-flex flex-column justify-content-between"
                  style={{
                    gap: "16px", // Match the gap of the first column
                    height: "100%",
                  }}
                >
                  <li>
                    <Link
                      className="dropdown-item submenu-link"
                      href="/sectors/oilGas"
                    >
                      Oil & Gas
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item submenu-link"
                      href="/sectors/manufacturing"
                    >
                      Manufacturing
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item submenu-link"
                      href="/sectors/transportation"
                    >
                      Transportation
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item submenu-link"
                      href="/sectors/defenseSolutions"
                    >
                      Defense Solutions
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </li>
          {/* products droplist */}
          <li className="nav-home align nav-sectors has-submenu">
            <button
              className="nav-link btn-custom text-white p-1 mb-1 toggle-submenu"
              id="productsBtn"
            >
              Products <i className="fa-solid fa-chevron-down submenu-icon"></i>
            </button>
            <div className="sub-menu">
              <div
                id="productSubItems"
                className="sub-columns-container d-flex justify-content-center align-items-stretch"
                style={{
                  gap: "48px", // ensures equal horizontal gap between columns
                }}
              >
                <ul
                  className="list-unstyled d-flex flex-column justify-content-between"
                  style={{
                    gap: "16px", // ensures equal vertical gap between items
                    height: "100%",
                  }}
                >
                  <li>
                    <Link
                      className="dropdown-item submenu-link"
                      href="/products/robotics"
                    >
                      Robotics
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item submenu-link"
                      href="/products/simulation"
                    >
                      Simulation
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item submenu-link"
                      href="/products/manufacturing"
                    >
                      Manufacturing
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item submenu-link"
                      href="/products/informationTechnology"
                    >
                      Information Technology
                    </Link>
                  </li>
                </ul>
                <ul
                  className="list-unstyled d-flex flex-column justify-content-between"
                  style={{
                    gap: "16px", // ensures equal vertical gap between items
                    height: "100%",
                  }}
                >
                  <li>
                    <Link
                      className="dropdown-item submenu-link"
                      href="/products/scienceLabEquipment"
                    >
                      Science Lab Equipment
                    </Link>
                  </li>

                  <li>
                    <Link
                      className="dropdown-item submenu-link"
                      href="/products/engineeringLearningSystems"
                    >
                      Engineering Learning Systems
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item submenu-link"
                      href="/products/vocationalTrainingSolutions"
                    >
                      Vocational Training Solutions
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </li>
          {/* services droplist */}
          <li className="nav-home align nav-sectors has-submenu">
            <button
              className="nav-link btn-custom text-white p-1 mb-1 toggle-submenu"
              id="servicesBtn"
            >
              Services <i className="fa-solid fa-chevron-down submenu-icon"></i>
            </button>
            <div className="sub-menu">
              <div
                id="productSubItems"
                className="sub-columns-container d-flex justify-content-center align-items-start"
                style={{
                  gap: "48px", // same column gap, equal to gap-5
                }}
              >
                <ul
                  className="list-unstyled d-flex flex-column justify-content-between"
                  style={{ gap: "16px", height: "100%" }}
                >
                  <li>
                    <Link
                      className="dropdown-item submenu-link"
                      href="/services/cyberSecurity"
                    >
                      Cybersecurity
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item submenu-link"
                      href="/services/informationTechnology"
                    >
                      Information Technology
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item submenu-link"
                      href="/services/SmartManufacturing"
                    >
                      Smart Manufacturing 4.0
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item submenu-link"
                      href="/services/EngineeringandSystemsIntegration"
                    >
                      Engineering and Systems Integration
                    </Link>
                  </li>
                </ul>
                <ul
                  className="list-unstyled d-flex flex-column justify-content-between"
                  style={{ gap: "16px", height: "100%" }}
                >
                  <li>
                    <Link
                      className="dropdown-item submenu-link"
                      href="/services/Training"
                    >
                      Training
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item submenu-link"
                      href="/services/Logistics"
                    >
                      Logistics
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item submenu-link"
                      href="/services/TransportationandMobility"
                    >
                      Transportation and Mobility
                    </Link>
                  </li>
                  {/* Add empty <li> to balance the rows if required */}
                  <li style={{ visibility: "hidden" }}>&nbsp;</li>
                </ul>
              </div>
            </div>
          </li>

          <li className="nav-home">
            <Link
              className="nav-link text-white mb-1"
              aria-current="page"
              href="/whyaxiom"
            >
              Why Axiom
            </Link>
          </li>
          <li className="nav-home">
            <Link
              className="nav-link text-white mb-1"
              aria-current="page"
              href="/aboutus"
            >
              About us
            </Link>
          </li>
          <li className="nav-home">
            <Link
              className="nav-link text-white mb-1"
              aria-current="page"
              href="/contactus"
            >
              Contact Us
            </Link>
          </li>
        </ul>
      </div>
    </div>

    {/* mobile  Side Menu */}
    <div id="sideMenu" className="side-menu d-lg-none">
      <nav className="mt-5">
        <ul className="align-items-center mt-5 pt-5">
          <li>
            <Link className="border-bottom p-4" href="/">
              Home
            </Link>
          </li>
          {/* sector droplist mobile */}
          <li>
            <Link className="border-bottom p-4" href="/" id="sectorsLink">
              Sectors <i className="fa-solid fa-chevron-down"></i>
            </Link>
            <ul id="sectorsburgerSubMenu" style={{ display: "none" }}>
              <ul>
                <li>
                  <Link href="/sectors/logistics">Logistics</Link>
                </li>
                <li>
                  <Link href="/sectors/education">Education</Link>
                </li>
                <li>
                  <Link href="/sectors/engineering">Engineering</Link>
                </li>
                <li>
                  <Link href="/sectors/WaterandElectricityPlants">
                    Water & Electricity Plants
                  </Link>
                </li>
                <li>
                  <Link href="/sectors/oilGas">Oil & Gas</Link>
                </li>
              </ul>
              <ul>
                <li>
                  <Link href="/sectors/manufacturing">Manufacturing</Link>
                </li>
                <li>
                  <Link href="/sectors/transportation">Transportation</Link>
                </li>

                <li>
                  <Link href="/sectors/defenseSolutions">
                    Defense Solutions
                  </Link>
                </li>
              </ul>
            </ul>
          </li>
          {/* products droplist mobile */}
          <li>
            <Link className="border-bottom p-4" href="/" id="productLink">
              Products <i className="fa-solid fa-chevron-down"></i>
            </Link>
            <ul id="productburgerSubMenu" style={{ display: "none" }}>
              <ul>
                <li>
                  <Link href="/products/robotics">Robotics</Link>
                </li>
                <li>
                  <Link href="/products/simulation">Simulation</Link>
                </li>
                <li>
                  <Link href="/products/manufacturing">Manufacturing</Link>
                </li>
              </ul>
              <ul>
                <li>
                  <Link href="/products/informationTechnology">
                    Information Technology
                  </Link>
                </li>
                <li>
                  <Link href="/products/scienceLabEquipment">
                    Science Lab Equipment
                  </Link>
                </li>
                <li>
                  <Link href="/products/vocationalTrainingSolutions">
                    Vocational Training Solutions
                  </Link>
                </li>

                <li>
                  <Link href="/products/engineeringLearningSystems">
                    Engineering Learning Systems
                  </Link>
                </li>
              </ul>
            </ul>
          </li>
          {/* Services droplist mobile */}
          <li>
            <Link className="border-bottom p-4" href="/" id="sectorsLink">
              Services <i className="fa-solid fa-chevron-down"></i>
            </Link>
            <ul id="sectorsburgerSubMenu" style={{ display: "none" }}>
              <ul>
                <li>
                  <Link href="/services/cyberSecurity">Cybersecurity</Link>
                </li>
                <li>
                  <Link href="/services/informationTechnology">
                    Information Technology
                  </Link>
                </li>
                <li>
                  <Link href="/services/SmartManufacturing">
                    Smart Manufacturing 4.0
                  </Link>
                </li>
                <li>
                  <Link href="/services/EngineeringandSystemsIntegration">
                    Engineering and Systems Integration
                  </Link>
                </li>
                <li>
                  <Link href="/services/Training">Training</Link>
                </li>
              </ul>
              <li>
                <Link href="/services/Logistics">Logistics</Link>
              </li>
              <ul>
                <li>
                  <Link href="/services/TransportationandMobility">
                    Transportation and Mobility
                  </Link>
                </li>
              </ul>
            </ul>
          </li>
          <li>
            <Link className="border-bottom p-4" href="/whyaxiom">
              Why Axiom
            </Link>
          </li>
          <li>
            <Link className="border-bottom p-4" href="/aboutus">
              About Us
            </Link>
          </li>

          <li>
            <Link href="/contactus">Contact us</Link>
          </li>
        </ul>
      </nav>
    </div>
  </nav>
);

export default Navbar;
