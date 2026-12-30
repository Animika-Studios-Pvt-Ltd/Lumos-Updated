import WebsiteLayout from "../WebsiteLayout.jsx";

export default function BrandingWebsiteBrochureDesignsForYsaPage() {
  return (
    <WebsiteLayout
      title="Young Scholars Academy | Branding & Website Development | Lumos"
      description="Case study details for Young Scholars Academy by Lumos. Discover how we built and scaled this project with custom branding, marketing, and technology solutions."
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
              <a href="/education-industry">Education</a>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Young Scholars Academy
            </li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic"><b>Educational Branding & Website Development Services</b></h1>
      <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Young Scholars Academy
      </h2>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">For Young Scholars Academy, Lumos delivered a comprehensive educational branding and website development solution designed to strengthen the institution's identity, visibility, and engagement with students, parents, and other stakeholders. The project focused on creating a consistent brand experience across the academy's physical environment and digital presence.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">Our services included creative internal and external branding, interactive website design and development, brochure design, and marketing collateral creation. The branding was designed to create a cohesive visual identity across the institution while effectively communicating its values, educational environment, and vision.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">The internal and external branding helped establish a consistent and engaging environment for the academy. Marketing collaterals and brochure design supported the institution's communication needs by presenting important information in a clear, professional, and visually appealing manner.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">Lumos also developed an interactive website that provided the academy with a dynamic digital platform to communicate with its audience. The website was designed to create an engaging user experience while allowing the institution to present its information, announcements, achievements, and educational offerings in an accessible format.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">By combining educational branding, environmental communication, interactive website development, brochure design, and marketing collateral creation, Lumos helped Young Scholars Academy build a stronger and more consistent brand presence across both physical and digital touchpoints. The project demonstrates how strategic branding and digital experiences can help educational institutions communicate their identity and connect more effectively with their stakeholders.</p>
      <div className="portfolio-images">
        {/*  <div class="row">
          <div class="col-lg-12 col-md-12 col-sm-12 col-12">
            <img
              src="static/lumos-in/young-scholars-campus.webp"
              class="img-fluid"
              alt="Young Scholars Campus for Branding Website Brochure Designs For Ysa brand identity and marketing assets by Lumos India"
            />
          </div>
          <div class="col-lg-12 col-md-12 col-sm-12 col-12">
            <div class="portfolio-row-image">
              <img
                src="static/lumos-in/young-scholars-campus.webp"
                class="img-fluid"
                alt="Young Scholars Campus for Branding Website Brochure Designs For Ysa brand identity and marketing assets by Lumos India"
              />
            </div>
          </div>
        </div>  */}
      </div>
      <div className="other-portfolios" data-aos="fade-up" data-aos-delay="200" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        <a href="/vidyanjali-website">
          <span className="prev">
            <i className="fas fa-arrow-left"></i>
            Prev
          </span>
        </a>
        <a href="/education-industry" className="back" aria-label="Back to Education industry page">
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
