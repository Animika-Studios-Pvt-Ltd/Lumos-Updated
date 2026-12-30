import WebsiteLayout from "../WebsiteLayout.jsx";

export default function HomePage() {
  return (
    <WebsiteLayout
      title="Lumos - A Division of Animika Studios"
      description="Lumos is a creative branding and digital marketing agency in Banaglore offering brand identity, logo design, websites, SEO, social media marketing and advertising."
      bodyClass=""
      htmlClass="home"
    >
      {/*  HERO/BANNER SECTION */}
  <div className="container-fluid p-0">
    <section className="slider">
      <div className="content_container">
        <ul className="slide_navigation">
          <li>
            <a href="/#slide_1" className="active">01</a>
          </li>
          <li>
            <a href="/#slide_2">02</a>
          </li>
          <li>
            <a href="/#slide_3">03</a>
          </li>
        </ul>
      </div>
      <div className="slides scroll-container">
        <div className="slide slide-2" id="slide_1">
          <div className="inner_content">
            <div className="row">
              <div className="col-lg-7 col-md-7 col-sm-7 col-12">
                <h1>Building Brands Accelerating Outcomes ​</h1>
                <div className="banner-button">
                  <a href="/about-lumos" className="button">Discover</a>
                </div>
              </div>
              <div className="col-lg-5 col-md-5 col-sm-5 col-12">
                <img src="/static/lumos-in/banner-2.webp" className="img-fluid" alt="Banner 2 for Index brand identity and marketing assets by Lumos India" fetchpriority="high" decoding="async" />
              </div>
            </div>
          </div>
        </div>
        <div className="slide slide-2" id="slide_2">
          <div className="inner_content">
            <div className="row">
              <div className="col-lg-7 col-md-7 col-sm-7 col-12">
                <h1>Value Driven Impact Across Industries</h1>
                <div className="banner-button">
                  <a href="/industries" className="button">Explore</a>
                </div>
              </div>
              <div className="col-lg-5 col-md-5 col-sm-5 col-12">
                <img src="/static/lumos-in/banner-1.webp" className="img-fluid" alt="Banner 1 for Index brand identity and marketing assets by Lumos India" loading="lazy" decoding="async" />
              </div>
            </div>
          </div>
        </div>
        <div className="slide slide-3" id="slide_3">
          <div className="inner_content">
            <div className="row">
              <div className="col-lg-7 col-md-7 col-sm-7 col-12">
                <h1>Purpose Meets Performance</h1>
                <div className="banner-button">
                  <a href="/advisory-and-consulting" className="button">View</a>
                </div>
              </div>
              <div className="col-lg-5 col-md-5 col-sm-5 col-12">
                <img src="/static/lumos-in/banner-3.webp" className="img-fluid" alt="Banner 3 for Index brand identity and marketing assets by Lumos India" loading="lazy" decoding="async" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>

  {/*  ABOUT SECTION */}
  <div className="about-section">
    <div className="container">
      <div className="row">
        <p data-aos="zoom-in" data-aos-duration="1000" data-aos-easing="ease-out-cubic">
          We enable our clients flourish and create value for their customers.
          Our customer-first approach has empowered solutions for 150+
          clients, across over 25+ industries, globally.
        </p>
        <div data-aos="zoom-in-up" data-aos-delay="200" data-aos-duration="1000" data-aos-easing="ease-out-cubic">
          <a href="/about-lumos" className="button">About Lumos</a>
        </div>
      </div>
    </div>
  </div>

  {/*  LUMOS AND PALOWISE PARTNERSHIP SECTION */}
  <div className="lumos-and-palowise-section">
    <div className="container">
      <h2 data-aos="fade-right" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Palowise and Lumos Partner to Advance Brand Intelligence in India
      </h2>
      <div className="lumos-and-palowise-logos" data-aos="zoom-in-left" data-aos-delay="100" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        <img src="/static/lumos-in/lumos-and-palowise-logo.webp" alt="Lumos India company logo - branding and business strategy" />
      </div>
      <p data-aos="slide-up" data-aos-delay="200" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Bringing together global social media intelligence and local digital
        expertise, Palowise and Lumos collaborate to deliver advanced
        analytics, audience insights, and data-driven strategies for brands
        across India.
      </p>
      <div className="lumos-and-palowise-buttons" data-aos="zoom-in-up" data-aos-delay="300" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        <a href="/business-brand-strategy" className="lumos-and-palowise-button">Know More</a>
        <a href="/contact" className="lumos-and-palowise-button">Book a Demo</a>
      </div>
    </div>
  </div>

  {/*  ISOBEL AWARD SECTION */}
  <div className="isobel-award-section">
    <div className="container">
      <div className="isobel-award-inner" data-aos="flip-up" data-aos-easing="linear" data-aos-duration="1000">
        <div className="row align-items-center text-center text-lg-start">
          {/*  Isobel Logo  */}
          <div className="col-lg-3 col-md-6 col-sm-6 col-12 mb-3 mb-lg-0">
            <img src="/static/lumos-in/isobel-logo-home.webp" alt="Lumos India company logo - branding and business strategy" className="isobel-award-logo" />
          </div>

          {/*  Icon  */}
          <div className="col-lg-1 col-md-6 col-sm-6 col-12 mb-3 mb-lg-0">
            <img src="/static/lumos-in/recognition.webp" alt="Recognition for Index brand identity and marketing assets by Lumos India" className="isobel-award-icon" />
          </div>

          {/*  Text  */}
          <div className="col-lg-5 col-md-12 col-sm-12 col-12 mb-3 mb-lg-0">
            <p className="isobel-award-text">
              DesignRush’s expert team of designers recognized ISOBEL Logo
              designed by LUMOS, among The Best Coffee Logo Designs.
              <br />
              <a href="https://www.designrush.com/best-designs/logo/acr-tech-logo-design">
                Explore
              </a>
            </p>
          </div>

          {/*  DesignRush Logo  */}
          <div className="col-lg-3 col-md-12 col-sm-12 col-12 text-center">
            <img src="/static/lumos-in/designrush.webp" alt="Designrush for Index brand identity and marketing assets by Lumos India" className="isobel-award-designrush" />
          </div>
        </div>
      </div>
    </div>
  </div>

  {/*  LUMOS ANIL KUMAR SECTION */}
  <div className="lumos-anil-kumar-section">
    <div className="container">
      <div className="row align-items-center">
        <div className="col-lg-5 col-md-12 col-sm-12 col-12" data-aos="flip-left" data-aos-duration="1000" data-aos-easing="ease-out-cubic">
          <img src="/static/lumos-in/lumos-anil-kumar.webp" alt="Lumos Anil Kumar for Index brand identity and marketing assets by Lumos India" />
        </div>
        <div className="col-lg-7 col-md-12 col-sm-12 col-12" data-aos="zoom-in-left" data-aos-duration="1000" data-aos-easing="ease-out-cubic">
          <h2>GLOBAL JOURNEY. ROOTED WISDOM.</h2>
          <h3>
            Echoes of the Spirit - Writings, Philosophy and Guidance by Anil
            Kumar
          </h3>
          <p>
            Anil Kumar brings together global experiences and timeless inner
            wisdom to explore conscious living, virtue, and the deeper
            dimensions of human purpose. His works invite readers into
            reflection, clarity, and meaningful transformation.
          </p>
          <div className="lumos-anil-kumar-buttons">
            <a href="https://langshott.in/publications" target="_blank" className="lumos-anil-kumar-button">EXPLORE THE
              BOOKS</a>
            <a href="https://langshott.in/" target="_blank" className="lumos-anil-kumar-button">BEGIN THE JOURNEY</a>
          </div>
        </div>
      </div>
    </div>
  </div>

  {/*  INDUSTRIES HOMEPAGE SECTION */}
  <div className="industries-section">
    <div className="container">
      <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Industries
      </h2>
      <p data-aos="fade-up" data-aos-delay="100" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Empowering Industries with Value, Innovation and Purpose​
      </p>
      <div className="row">
        {/*  Manufacturing  */}
        <div className="col-lg-4 col-md-6 col-sm-6 col-12" data-aos="fade-up" data-aos-duration="900">
          <a href="/manufacturing-industry" className="industries-section-card">
            <img src="/static/lumos-in/manufacturing.webp" className="img-fluid" alt="Manufacturing for Index brand identity and marketing assets by Lumos India" />
            <span className="industries-section-arrow-bg">
              <img src="/static/lumos-in/bg.webp" className="img-fluid" alt="Index section background banner - Lumos India" />
              <i className="fas fa-arrow-right"></i>
              <h3>Manufacturing</h3>
            </span>
          </a>
        </div>
        {/*  Real Estate  */}
        <div className="col-lg-4 col-md-6 col-sm-6 col-12" data-aos="fade-up" data-aos-delay="100" data-aos-duration="900">
          <a href="/realestate-property-development" className="industries-section-card">
            <img src="/static/lumos-in/real-estate.webp" className="img-fluid" alt="Real Estate for Index brand identity and marketing assets by Lumos India" />
            <span className="industries-section-arrow-bg">
              <img src="/static/lumos-in/bg.webp" className="img-fluid" alt="Index section background banner - Lumos India" />
              <i className="fas fa-arrow-right"></i>
              <h3>Real Estate</h3>
            </span>
          </a>
        </div>
        {/*  Healthcare  */}
        <div className="col-lg-4 col-md-6 col-sm-6 col-12" data-aos="fade-up" data-aos-delay="200" data-aos-duration="900">
          <a href="/healthcare-industry" className="industries-section-card">
            <img src="/static/lumos-in/healthcare.webp" className="img-fluid" alt="Healthcare for Index brand identity and marketing assets by Lumos India" />
            <span className="industries-section-arrow-bg">
              <img src="/static/lumos-in/bg.webp" className="img-fluid" alt="Index section background banner - Lumos India" />
              <i className="fas fa-arrow-right"></i>
              <h3>Healthcare</h3>
            </span>
          </a>
        </div>
        {/*  FMCG  */}
        <div className="col-lg-4 col-md-6 col-sm-6 col-12" data-aos="fade-up" data-aos-delay="300" data-aos-duration="900">
          <a href="/fmcg-industry" className="industries-section-card">
            <img src="/static/lumos-in/fmcg.webp" className="img-fluid" alt="FMCG for Index brand identity and marketing assets by Lumos India" />
            <span className="industries-section-arrow-bg">
              <img src="/static/lumos-in/bg.webp" className="img-fluid" alt="Index section background banner - Lumos India" />
              <i className="fas fa-arrow-right"></i>
              <h3>FMCG</h3>
            </span>
          </a>
        </div>
        {/*  R & D  */}
        <div className="col-lg-4 col-md-6 col-sm-6 col-12" data-aos="fade-up" data-aos-delay="400" data-aos-duration="900">
          <a href="/research-and-development-industry" className="industries-section-card">
            <img src="/static/lumos-in/rd-labs.webp" className="img-fluid" alt="R & D for Index brand identity and marketing assets by Lumos India" />
            <span className="industries-section-arrow-bg">
              <img src="/static/lumos-in/bg.webp" className="img-fluid" alt="Index section background banner - Lumos India" />
              <i className="fas fa-arrow-right"></i>
              <h3>R & D</h3>
            </span>
          </a>
        </div>
        {/*  Hospitality  */}
        <div className="col-lg-4 col-md-6 col-sm-6 col-12" data-aos="fade-up" data-aos-delay="500" data-aos-duration="900">
          <a href="/hospitality-industry" className="industries-section-card">
            <img src="/static/lumos-in/hospitality.webp" className="img-fluid" alt="Hospitality for Index brand identity and marketing assets by Lumos India" />
            <span className="industries-section-arrow-bg">
              <img src="/static/lumos-in/bg.webp" className="img-fluid" alt="Index section background banner - Lumos India" />
              <i className="fas fa-arrow-right"></i>
              <h3>Hospitality</h3>
            </span>
          </a>
        </div>
      </div>
      <div className="industries-section-more" data-aos="fade-up" data-aos-delay="600" data-aos-duration="800">
        <a href="/industries" className="button">View all industries</a>
      </div>
    </div>
  </div>

  {/*  WHAT WE DO SECTION */}
  <div className="what-we-do-section">
    <div className="container">
      <h2 data-aos="zoom-in" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        What We Do
      </h2>
      <p data-aos="fade-down" data-aos-delay="100" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Transforming Businesses with Strategy, Innovation and Impact.
      </p>
      <a href="/contact" className="button" data-aos="zoom-in-up" data-aos-delay="200" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Connect Now
      </a>
      <div className="row">
        <div className="col-lg-6 col-md-12 col-sm-12 col-12" data-aos="fade-up" data-aos-duration="1000" data-aos-easing="ease-out-cubic">
          <div className="what-we-do-business-img">
            <img src="/static/lumos-in/business.webp" className="img-fluid" alt="Business for Index brand identity and marketing assets by Lumos India" />
          </div>
          <div className="what-we-do-business-txt">
            <h3>Business</h3>
            <p>
              We provide the entire go-to-market ecosystem, whether you are
              starting a new brand or strengthening an existing one.
            </p>
            <a href="/advisory-and-consulting">
              Discover our transformative business solutions and experience.​
            </a>
          </div>
        </div>
        <div className="col-lg-6 col-md-12 col-sm-12 col-12" data-aos="fade-up" data-aos-duration="1000" data-aos-easing="ease-out-cubic">
          <div className="what-we-do-branding-img">
            <img src="/static/lumos-in/branding.webp" className="img-fluid" alt="Branding for Index brand identity and marketing assets by Lumos India" />
          </div>
          <div className="what-we-do-branding-txt">
            <h3>Branding</h3>
            <p>
              From building a compelling brand strategy, to a unique brand
              identity, weaving a brand story around the vision and purpose,
              we craft timeless experiences for our customers.
            </p>
            <a href="/brandingservices">
              Experience our bespoke Branding Game for diverse industries.​
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>

  {/*  SERVICES SECTION */}
  <div className="services-section">
    <div className="row">
      <div className="col-lg-8 col-12">
        <div className="content">
          <img src="/static/lumos-in/content-matters.webp" className="img-fluid content-1" alt="Content Matters for Index brand identity and marketing assets by Lumos India" data-aos="zoom-in" data-aos-duration="2000" data-aos-easing="ease-out-cubic" />
          <img src="/static/lumos-in/responsive-content-matters.webp" className="img-fluid content-2" alt="Responsive Content Matters for Index brand identity and marketing assets by Lumos India" data-aos="zoom-in" data-aos-duration="2000" data-aos-easing="ease-out-cubic" />
          <div className="content-txt" data-aos="fade-left" data-aos-duration="2000" data-aos-easing="ease-out-cubic">
            <h3>Content Matters</h3>
            <p>
              We create all types of content for customers that is authentic,
              actionable and engaging. From brand-led content, to marketing
              collaterals, and thought leadership, we have got it going for
              everything that is insightful and aligned to your vision.
            </p>
            <p>
              View our complete list of{" "}
              <a href="/contentservices">content services​</a>
            </p>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-6 col-md-6 col-sm-6 col-12" data-aos="flip-left" data-aos-duration="2000" data-aos-easing="ease-out-cubic">
            <div className="market">
              <img src="/static/lumos-in/marketing-league.webp" className="img-fluid" alt="Marketing League for Index brand identity and marketing assets by Lumos India" />
              <div className="market-txt">
                <h3>Marketing League</h3>
                <p>
                  We accelerate growth in your business landscape with our
                  robust marketing communication and design. Our service
                  excellence and style has enabled us gain and retain
                  customers for over two decades.
                </p>
                <p>
                  Explore our complete range of{" "}
                  <a href="/marketingservices">marketing collaterals</a>
                </p>
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-md-6 col-sm-6 col-12" data-aos="flip-right" data-aos-duration="2000" data-aos-easing="ease-out-cubic">
            <div className="market">
              <img src="/static/lumos-in/authoring-publishing-editing.webp" className="img-fluid" alt="Authoring Publishing Editing for Index brand identity and marketing assets by Lumos India" />
              <div className="market-txt">
                <h3>Authoring, Publishing, Editing</h3>
                <p>
                  We offer editing, design & formatting, illustrations,
                  manuscript support and publishing services.
                </p>
                <p>
                  <a href="/publication-design">Watch our presence</a>{" "}
                  in the literary world​
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="col-lg-4 col-12" data-aos="slide-left" data-aos-duration="2000" data-aos-easing="ease-out-cubic">
        <div className="tech-card">
          <div className="tech-sol">
            <img src="/static/lumos-in/future-proof-technology-solutions.webp" className="img-fluid tech-1" alt="Future Proof Technology Solutions for Index brand identity and marketing assets by Lumos India" />
            <img src="/static/lumos-in/z1-future-proof-technology-solutions.webp" className="img-fluid tech-2" alt="Z1 Future Proof Technology Solutions for Index brand identity and marketing assets by Lumos India" />
          </div>
          <div className="tech-txt">
            <h3>Future-proof Technology Solutions</h3>
            <p>
              We build bespoke dynamic websites, mobile applications,
              integrated e-commerce solutions, and user-centric tech stack for
              our customers. Our approach and solutions are flexible,
              scalable, secure and advanced.
            </p>
            <p>
              Explore our complete range of{" "}
              <a href="/technologyservices">Technology Solutions</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>

  {/*  SOCIAL IMPACT MARKETING SECTION */}
  <div className="social-impact-marketing-section">
    <div className="container">
      <div className="row align-items-center">
        <div className="col-lg-5 col-md-5 col-sm-12 col-12" data-aos="fade-right" data-aos-duration="1000" data-aos-easing="ease-out-cubic">
          <img src="/static/lumos-in/social-impact-marketing.webp" className="img-fluid" alt="Social Impact Marketing for Index brand identity and marketing assets by Lumos India" />
        </div>

        <div className="col-lg-7 col-md-7 col-sm-12 col-12" data-aos="fade-left" data-aos-duration="1000" data-aos-easing="ease-out-cubic">
          <div className="social-impact-marketing-content">
            <h2>Social Impact Marketing</h2>
            <p>
              From creating purpose-driven messaging, developing social
              commerce models, designing awareness campaigns and fund raising,
              we have been the preferred partner for corporates and
              organisations.
            </p>

            <a href="/social-impact-marketing" className="button">
              View our work
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>

  {/*  CLIENTS SECTION */}
  <div className="clients-section">
    <div className="container">
      <h2 data-aos="flip-down" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Clients
      </h2>

      <div className="clients-logos-container" data-aos="zoom-in" data-aos-delay="100" data-aos-duration="2000" data-aos-easing="ease-out-cubic">
        <div className="clients-logos clients-logos-ltr">
          <div className="clients-logos-track">
            <a href="/website-purvankara"><img src="/static/lumos-in/home-puravankara.webp" alt="Puravankara logo design - Lumos India" /></a>
            <a href="/logo-creation-for-bhutra"><img src="/static/lumos-in/home-bhutra.webp" alt="Bhutra logo design - Lumos India" /></a>
            <a href="/social-media-marketing-shriram-properties"><img src="/static/lumos-in/home-shriram-properties.webp" alt="Shriram Properties logo design - Lumos India" /></a>
            <a href="/prominent"><img src="/static/lumos-in/home-prominent.webp" alt="Prominent logo design - Lumos India" /></a>
            <a href="/branding-and-website-for-bec"><img src="/static/lumos-in/home-bec.webp" alt="BEC logo design - Lumos India" /></a>
            <a href="/advertising-madhusilks"><img src="/static/lumos-in/home-madhusilks.webp" alt="Madhusilks logo design - Lumos India" /></a>
            <a href="/branding-lakshmi-ivf"><img src="/static/lumos-in/home-shree-lakshmi-ivf.webp" alt="Lakshmi IVF logo design - Lumos India" /></a>
            <a href="/branding-marketing-cir-q"><img src="/static/lumos-in/home-cir-q-tech.webp" alt="Cir-Q-Tech logo design - Lumos India" /></a>
            {/*  Duplicate for infinite scrolling seamless loop  */}
            <a href="/website-purvankara"><img src="/static/lumos-in/home-puravankara.webp" alt="Puravankara logo design - Lumos India" /></a>
            <a href="/logo-creation-for-bhutra"><img src="/static/lumos-in/home-bhutra.webp" alt="Bhutra logo design - Lumos India" /></a>
            <a href="/social-media-marketing-shriram-properties"><img src="/static/lumos-in/home-shriram-properties.webp" alt="Shriram Properties logo design - Lumos India" /></a>
            <a href="/prominent"><img src="/static/lumos-in/home-prominent.webp" alt="Prominent logo design - Lumos India" /></a>
            <a href="/branding-and-website-for-bec"><img src="/static/lumos-in/home-bec.webp" alt="BEC logo design - Lumos India" /></a>
            <a href="/advertising-madhusilks"><img src="/static/lumos-in/home-madhusilks.webp" alt="Madhusilks logo design - Lumos India" /></a>
            <a href="/branding-lakshmi-ivf"><img src="/static/lumos-in/home-shree-lakshmi-ivf.webp" alt="Lakshmi IVF logo design - Lumos India" /></a>
            <a href="/branding-marketing-cir-q"><img src="/static/lumos-in/home-cir-q-tech.webp" alt="Cir-Q-Tech logo design - Lumos India" /></a>
          </div>
        </div>

        {/*  Row 2: Right to Left  */}
        <div className="clients-logos clients-logos-rtl">
          <div className="clients-logos-track">
            <a href="/ecommerce-kerala-ayurveda"><img src="/static/lumos-in/home-kerala-ayurveda.webp" alt="Kerala Ayurveda logo design - Lumos India" /></a>
            <a href="/kaalinga-foundation"><img src="/static/lumos-in/home-kalinga-foundation.webp" alt="Kalinga Foundation logo design - Lumos India" /></a>
            <a href="/design-development-of-sripuram"><img src="/static/lumos-in/home-sripuram.webp" alt="Sripuram logo design - Lumos India" /></a>
            <a href="/socialmedia-campaign-ab-carter"><img src="/static/lumos-in/home-ab-carter.webp" alt="AB Carter logo design - Lumos India" /></a>
            <a href="/minebea"><img src="/static/lumos-in/home-minebea.webp" alt="Minebea logo design - Lumos India" /></a>
            <a href="/branding-website-brochure-designs-for-ysa"><img src="/static/lumos-in/home-ysa.webp" alt="YSA logo design - Lumos India" /></a>
            <a href="/digital-marketing-srimayyia"><img src="/static/lumos-in/home-sri-mayyia.webp" alt="Sri Mayyia logo design - Lumos India" /></a>
            <a href="/lterre"><img src="/static/lumos-in/home-leterre.webp" alt="L'Terre logo design - Lumos India" /></a>
            {/*  Duplicate for infinite scrolling seamless loop  */}
            <a href="/ecommerce-kerala-ayurveda"><img src="/static/lumos-in/home-kerala-ayurveda.webp" alt="Kerala Ayurveda logo design - Lumos India" /></a>
            <a href="/kaalinga-foundation"><img src="/static/lumos-in/home-kalinga-foundation.webp" alt="Kalinga Foundation logo design - Lumos India" /></a>
            <a href="/design-development-of-sripuram"><img src="/static/lumos-in/home-sripuram.webp" alt="Sripuram logo design - Lumos India" /></a>
            <a href="/socialmedia-campaign-ab-carter"><img src="/static/lumos-in/home-ab-carter.webp" alt="AB Carter logo design - Lumos India" /></a>
            <a href="/minebea"><img src="/static/lumos-in/home-minebea.webp" alt="Minebea logo design - Lumos India" /></a>
            <a href="/branding-website-brochure-designs-for-ysa"><img src="/static/lumos-in/home-ysa.webp" alt="YSA logo design - Lumos India" /></a>
            <a href="/digital-marketing-srimayyia"><img src="/static/lumos-in/home-sri-mayyia.webp" alt="Sri Mayyia logo design - Lumos India" /></a>
            <a href="/lterre"><img src="/static/lumos-in/home-leterre.webp" alt="L'Terre logo design - Lumos India" /></a>
          </div>
        </div>

        {/*  Row 3: Left to Right  */}
        <div className="clients-logos clients-logos-ltr">
          <div className="clients-logos-track">
            <a href="/website-divyashree"><img src="/static/lumos-in/home-divyasree.webp" alt="Divyasree logo design - Lumos India" /></a>
            <a href="/website-iria"><img src="/static/lumos-in/home-iria.webp" alt="Iria logo design - Lumos India" /></a>
            <a href="/website-isobel"><img src="/static/lumos-in/home-isobel.webp" alt="Isobel logo design - Lumos India" /></a>
            <a href="/website-samruddhi"><img src="/static/lumos-in/home-samruddhi.webp" alt="Samruddhi logo design - Lumos India" /></a>
            <a href="/lamarvella"><img src="/static/lumos-in/home-la-marvella.webp" alt="La Marvella logo design - Lumos India" /></a>
            <a href="/marketing-dimo"><img src="/static/lumos-in/home-dimo-castings.webp" alt="Dimo Castings logo design - Lumos India" /></a>
            <a href="/marketing-indus"><img src="/static/lumos-in/home-indus.webp" alt="Indus Electronics logo design - Lumos India" /></a>
            <a href="/marketing-seo-sbl"><img src="/static/lumos-in/home-sbl.webp" alt="SBL logo design - Lumos India" /></a>
            {/*  Duplicate for infinite scrolling seamless loop  */}
            <a href="/website-divyashree"><img src="/static/lumos-in/home-divyasree.webp" alt="Divyasree logo design - Lumos India" /></a>
            <a href="/website-iria"><img src="/static/lumos-in/home-iria.webp" alt="Iria logo design - Lumos India" /></a>
            <a href="/website-isobel"><img src="/static/lumos-in/home-isobel.webp" alt="Isobel logo design - Lumos India" /></a>
            <a href="/website-samruddhi"><img src="/static/lumos-in/home-samruddhi.webp" alt="Samruddhi logo design - Lumos India" /></a>
            <a href="/lamarvella"><img src="/static/lumos-in/home-la-marvella.webp" alt="La Marvella logo design - Lumos India" /></a>
            <a href="/marketing-dimo"><img src="/static/lumos-in/home-dimo-castings.webp" alt="Dimo Castings logo design - Lumos India" /></a>
            <a href="/marketing-indus"><img src="/static/lumos-in/home-indus.webp" alt="Indus Electronics logo design - Lumos India" /></a>
            <a href="/marketing-seo-sbl"><img src="/static/lumos-in/home-sbl.webp" alt="SBL logo design - Lumos India" /></a>
          </div>
        </div>
      </div>

      <div className="text-center" data-aos="zoom-in-up" data-aos-delay="200" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        <a href="/clients" className="clients-section-btn">View More</a>
      </div>
    </div>
  </div>
    </WebsiteLayout>
  );
}
