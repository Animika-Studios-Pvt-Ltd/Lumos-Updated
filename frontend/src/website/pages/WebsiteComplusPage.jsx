import WebsiteLayout from "../WebsiteLayout.jsx";

export default function WebsiteComplusPage() {
  return (
    <WebsiteLayout
      title="Complus | Website, Brochure & Event Design | Lumos"
      description="Case study details for Complus by Lumos. Discover how we built and scaled this project with custom branding, marketing, and technology solutions."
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
            <a href="/research-and-development-industry">R & D</a>
          </li>
          <li className="breadcrumb-item active" aria-current="page">Complus</li>
        </ol>
      </nav>
    </div>
  </div>
  <div className="container portfolio-section">
    <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic"><b>Website Development & Marketing Collateral Design Services</b></h1>
    <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
      Complus
    </h2>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">For Complus, we developed an integrated digital and marketing communication solution designed to present the company's expertise in EMC testing solutions with clarity and professionalism. The project focused on creating communication platforms that could effectively showcase Complus' specialised capabilities and make its technical offerings easier for customers and business stakeholders to understand.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">The website was designed and developed as a central digital platform for presenting the company's services and areas of expertise. Structured content and clear navigation helped organise specialised information into an accessible online experience, allowing visitors to explore Complus' capabilities and offerings more effectively.</p>
      <div className="portfolio-images">
      <div className="row">
        <div className="col-lg-12 col-md-12 col-sm-12">
          <img src="/static/lumos-in/complus-website.webp" className="img-fluid" alt="Complus Website for Website Complus brand identity and marketing assets by Lumos India" loading="lazy" data-aos="fade-up" data-aos-duration="1000" data-aos-easing="ease-out-cubic" />
        </div>
        <div className="col-lg-12 col-md-12 col-sm-12">
          <div className="portfolio-row-image">
            <img src="/static/lumos-in/complus-stall.webp" className="img-fluid" alt="Complus Stall for Website Complus brand identity and marketing assets by Lumos India" loading="lazy" data-aos="zoom-in" data-aos-delay="150" data-aos-duration="1000" data-aos-easing="ease-out-cubic" />
          </div>
        </div>
        <div className="col-lg-12 col-md-12 col-sm-12">
          <div className="portfolio-row-image">
            <img src="/static/lumos-in/complus-broucher.webp" className="img-fluid" alt="Complus Broucher for Website Complus brand identity and marketing assets by Lumos India" loading="lazy" data-aos="fade-up" data-aos-delay="250" data-aos-duration="1000" data-aos-easing="ease-out-cubic" />
          </div>
        </div>
      </div>
    </div>
    <div className="other-portfolios" data-aos="fade-up" data-aos-delay="300" data-aos-duration="800" data-aos-easing="ease-out-cubic">
      <a href="/packaging-design-bbs">
        <span className="prev">
          <i className="fas fa-arrow-left"></i>
          Prev
        </span>
      </a>
      <a href="/research-and-development-industry" className="back" aria-label="Back to R & D industry page">
        <span></span>
        <span></span>
      </a>
      <a href="javascript:void(0);" className="disabled">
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
