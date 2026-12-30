import WebsiteLayout from "../WebsiteLayout.jsx";

export default function BrandingAndWebsiteForBecPage() {
  return (
    <WebsiteLayout
      title="Balaji Electro Control | Branding & Website Development | Lumos"
      description="Case study details for Balaji Electro Controls by Lumos. Discover how we built and scaled this project with custom branding, marketing, and technology solutions."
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
              Balaji Electro Control
            </li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        <b>Corporate Branding and Website Development Services</b>
      </h1>
      <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Balaji Electro Control
      </h2>
      <p data-aos="fade-up" data-aos-delay="100" data-aos-duration="900" data-aos-easing="ease-out-cubic">
        A market leader in innovative and bespoke electrical control panels,
        Balaji Electro Control partnered with Lumos for strategic branding,
        including logo design, brand positioning, creative content, and
        marketing collaterals.
      </p>
      <p data-aos="fade-up" data-aos-delay="100" data-aos-duration="900" data-aos-easing="ease-out-cubic">
        For BEC, we delivered a comprehensive corporate{" "}
        <a href="/brandingservices">branding</a> and{" "}
        <a href="/blue-water">website development</a> solution designed to
        establish a strong and consistent{" "}
        <a href="/lterre">brand identity</a> across physical and digital
        touchpoints. Our scope included{" "}
        <a href="/packaging-design-bbs">logo design</a>, stationery design,
        brand guidelines, internal factory branding, external branding,
        marketing collateral design, website development, and branding
        installation.
      </p>
      <div className="portfolio-images">
        <div className="row g-4">
          <div className="col-12" data-aos="zoom-in" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <img src="/static/lumos-in/bec-1.webp" className="img-fluid" alt="Bec 1 for Branding And Website For Bec brand identity and marketing assets by Lumos India" />
          </div>
          <div className="col-md-6 col-12" data-aos="fade-up" data-aos-delay="150" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <img src="/static/lumos-in/bec-2.webp" className="img-fluid" alt="Bec 2 for Branding And Website For Bec brand identity and marketing assets by Lumos India" />
          </div>
          <div className="col-md-6 col-12" data-aos="fade-up" data-aos-delay="150" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <img src="/static/lumos-in/bec-3.webp" className="img-fluid" alt="Bec 3 for Branding And Website For Bec brand identity and marketing assets by Lumos India" />
          </div>
          <div className="col-12" data-aos="fade-up" data-aos-delay="250" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <img src="/static/lumos-in/bec-4.webp" className="img-fluid" alt="Bec 4 for Branding And Website For Bec brand identity and marketing assets by Lumos India" />
          </div>
        </div>
      </div>
      <div className="other-portfolios" data-aos="fade-up" data-aos-delay="350" data-aos-duration="700" data-aos-easing="ease-out-cubic">
        <a href="/logo-creation-for-bhutra">
          <span className="prev">
            <i className="fas fa-arrow-left"></i>
            Prev
          </span>
        </a>
        <a href="/manufacturing-industry" className="back" aria-label="Back to Manufacturing industry page">
          <span></span>
          <span></span>
        </a>
        <a href="/branding-marketing-cir-q">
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
