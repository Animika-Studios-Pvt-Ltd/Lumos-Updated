import WebsiteLayout from "../WebsiteLayout.jsx";

export default function MarketingIndusPage() {
  return (
    <WebsiteLayout
      title="Indus | Industrial Photography & Marketing Collateral | Lumos"
      description="Case study details for Indus by Lumos. Discover how we built and scaled this project with custom branding, marketing, and technology solutions."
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
            <li className="breadcrumb-item active" aria-current="page">Indus</li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic"><b>Industrial Photography & Marketing Collateral Design</b></h1>
      <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Indus
      </h2>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">For Indus, we developed a visual communication solution that highlighted the company's industrial capabilities through professional photography and thoughtfully designed marketing collaterals. The objective was to create impactful brand assets that accurately represented the business while supporting its corporate communication requirements.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">Industrial photography was planned to capture the organisation's manufacturing environment, products, processes, and infrastructure in a professional and authentic manner. These visuals were complemented by marketing collaterals designed to communicate the company's strengths with clarity and consistency across multiple business touchpoints.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">High-quality visual communication plays an important role in strengthening brand perception within the manufacturing sector. Professionally captured imagery combined with well-designed marketing materials helps businesses create stronger first impressions, improve customer engagement, and present their expertise more effectively.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">The completed communication assets enabled Indus to showcase its capabilities with confidence while reinforcing a consistent and professional brand image across presentations, marketing initiatives, and business interactions.</p>
      <div className="portfolio-images">
        <div className="row">
          <div className="col-lg-12 col-md-12 col-sm-12 col-12 mb-4" data-aos="zoom-in" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <img src="/static/lumos-in/indus-1.webp" className="img-fluid" alt="Indus 1 for Marketing Indus brand identity and marketing assets by Lumos India" loading="lazy" />
          </div>
          <div className="col-lg-12 col-md-12 col-sm-12 col-12 mt-5" data-aos="zoom-in" data-aos-delay="200" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <img src="/static/lumos-in/indus-broucher.webp" className="img-fluid" alt="Indus Broucher for Marketing Indus brand identity and marketing assets by Lumos India" loading="lazy" />
          </div>
        </div>
      </div>
      <div className="other-portfolios" data-aos="fade-up" data-aos-delay="250" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        <a href="/branding-marketing-cir-q">
          <span className="prev">
            <i className="fas fa-arrow-left"></i>
            Prev
          </span>
        </a>
        <a href="/manufacturing-industry" className="back" aria-label="Back to Manufacturing industry page">
          <span></span>
          <span></span>
        </a>
        <a href="/minebea">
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
