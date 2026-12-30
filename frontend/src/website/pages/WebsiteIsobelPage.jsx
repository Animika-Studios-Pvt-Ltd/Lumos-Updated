import WebsiteLayout from "../WebsiteLayout.jsx";

export default function WebsiteIsobelPage() {
  return (
    <WebsiteLayout
      title="Isobel | Branding, Website & Social Media | Lumos"
      description="Case study details for Isobel by Lumos. Discover how we built and scaled this project with custom branding, marketing, and technology solutions."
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
            <li className="breadcrumb-item active" aria-current="page">Isobel</li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        <b>Branding, Website Development & Social Media Marketing Services</b>
      </h1>
      <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Isobel
      </h2>
      <p data-aos="fade-up" data-aos-delay="150" data-aos-duration="900" data-aos-easing="ease-out-cubic">
        For Isobel, we delivered an award-winning branding and digital marketing
        solution that established a distinctive and engaging brand presence for
        a new caffeine bar. Our services included brand identity design,
        business stationery design, website design and development, content
        creation, and social media marketing.
      </p>
      <p data-aos="fade-up" data-aos-delay="150" data-aos-duration="900" data-aos-easing="ease-out-cubic">
        By combining strategic branding with digital communication, we helped
        create a memorable customer experience and a strong foundation for brand
        growth. The ISOBEL logo, designed by LUMOS, was recognized by
        DesignRush’s expert panel and featured among The Best Coffee Logo
        Designs, highlighting the creativity and strategic thinking behind the
        brand identity.
      </p>
      <div className="portfolio-images">
        <div className="row">
          <div className="col-lg-12 col-md-12 col-sm-12">
            <img src="/static/lumos-in/isobel-website.webp" className="img-fluid" alt="Isobel Website for Website Isobel brand identity and marketing assets by Lumos India" loading="lazy" data-aos="fade-up" data-aos-duration="1000" data-aos-easing="ease-out-cubic" />
          </div>
          <div className="col-lg-12 col-md-12 col-sm-12">
            <div className="portfolio-row-image">
              <img src="/static/lumos-in/isobel-logo-concept.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" loading="lazy" data-aos="zoom-in" data-aos-delay="100" data-aos-duration="900" data-aos-easing="ease-out-cubic" />
            </div>
          </div>
          <div className="col-lg-12 col-md-12 col-sm-12">
            <div className="portfolio-row-image">
              <img src="/static/lumos-in/isobel-stationary.webp" className="img-fluid" alt="Isobel Stationary for Website Isobel brand identity and marketing assets by Lumos India" loading="lazy" data-aos="zoom-in" data-aos-delay="200" data-aos-duration="900" data-aos-easing="ease-out-cubic" />
            </div>
          </div>
          <div className="col-lg-12 col-md-12 col-sm-12">
            <div className="portfolio-row-image">
              <img src="/static/lumos-in/isobel-packaging.webp" className="img-fluid" alt="Isobel Packaging for Website Isobel brand identity and marketing assets by Lumos India" loading="lazy" data-aos="zoom-in" data-aos-delay="300" data-aos-duration="900" data-aos-easing="ease-out-cubic" />
            </div>
          </div>
        </div>
      </div>
      <div className="other-portfolios" data-aos="fade-up" data-aos-delay="200" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        <a href="javascript:void(0);" className="disabled">
          <span className="prev">
            <i className="fas fa-arrow-left"></i>
            Prev
          </span>
        </a>
        <a href="/hospitality-industry" className="back" aria-label="Back to Hospitality industry page">
          <span></span>
          <span></span>
        </a>
        <a href="/digital-marketing-srimayyia">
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
