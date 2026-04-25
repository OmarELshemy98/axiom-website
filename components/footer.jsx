import Link from "next/link";
import "../src/css/footer.css";

const Footer = () => {
  return (
    <footer className="footer-black text-white px-5 py-4">
      <div className="main-footer-container ">
        <div className="footer-header-section">
          <Link href="/" className="footer-logo-link">
            <img
              src="/images/axiom.png"
              alt="Axiom Logo"
              className="footer-logo-img"
            />
          </Link>
          <div className="follow-us-container">
            <span className="follow-us-text">Follow Us</span>
            <div className="social-icons-container">
              <Link
                href="https://www.facebook.com/Axiomais"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  className="social-icon"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 32 32"
                  fill="none"
                >
                  <path d="M31.29 15.65C31.29 24.29 24.29 31.3 15.64 31.3C7 31.29 0 24.29 0 15.65C0 7 7 0 15.65 0C24.29 0 31.3 7 31.3 15.65H31.29Z" />
                  <path
                    d="M20.2799 14.4298L20.0199 16.5198C19.9799 16.8698 19.6799 17.1298 19.3299 17.1298H15.9399V25.8798C15.5799 25.9098 15.2199 25.9298 14.8499 25.9298C14.0299 25.9298 13.2299 25.8498 12.4599 25.6898V17.1298H9.84992C9.60992 17.1298 9.41992 16.9298 9.41992 16.6898V14.0698C9.41992 13.8298 9.61992 13.6298 9.84992 13.6298H12.4599V9.69984C12.4599 7.28984 14.4099 5.33984 16.8099 5.33984H19.8499C20.0899 5.33984 20.2799 5.53984 20.2799 5.77984V8.39984C20.2799 8.63984 20.0799 8.83984 19.8499 8.83984H17.6799C16.7199 8.83984 15.9399 9.61984 15.9399 10.5898V13.6498H19.5899C20.0099 13.6498 20.3299 14.0198 20.2799 14.4398V14.4298Z"
                    fill="white"
                  />
                </svg>
              </Link>
              <Link
                href="https://x.com/Axiomais"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  className="social-icon"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 33 32"
                  fill="none"
                >
                  <path d="M32.26 15.65C32.26 24.29 25.26 31.3 16.61 31.3C7.96996 31.3 0.959961 24.3 0.959961 15.65C0.959961 7.01 7.95996 0 16.61 0C25.25 0 32.26 7 32.26 15.65Z" />
                  <path
                    d="M18.8797 14.2099L25.2097 7.43994H22.8097L17.8397 12.7499L14.0397 7.43994H7.46973L14.1197 16.7399L7.46973 23.8599H9.86972L15.1597 18.1999L19.2097 23.8599H25.7797L18.8797 14.2199V14.2099ZM10.8397 9.17994H13.1297L22.3897 22.1099H20.0997L10.8397 9.17994Z"
                    fill="white"
                  />
                </svg>
              </Link>
              <Link
                href="https://www.instagram.com/axiomais/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  className="social-icon"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 33 32"
                  fill="none"
                >
                  <path d="M32.2399 15.65C32.2399 24.29 25.2399 31.3 16.5899 31.3C7.94993 31.3 0.939941 24.3 0.939941 15.65C0.939941 7.01 7.93994 0 16.5899 0C25.2299 0 32.2399 7 32.2399 15.65Z" />
                  <path
                    d="M20.8401 7.43994H12.3501C10.1601 7.43994 8.39014 9.20994 8.39014 11.3999V19.8899C8.39014 22.0799 10.1601 23.8499 12.3501 23.8499H20.8401C23.0301 23.8499 24.8001 22.0799 24.8001 19.8899V11.3999C24.8001 9.20994 23.0301 7.43994 20.8401 7.43994ZM23.3801 19.6099C23.3801 21.1699 22.1101 22.4399 20.5501 22.4399H12.6301C11.0701 22.4399 9.80014 21.1699 9.80014 19.6099V11.6899C9.80014 10.1299 11.0701 8.85994 12.6301 8.85994H20.5501C22.1101 8.85994 23.3801 10.1299 23.3801 11.6899V19.6099Z"
                    fill="white"
                  />
                  <path
                    d="M16.5999 11.3999C14.2599 11.3999 12.3599 13.2999 12.3599 15.6399C12.3599 17.9799 14.2599 19.8799 16.5999 19.8799C18.9399 19.8799 20.8399 17.9799 20.8399 15.6399C20.8399 13.2999 18.9399 11.3999 16.5999 11.3999ZM16.5999 18.4799C15.0399 18.4799 13.7699 17.2099 13.7699 15.6499C13.7699 14.0899 15.0399 12.8199 16.5999 12.8199C18.1599 12.8199 19.4299 14.0899 19.4299 15.6499C19.4299 17.2099 18.1599 18.4799 16.5999 18.4799Z"
                    fill="white"
                  />
                  <path
                    d="M21.1298 11.97C21.5992 11.97 21.9798 11.5895 21.9798 11.12C21.9798 10.6506 21.5992 10.27 21.1298 10.27C20.6603 10.27 20.2798 10.6506 20.2798 11.12C20.2798 11.5895 20.6603 11.97 21.1298 11.97Z"
                    fill="white"
                  />
                </svg>
              </Link>
              <Link
                href="https://www.linkedin.com/company/axiomais"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  className="social-icon"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 33 32"
                  fill="none"
                >
                  <path d="M32.1799 15.65C32.1799 24.29 25.1799 31.3 16.5299 31.3C7.88988 31.3 0.879883 24.3 0.879883 15.65C0.879883 7.01 7.87988 0 16.5299 0C25.1699 0 32.1799 7 32.1799 15.65Z" />
                  <path
                    d="M11 11.4702C12.1156 11.4702 13.02 10.5658 13.02 9.45018C13.02 8.33456 12.1156 7.43018 11 7.43018C9.88437 7.43018 8.97998 8.33456 8.97998 9.45018C8.97998 10.5658 9.88437 11.4702 11 11.4702Z"
                    fill="white"
                  />
                  <path
                    d="M11.0998 12.8101H10.8998C10.0272 12.8101 9.31982 13.5174 9.31982 14.3901V21.3101C9.31982 22.1827 10.0272 22.8901 10.8998 22.8901H11.0998C11.9724 22.8901 12.6798 22.1827 12.6798 21.3101V14.3901C12.6798 13.5174 11.9724 12.8101 11.0998 12.8101Z"
                    fill="white"
                  />
                  <path
                    d="M24.0898 16.5002V22.2102C24.0898 22.5802 23.7898 22.8802 23.4198 22.8802H21.3998C21.0298 22.8802 20.7298 22.5802 20.7298 22.2102V17.5102C20.7298 16.5802 19.9798 15.8302 19.0498 15.8302C18.1198 15.8302 17.3698 16.5802 17.3698 17.5102V22.2102C17.3698 22.5802 17.0698 22.8802 16.6998 22.8802H14.6798C14.3098 22.8802 14.0098 22.5802 14.0098 22.2102V13.4802C14.0098 13.1102 14.3098 12.8102 14.6798 12.8102H16.6998C17.0698 12.8102 17.3698 13.1102 17.3698 13.4802V13.9102C18.0398 13.0402 19.1498 12.4702 20.3898 12.4702C22.2398 12.4702 24.0798 13.8102 24.0798 16.5002H24.0898Z"
                    fill="white"
                  />
                </svg>
              </Link>
              <Link
                href="https://www.tiktok.com/@axiomais"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  className="social-icon"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 33 32"
                  fill="none"
                >
                  <path d="M32.1599 15.65C32.1599 24.29 25.1599 31.3 16.5099 31.3C7.86986 31.3 0.859863 24.3 0.859863 15.65C0.859863 7.01 7.85986 0 16.5099 0C25.1499 0 32.1599 7 32.1599 15.65Z" />
                  <path
                    d="M19.6097 19.6799V11.9299C19.6097 11.9299 20.4797 13.3899 23.6397 13.4799C23.8097 13.4799 23.9497 13.3499 23.9497 13.1799V10.9899C23.9497 10.8299 23.8197 10.6999 23.6597 10.6899C21.2097 10.5499 20.0497 8.66992 19.9297 6.94992C19.9197 6.78992 19.7797 6.66992 19.6197 6.66992H17.1197C16.9497 6.66992 16.8197 6.80992 16.8197 6.96992V19.2899C16.8197 20.6299 15.7997 21.7899 14.4597 21.8599C12.9297 21.9299 11.6897 20.6199 11.8797 19.0699C12.0097 17.9699 12.8897 17.0799 13.9897 16.9299C14.2097 16.8999 14.4197 16.8999 14.6197 16.9299C14.7997 16.9499 14.9597 16.8199 14.9597 16.6299V14.4299C14.9597 14.2699 14.8397 14.1399 14.6897 14.1299C14.3797 14.1099 14.0597 14.1199 13.7297 14.1499C11.3197 14.4199 9.36966 16.3699 9.10966 18.7799C8.75966 21.9599 11.2397 24.6499 14.3497 24.6499C17.2597 24.6499 19.6197 22.2899 19.6197 19.3799"
                    fill="white"
                  />
                </svg>
              </Link>
              <Link
                href="https://www.youtube.com/@Axiomais"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  className="social-icon"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 33 32"
                  fill="none"
                >
                  <path d="M32.2102 15.65C32.2102 24.29 25.2101 31.3 16.5602 31.3C7.92015 31.3 0.910156 24.3 0.910156 15.65C0.910156 7.01 7.91015 0 16.5602 0C25.2001 0 32.2102 7 32.2102 15.65Z" />
                  <path
                    d="M23.3102 9.02002H9.82015C8.49015 9.02002 7.41016 10.1 7.41016 11.43V19.86C7.41016 21.19 8.49015 22.27 9.82015 22.27H23.3102C24.6402 22.27 25.7202 21.19 25.7202 19.86V11.43C25.7202 10.1 24.6402 9.02002 23.3102 9.02002ZM18.7301 16.23L14.9802 18.1C14.5502 18.32 14.0402 18 14.0402 17.52V13.77C14.0402 13.29 14.5502 12.97 14.9802 13.19L18.7301 15.06C19.2101 15.3 19.2101 15.98 18.7301 16.22V16.23Z"
                    fill="white"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        <div className="d-flex flex-column gap-4  justify-content-between container flex-md-row gap-md-2 ">
          {/* ... the rest of your columns ... */}
          <div className=" d-flex flex-column align-items-center">
            <span className="footer-column-header">Home</span>
            <Link href="/aboutus" className="footer-link">
              About us
            </Link>
            <Link href="/whyaxiom" className="footer-link">
              Why Axiom
            </Link>
            <Link href="/contactus" className="footer-link">
              Contact Us
            </Link>
          </div>
          <div className="footer-column-with-divider "></div>

          <div className="sectors-columns-wrapper ">
            <div className="footer-column-with-header">
              <span className="footer-column-header">Sectors</span>
              <Link href="/sectors/logistics" className="footer-link">
                Logistics
              </Link>
              <Link href="/sectors/education" className="footer-link">
                Education
              </Link>
              <Link href="/sectors/engineering" className="footer-link">
                Engineering
              </Link>
              <Link
                href="/sectors/WaterandElectricityPlants"
                className="footer-link"
              >
                Water & Electricity Plants
              </Link>
            </div>
            <div className="footer-column-without-title">
              <span className="footer-column-header"></span>
              <Link href="/sectors/oilGas" className="footer-link">
                Oil & Gas
              </Link>
              <Link href="/sectors/manufacturing" className="footer-link">
                Manufacturing
              </Link>
              <Link href="/sectors/transportation" className="footer-link">
                Transportation
              </Link>

              <Link href="/sectors/defenseSolutions" className="footer-link">
                Defense Solutions
              </Link>
            </div>
          </div>
          <div className="footer-column-with-divider "></div>

          <div className="sectors-columns-wrapper  ">
            <div className="footer-column-with-header">
              <span className="footer-column-header">Products</span>
              <Link href="/products/robotics" className="footer-link">
                Robotics
              </Link>
              <Link href="/products/simulation" className="footer-link">
                Simulation
              </Link>
              <Link href="/products/manufacturing" className="footer-link">
                Manufacturing
              </Link>
              <Link
                href="/products/informationTechnology"
                className="footer-link"
              >
                Information Technology
              </Link>
            </div>
            <div className="footer-column-without-title mt-0 mt-md-5">
              <Link
                href="/products/scienceLabEquipment"
                className="footer-link"
              >
                Science Lab Equipment
              </Link>
              <Link
                href="/products/engineeringLearningSystems"
                className="footer-link"
              >
                Engineering Learning Systems
              </Link>
              <Link
                href="/products/vocationalTrainingSolutions"
                className="footer-link"
              >
                Vocational Training Solutions
              </Link>
            </div>
          </div>
        </div>
        <p className="copyright-text">
          copyrights. 2024 - 2025. all rights reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
