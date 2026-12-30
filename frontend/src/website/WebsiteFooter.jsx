import { Link } from "react-router-dom";

export function LetsConnect() {
  return (
    <div className="lets-connect-section" id="triggerSection">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
              Fuelling Your Business Breakthrough
            </h2>
            <p data-aos="fade-up" data-aos-delay="100" data-aos-duration="900" data-aos-easing="ease-out-cubic">
              We offer full-services to unlock exceptional growth for your
              business. From creating brand and product videos, designing your
              coffee table book, building your leadership profile, showcasing
              your client work and expertise to coaching and mentoring, we have
              it covered for you!
            </p>
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSf92JuAqoBrhV-KG4soqTE-xuq0fxQq78jLoGo4LeZYRBIksA/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="button"
              data-aos="fade-up"
              data-aos-delay="200"
              data-aos-duration="800"
              data-aos-easing="ease-out-cubic"
            >
              Let's CHAT
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function WebsiteFooter() {
  return (
    <footer>
      <div className="footer">
        <div className="container">
          <div className="footer-txt">
            <span data-aos="fade-right" data-aos-duration="1500" data-aos-easing="ease-out-cubic">
              We transform complex customer challenges to simple solutions that
              hastens your success.
            </span>
            <div id="container" data-aos="zoom-in" data-aos-duration="1000" data-aos-easing="ease-out-cubic">
              <a
                href="https://forms.gle/3V62Xq6tVKMgEUL47"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get in Touch"
              >
                <div id="circle">
                  <svg
                    version="1.1"
                    xmlns="http://www.w3.org/2000/svg"
                    xmlnsXlink="http://www.w3.org/1999/xlink"
                    x="0px"
                    y="0px"
                    width="300px"
                    height="300px"
                    viewBox="0 0 300 300"
                    enableBackground="new 0 0 300 300"
                    xmlSpace="preserve"
                  >
                    <defs>
                      <path
                        id="circlePath"
                        d="M 150, 150 m -60, 0 a 60,60 0 0,1 120,0 a 60,60 0 0,1 -120,0 "
                      ></path>
                    </defs>
                    <circle cx="150" cy="100" r="75" fill="none"></circle>
                    <g>
                      <use xlinkHref="#circlePath" fill="none"></use>
                      <text fill="#000">
                        <textPath xlinkHref="#circlePath">
                          GET IN TOUCH • GET IN TOUCH •
                        </textPath>
                      </text>
                    </g>
                  </svg>
                </div>
                <div className="arrow">
                  <i className="fas fa-arrow-right"></i>
                </div>
              </a>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-4 col-md-6 col-sm-6 col-12">
              <div className="address">
                <p>
                  <strong>LUMOS</strong>
                </p>
                <p>A Division of Animika Studios</p>
                <p>#353, 7th Main, HAL 2nd Stage, Indiranagar,</p>
                <p>Bengaluru-560008, Karnataka, India.</p>
                <p>Mobile: +91 9980806803</p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-6 col-12">
              <div className="links">
                <Link to="/about-lumos">About</Link>
                <Link to="/industries">Industries</Link>
                <Link to="/thought-leadership">Thought Leadership</Link>
                <Link to="/social-impact-marketing">Social Impact Marketing</Link>
                <Link to="/advisory-and-consulting">Advisory and Consulting</Link>
              </div>
            </div>
            <div className="col-lg-2 col-md-6 col-sm-6 col-12">
              <div className="links">
                <Link to="/brandingservices">Branding</Link>
                <Link to="/marketingservices">Marketing</Link>
                <Link to="/technologyservices">Technology</Link>
                <Link to="/contentservices">Content</Link>
                <Link to="/content-seostrategy">SEO Strategy</Link>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-6 col-12">
              <div className="links">
                <Link to="/sitemap">Sitemap</Link>
                <Link to="/terms-and-conditions">Terms & Conditions</Link>
                <Link to="/privacy-policy">Privacy Policy</Link>
                <Link to="/cancellation-and-refund-policy">
                  Cancellation & Refund Policy
                </Link>
                <Link to="/contact">Contact Us</Link>
              </div>
            </div>
          </div>
        </div>
        <div className="copy">
          <div className="container">
            <div className="copy-inner">
              <p>
                © Lumos 2003-2026. A Division Of Animika Studios Pvt. Ltd. All
                Rights Reserved.
              </p>
              <p className="social-icons" aria-label="Follow Lumos India on social media">
                <a
                  href="https://www.linkedin.com/company/animika-studios"
                  aria-label="Follow us on LinkedIn"
                  title="Follow us on LinkedIn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-linkedin"></i>
                  <span className="visually-hidden">LinkedIn</span>
                </a>
                <a
                  href="https://www.instagram.com/lumosanimikastudios/?next=%2F"
                  aria-label="Follow us on Instagram"
                  title="Follow us on Instagram"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-instagram"></i>
                  <span className="visually-hidden">Instagram</span>
                </a>
                <a
                  href="https://www.facebook.com/share/1DbsSV1mrX/?mibextid=LQQJ4d"
                  aria-label="Follow us on Facebook"
                  title="Follow us on Facebook"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-facebook"></i>
                  <span className="visually-hidden">Facebook</span>
                </a>
                <a
                  href="https://www.youtube.com/@lumosindia7010"
                  aria-label="Subscribe to our YouTube channel"
                  title="Subscribe to our YouTube channel"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-youtube"></i>
                  <span className="visually-hidden">YouTube</span>
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
