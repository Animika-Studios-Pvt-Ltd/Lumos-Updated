import WebsiteLayout from "../WebsiteLayout.jsx";

export default function LamarvellaPage() {
  return (
    <WebsiteLayout
      title="La Marvella | Hotel Branding & Marketing | Lumos"
      description="Lumos | La Marvella. Discover how Lumos, a division of Animika Studios, helps brands unlock growth through full-funnel marketing, creative design, and business strategy."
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
              <a href="/hospitality-industry">Hospitality</a>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              La Marvella
            </li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        <b>Hotel Branding & Marketing Services</b>
      </h1>
      <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        La Marvella
      </h2>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">
        For La Marvella, we delivered a comprehensive hotel branding and
        marketing solution designed to create a memorable guest experience and a
        strong brand presence. Our services included logo design, business
        stationery design, brand guidelines, internal and external branding,
        hotel wayfinding systems, photography, videography, printing services,
        launch event management, promotional campaigns, and marketing collateral
        design. Through a combination of strategic branding and marketing
        communication, we helped establish a distinctive identity across both
        physical and promotional touchpoints.
      </p>
      <div className="portfolio-images">
        <div className="row">
          <div className="col-lg-12 col-md-12 col-sm-12 col-12">
            <img src="/static/lumos-in/la-marvella-1.webp" className="img-fluid" alt="La Marvella 1 for Lamarvella brand identity and marketing assets by Lumos India" loading="lazy" data-aos="fade-up" data-aos-delay="200" data-aos-duration="1000" data-aos-easing="ease-out-cubic" />
          </div>
        </div>
      </div>
      <div className="other-portfolios" data-aos="fade-up" data-aos-delay="250" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        <a href="/digital-marketing-srimayyia">
          <span className="prev">
            <i className="fas fa-arrow-left"></i>
            Prev
          </span>
        </a>
        <a href="/hospitality-industry" className="back" aria-label="Back to Hospitality industry page">
          <span></span>
          <span></span>
        </a>
        <a href="/website-villas-bali">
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
