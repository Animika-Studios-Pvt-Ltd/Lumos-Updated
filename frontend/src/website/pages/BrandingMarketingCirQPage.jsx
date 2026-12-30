import WebsiteLayout from "../WebsiteLayout.jsx";

export default function BrandingMarketingCirQPage() {
  return (
    <WebsiteLayout
      title="Cir-Q-Tech | Branding, Website & SEO | Lumos"
      description="Case study details for Cir Q Tech by Lumos. Discover how we built and scaled this project with custom branding, marketing, and technology solutions."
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
              Cir Q Tech
            </li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        <b>Branding, Website Development & SEO Services</b>
      </h1>
      <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Cir Q Tech
      </h2>
      <p data-aos="fade-up" data-aos-delay="100" data-aos-duration="850" data-aos-easing="ease-out-cubic">
        State-of-the-art marketing and design solutions for a pioneer in ESD
        Solutions, Lumos has crafted the company's branding guidelines and
        marketing collaterals.
      </p>
      <p data-aos="fade-up" data-aos-delay="100" data-aos-duration="850" data-aos-easing="ease-out-cubic">
        For CIR-Q, we delivered a comprehensive branding, website development,
        and <a href="/seo-for-business-growth">SEO solution</a> to establish a
        strong and professional market presence. Our services included logo
        design, stationery design, brand guidelines, marketing collateral
        development, website design and development,{" "}
        <a href="/advertising-madhusilks">printing services</a>, and{" "}
        <a href="/content-seostrategy">search engine optimization</a>. By
        creating a consistent brand identity and enhancing digital visibility,
        we helped strengthen brand recognition and improve online engagement.
      </p>
      <div className="portfolio-images">
        <div className="row g-4">
          <div className="col-12" data-aos="zoom-in" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <img src="/static/lumos-in/cir-q-tech-website.webp" className="img-fluid" alt="Cir Q Tech Website for Branding Marketing Cir Q brand identity and marketing assets by Lumos India" loading="lazy" />
          </div>
          <div className="col-md-6 col-12" data-aos="fade-up" data-aos-delay="150" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <img src="/static/lumos-in/cir-q-tech-standy.webp" className="img-fluid" alt="Cir Q Tech Standy for Branding Marketing Cir Q brand identity and marketing assets by Lumos India" loading="lazy" />
          </div>
          <div className="col-md-6 col-12" data-aos="fade-up" data-aos-delay="150" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <img src="/static/lumos-in/cir-q-tech-stationary.webp" className="img-fluid" alt="Cir Q Tech Stationary for Branding Marketing Cir Q brand identity and marketing assets by Lumos India" loading="lazy" />
          </div>
          <div className="col-12" data-aos="fade-up" data-aos-delay="200" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <img src="/static/lumos-in/cir-q-tech-1.webp" className="img-fluid" alt="Cir Q Tech 1 for Branding Marketing Cir Q brand identity and marketing assets by Lumos India" loading="lazy" />
          </div>
        </div>
      </div>
      <div className="other-portfolios" data-aos="fade-up" data-aos-delay="250" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        <a href="/branding-and-website-for-bec">
          <span className="prev">
            <i className="fas fa-arrow-left"></i>
            Prev
          </span>
        </a>
        <a href="/manufacturing-industry" className="back" aria-label="Back to Manufacturing industry page">
          <span></span>
          <span></span>
        </a>
        <a href="/marketing-indus">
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
