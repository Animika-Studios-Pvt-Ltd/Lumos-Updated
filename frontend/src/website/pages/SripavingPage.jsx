import WebsiteLayout from "../WebsiteLayout.jsx";

export default function SripavingPage() {
  return (
    <WebsiteLayout
      title="Sri Paving & Tiling | Brand Identity & Website | Lumos"
      description="Build a strong and consistent brand presence with professional logo design, stationery design, photography, marketing collateral, and website development services from Lumos."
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
              <a href="/manufacturing-industry">Manufacturing</a>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Sri Paving & Tiling
            </li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic"><b>Brand Identity & Website Development Services</b></h1>
      <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Sri Paving & Tiling
      </h2>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">For Sri Paving & Tiling, the project focused on creating a professional brand presence that could clearly represent the company's work and strengthen its position in the market. The objective was to bring together a distinctive visual identity with an engaging digital experience that would make the brand more recognisable to its customers and business audiences.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">The branding work established a consistent visual language across the company's communication materials, while corporate photography added authentic visual representation of its work and capabilities. These elements helped create a more cohesive and professional presentation across both marketing and business interactions.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">The website was developed as a digital platform to communicate the company's offerings and provide visitors with a clear understanding of the brand. With structured information, relevant visuals, and an accessible user experience, the digital presence was designed to make it easier for potential customers to explore and engage with Sri Paving & Tiling.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">The resulting brand and digital experience gave Sri Paving & Tiling a stronger foundation for communicating its capabilities, presenting its work professionally, and building recognition across its customer touchpoints.</p>
      <div className="portfolio-images">
        <div className="row">
          <div className="col-lg-12 col-md-12 col-sm-12 col-12" data-aos="zoom-in" data-aos-delay="200" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <img src="/static/lumos-in/sripaving-1.webp" className="img-fluid" alt="Sripaving 1 brand identity and marketing assets by Lumos India" />
          </div>
        </div>
      </div>
      <div className="other-portfolios" data-aos="fade-up" data-aos-delay="250" data-aos-duration="700" data-aos-easing="ease-out-cubic">
        <a href="/prominent">
          <span className="prev">
            <i className="fas fa-arrow-left"></i>
            Prev
          </span>
        </a>
        <a href="/manufacturing-industry" className="back">
          <span></span>
          <span></span>
        </a>
        <a href="/photo-and-video-services-for-trigno">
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
