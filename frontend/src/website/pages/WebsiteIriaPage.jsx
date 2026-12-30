import WebsiteLayout from "../WebsiteLayout.jsx";

export default function WebsiteIriaPage() {
  return (
    <WebsiteLayout
      title="Iria Architects | Branding & Website Development | Lumos"
      description="Case study details for Iria Architects by Lumos. Discover how we built and scaled this project with custom branding, marketing, and technology solutions."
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
              <a href="/architecture-industry">Architecture</a>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Iria Architects
            </li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        <b>Architect Branding & Website Development Services</b>
      </h1>
      <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Iria Architects
      </h2>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="850" data-aos-easing="ease-out-cubic">
        For IRIA, we developed a distinctive brand identity and digital presence
        that reflected the creative vision and design philosophy of this
        Bengaluru-based boutique architecture firm. Our services included logo
        design, brand identity development, creative brand rationale, marketing
        collateral design, and website design and development. By combining
        strategic branding with an engaging digital experience, we helped
        establish a strong and memorable brand presence that effectively
        communicates the firm's expertise and architectural approach.
      </p>
       
      <div className="portfolio-images">
        <div className="row">
          <div className="col-lg-12 col-md-12 col-sm-12 col-12">
            <img src="/static/lumos-in/iria-website.webp" className="img-fluid" alt="Iria Website for Website Iria brand identity and marketing assets by Lumos India" loading="lazy" data-aos="fade-up" data-aos-delay="150" data-aos-duration="1000" data-aos-easing="ease-out-cubic" />
          </div>
          <div className="portfolio-inner-images">
            <img src="/static/lumos-in/iria-web-responsive.webp" className="img-fluid" alt="Iria Web Responsive for Website Iria brand identity and marketing assets by Lumos India" loading="lazy" data-aos="fade-up" data-aos-delay="250" data-aos-duration="1000" data-aos-easing="ease-out-cubic" />
            <img src="/static/lumos-in/iria-broucher.webp" className="img-fluid" alt="Iria Broucher for Website Iria brand identity and marketing assets by Lumos India" loading="lazy" data-aos="fade-up" data-aos-delay="350" data-aos-duration="1000" data-aos-easing="ease-out-cubic" />
          </div>
        </div>
      </div>
      <div className="other-portfolios" data-aos="fade-up" data-aos-delay="400" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        <a href="javascript:void(0);" className="disabled">
          <span className="prev">
            <i className="fas fa-arrow-left"></i>
            Prev
          </span>
        </a>
        <a href="/architecture-industry" className="back" aria-label="Back to Architecture industry page">
          <span></span>
          <span></span>
        </a>
        <a href="/lterre">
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
