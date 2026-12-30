import WebsiteLayout from "../WebsiteLayout.jsx";
import { useEffect } from "react";
import { initContactPage } from "../contact.js";

export default function ContactPage() {
  useEffect(() => {
    const ensureScript = (id, src) =>
      new Promise((resolve) => {
        if (document.getElementById(id)) {
          resolve();
          return;
        }
        const script = document.createElement("script");
        script.id = id;
        script.src = src;
        script.async = true;
        script.onload = () => resolve();
        script.onerror = () => resolve();
        document.body.appendChild(script);
      });

    Promise.all([
      ensureScript("lumos-recaptcha-js", "https://www.google.com/recaptcha/api.js"),
      ensureScript(
        "lumos-turnstile-js",
        "https://challenges.cloudflare.com/turnstile/v0/api.js"
      ),
    ]).then(() => {
      initContactPage();
    });
  }, []);

  return (
    <WebsiteLayout
      title="Contact Us | Branding, Marketing & Digital Solutions | Lumos"
      description="Lumos | Contact Us. Discover how Lumos, a division of Animika Studios, helps brands unlock growth through full-funnel marketing, creative design, and business strategy."
      bodyClass=""
      htmlClass=""
    >
      <div className="container">
      <div className="row">
        <div className="col-lg-12">
          <nav aria-label="breadcrumb" data-aos="fade-down" data-aos-duration="700" data-aos-easing="ease-out-cubic">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <a href="/">Home</a>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                Contact Us
              </li>
            </ol>
          </nav>
        </div>
      </div>
    </div>
    
    <div className="lumos-contact-page" id="inner-padding">
      <div className="container">
        <div className="heading">
          <div className="row align-items-end">
            <div className="col-lg-7 col-md-4 text-start">
              <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
                Contact Us
              </h1>
            </div>
            <div className="col-lg-5 col-md-8 text-start text-md-end mt-1 mt-md-0">
              <p data-aos="fade-up" data-aos-delay="100" data-aos-duration="900" data-aos-easing="ease-out-cubic">
                Let's work together on making something beautiful for you. Let's
                work together on making something.
              </p>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-6 col-12 contact-column-left">
            {/*  Contact Details Card  */}
            <div className="contact-info-card" data-aos="fade-right" data-aos-duration="900" data-aos-easing="ease-out-cubic">
              <ul className="contact-info-list">
                <li className="contact-info-item">
                  <div className="contact-info-icon">
                    <i className="fas fa-building"></i>
                  </div>
                  <div className="contact-info-content">
                    <h4>Company</h4>
                    <p>LUMOS<br />A Division of Animika Studios Pvt. Ltd.</p>
                  </div>
                </li>
                <li className="contact-info-item">
                  <div className="contact-info-icon">
                    <i className="fas fa-map-marker-alt"></i>
                  </div>
                  <div className="contact-info-content">
                    <h4>Office Address</h4>
                    <p>
                      353, 7th Main Rd, HAL 2nd Stage, Indiranagar,<br />Bengaluru
                      - 560008, Karnataka, India.
                    </p>
                  </div>
                </li>
                <li className="contact-info-item">
                  <div className="contact-info-icon">
                    <i className="fas fa-phone"></i>
                  </div>
                  <div className="contact-info-content">
                    <h4>Contact Info</h4>
                    <p>+91-9980806803</p>
                  </div>
                </li>
                <li className="contact-info-item">
                  <div className="contact-info-icon">
                    <i className="fas fa-clock"></i>
                  </div>
                  <div className="contact-info-content">
                    <h4>Business Hours</h4>
                    <p>
                      Monday - Friday: 09:30 AM - 06:30 PM<br />Saturday: 09:30
                      AM - 01:30 PM
                    </p>
                  </div>
                </li>
              </ul>
              <div className="contact-meeting-btn-wrap">
                <a href="/book" className="btn-book-meeting">
                  <i className="fas fa-calendar-check me-2"></i>Book a Meeting
                </a>
              </div>
            </div>
            {/*  Map Card  */}
            <div className="contact-map-card" data-aos="fade-right" data-aos-delay="150" data-aos-duration="900" data-aos-easing="ease-out-cubic">
              <div className="contact-custom-map">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.9739433433627!2d77.63914847610173!3d12.973556787341902!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae13f009e44f47%3A0xe54d924f4fc3487c!2s353%2C%207th%20Main%20Rd%2C%20HAL%202nd%20Stage%2C%20Appareddipalya%2C%20Indiranagar%2C%20Bengaluru%2C%20Karnataka%20560038!5e0!3m2!1sen!2sin!4v1716962295627!5m2!1sen!2sin" width="100%" height="100%" style={{ border: '0', display: 'block' }} allowFullScreen={true} loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Lumos India Location Map"></iframe>
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-12 contact-column-right">
            <div className="cf-turnstile" style={{ display: 'none' }} data-sitekey="0x4AAAAAABibuUEfNwbOrIH-"></div>
            <div className="contact-form-card" data-aos="fade-left" data-aos-duration="900" data-aos-easing="ease-out-cubic">
              <h3>Enquire Now</h3>
              <div className="contact-form-intro">
                We appreciate your interest to avail our services. Please
                provide the information about your business needs to help us
                serve you better. You should receive a response within 24 hours.
              </div>
              <form id="contactForm" data-aos="fade-up" data-aos-delay="200" data-aos-duration="900" data-aos-easing="ease-out-cubic">
                <div className="input-group-custom">
                  <label htmlFor="name" className="visually-hidden">Name</label>
                  <input type="text" id="name" name="name" placeholder="Name*" required={true} />
                  <i className="fas fa-user"></i>
                </div>

                <div className="input-group-custom">
                  <label htmlFor="email" className="visually-hidden">Email</label>
                  <input type="email" id="email" name="email" placeholder="Email*" required={true} />
                  <i className="fas fa-envelope"></i>
                </div>

                <div className="input-group-custom">
                  <label htmlFor="phone" className="visually-hidden">Phone Number</label>
                  <input type="tel" id="phone" name="phone" placeholder="Phone Number*" pattern="[0-9]{10}" required={true} />
                  <i className="fas fa-phone"></i>
                </div>

                <div className="input-group-custom select-wrapper custom-select-container">
                  <label htmlFor="contact-method" className="visually-hidden">Select Services</label>
                  <input type="hidden" id="contact-method" name="contact-method" value="" required={true} />
                  <div className="custom-select-trigger">
                    <span>Select Services*</span>
                  </div>
                  <i className="fas fa-briefcase"></i>
                  <ul className="custom-options-list">
                    <li data-value="brand-creation">Brand Creation</li>
                    <li data-value="branding-enhancement">
                      Branding Enhancement
                    </li>
                    <li data-value="website-dev">
                      Website Design and Development
                    </li>
                    <li data-value="content-creation">Content Creation</li>
                    <li data-value="digital-marketing">Digital Marketing</li>
                    <li data-value="package-designing">Package Designing</li>
                    <li data-value="publication-designing">
                      Publication Designing
                    </li>
                    <li data-value="printing-services">Printing Services</li>
                    <li data-value="ecommerce-website">E-Commerce Website</li>
                    <li data-value="mobile-app">Mobile App</li>
                  </ul>
                </div>

                <div className="input-group-custom">
                  <label htmlFor="message" className="visually-hidden">Message</label>
                  <textarea id="message" name="message" placeholder="Your Message..."></textarea>
                  <i className="fas fa-comment-dots"></i>
                </div>

                {/*  Google reCAPTCHA  */}
                <div className="g-recaptcha" data-sitekey="6Lcdq28rAAAAAL_Em1gv5c8d3ULfBzhXXduvI1KL" data-callback="onReCAPTCHACompleted"></div>
                {/*  Cloudflare Turnstile  */}
                <div className="cf-turnstile" data-sitekey="0x4AAAAAABibuUEfNwbOrIH-" data-callback="onTurnstileSuccess" style={{ display: 'none' }} data-execute="true" data-widget="myForm"></div>
                <div className="submit-btn-wrapper">
                  <button type="submit" id="submit-button" disabled={true}>
                    Send Message
                  </button>
                </div>
              </form>
              <div id="form-message" style={{ display: 'none' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </WebsiteLayout>
  );
}
