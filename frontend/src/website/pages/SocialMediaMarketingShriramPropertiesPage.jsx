import WebsiteLayout from "../WebsiteLayout.jsx";

export default function SocialMediaMarketingShriramPropertiesPage() {
  return (
    <WebsiteLayout
      title="Shriram Properties | Digital Marketing & Lead Generation | Lumos"
      description="Case study details for Shriram Properties by Lumos. Discover how we built and scaled this project with custom branding, marketing, and technology solutions."
      bodyClass=""
      htmlClass=""
    >
      <div className="container">
      <div className="row">
        <nav aria-label="breadcrumb" data-aos="fade-down" data-aos-duration="700" data-aos-easing="ease-out-cubic">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <a href="/industries">Industries</a>
            </li>
            <li className="breadcrumb-item">
              <a href="/realestate-property-development">Real Estate</a>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Shriram Properties Ltd
            </li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        <b>Real Estate Digital Marketing & Lead Generation Services</b>
      </h1>
      <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Shriram Properties Ltd
      </h2>
      <p data-aos="fade-up" data-aos-delay="100" data-aos-duration="850" data-aos-easing="ease-out-cubic">
        For Shriram Properties, we delivered a comprehensive digital marketing
        and lead generation strategy designed to enhance brand visibility and
        drive customer enquiries. Our services included dynamic website design
        and development, website maintenance, search engine optimization (SEO),
        search engine marketing (SEM), social media marketing, brochure design,
        printing services, and lead generation campaigns. By integrating digital
        channels with performance-driven marketing initiatives, we helped
        strengthen online presence and support business growth.
      </p>
      <div className="portfolio-images">
        <div className="row">
          <div className="col-lg-12 col-md-12 col-sm-12">
            <img src="/static/lumos-in/shriram-properties-ltd-1.webp" className="img-fluid" alt="Shriram Properties Ltd 1 for Social Media Marketing Shriram Properties brand identity and marketing assets by Lumos India" loading="lazy" data-aos="zoom-in" data-aos-delay="200" data-aos-duration="1000" data-aos-easing="ease-out-cubic" />
          </div>
        </div>
      </div>
      <div className="other-portfolios" data-aos="fade-up" data-aos-delay="300" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        <a href="/website-purvankara">
          <span className="prev">
            <i className="fas fa-arrow-left"></i>
            Prev
          </span>
        </a>
        <a href="/realestate-property-development" className="back" aria-label="Back to Real Estate industry page">
          <span></span>
          <span></span>
        </a>
        <a href="/website-divyashree">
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
