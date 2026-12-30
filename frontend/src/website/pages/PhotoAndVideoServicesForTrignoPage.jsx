import WebsiteLayout from "../WebsiteLayout.jsx";

export default function PhotoAndVideoServicesForTrignoPage() {
  return (
    <WebsiteLayout
      title="Trigno Engineering | Photography & Videography | Lumos"
      description="Learn more about our Trigno Engineering at Lumos. Full-funnel branding, content development, learning solutions, and business strategy designed to scale."
      bodyClass=""
      htmlClass=""
    >
      <div className="container">
      <div className="row">
        <nav aria-label="breadcrumb" data-aos="fade-down" data-aos-duration="700" data-aos-easing="ease-out-cubic">
          <ol className="breadcrumb" aria-label="Breadcrumb navigation">
            <li className="breadcrumb-item">
              <a href="/industries">Industries</a>
            </li>
            <li className="breadcrumb-item">
              <a href="/manufacturing-industry">Manufacturing</a>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Trigno Engineering
            </li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic"><b>Corporate Photography, Videography & Exhibition Branding</b></h1>

      <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Trigno Engineering
      </h2>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">For Trigno Engineering, the focus was on creating strong visual communication that could represent the organisation's engineering expertise and professional presence. The project brought together corporate photography, videography, presentation design, and exhibition branding to create a consistent experience across different business and event environments.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic"><a href="/advertising-madhusilks">Corporate photography and videography</a> were used to capture Trigno's people, work environment, capabilities, and professional activities in an authentic and engaging manner. These visuals provided the brand with useful communication assets for presentations, promotional activities, digital platforms, and business interactions.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">The exhibition branding and marketing collateral complemented the visual content by creating a cohesive presentation for events and exhibitions. Together, these elements helped Trigno communicate its capabilities more effectively while creating a professional and engaging experience for visitors, clients, and business stakeholders.</p>
      <div className="portfolio-images">
        <div className="row">
          <div className="col-lg-12 col-md-12 col-sm-12 col-12" data-aos="zoom-in" data-aos-delay="200" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <img src="/static/lumos-in/trigno-1.webp" className="img-fluid" alt="Trigno 1 for Photo And Video Services For Trigno brand identity and marketing assets by Lumos India" />
          </div>
        </div>
      </div>
      <div className="other-portfolios" data-aos="fade-up" data-aos-delay="300" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        <a href="/sripaving">
          <span className="prev">
            <i className="fas fa-arrow-left"></i>
            Prev
          </span>
        </a>
        <a href="/manufacturing-industry" className="back" aria-label="Back to Manufacturing industry page">
          <span></span>
          <span></span>
        </a>
        <a href="/wall-fit">
          <span className="next">
            Next
            <i className="fas fa-arrow-right"></i>
          </span>
        </a>
      </div>
    </div>
    </WebsiteLayout>
  );
}
