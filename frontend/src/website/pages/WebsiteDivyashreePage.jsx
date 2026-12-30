import WebsiteLayout from "../WebsiteLayout.jsx";

export default function WebsiteDivyashreePage() {
  return (
    <WebsiteLayout
      title="Divyashree Developers | Website & AR Solutions | Lumos"
      description="Case study details for Divyashree Developers by Lumos. Discover how we built and scaled this project with custom branding, marketing, and technology solutions."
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
              Divyashree Developers
            </li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic"><b>Real Estate Website Development & Augmented Reality Solutions</b></h1>
      <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Divyashree Developers
      </h2>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">website development with interactive 3D augmented reality experiences for villa property marketing. The project focused on creating a more engaging way for prospective buyers to explore properties and understand different aspects of the development before making an enquiry or purchase decision.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">The website was designed and developed to provide a structured digital platform for presenting the villa project, its features, and relevant property information. The experience was supported by website maintenance to ensure the platform continued to function effectively as an important digital touchpoint for prospective customers.</p>
      <div className="portfolio-images">
        <div className="row">
          <div className="col-lg-12 col-md-12 col-sm-12">
            <img src="/static/lumos-in/divyasree-developers-1.webp" className="img-fluid" alt="Divyasree Developers 1 for Website Divyashree brand identity and marketing assets by Lumos India" loading="lazy" data-aos="fade-up" data-aos-delay="150" data-aos-duration="900" data-aos-easing="ease-out-cubic" />
          </div>
          <div className="col-lg-12 col-md-12 col-sm-12">
            <div className="portfolio-row-image">
              <img src="/static/lumos-in/divyasree-developers-2.webp" className="img-fluid" alt="Divyasree Developers 2 for Website Divyashree brand identity and marketing assets by Lumos India" loading="lazy" data-aos="fade-up" data-aos-delay="250" data-aos-duration="900" data-aos-easing="ease-out-cubic" />
            </div>
          </div>
          <div className="col-lg-12 col-md-12 col-sm-12">
            <div className="portfolio-row-image">
              <img src="/static/lumos-in/divyasree-developers-3.webp" className="img-fluid" alt="Divyasree Developers 3 for Website Divyashree brand identity and marketing assets by Lumos India" loading="lazy" data-aos="fade-up" data-aos-delay="350" data-aos-duration="900" data-aos-easing="ease-out-cubic" />
            </div>
          </div>
        </div>
      </div>
      <div className="other-portfolios" data-aos="fade-up" data-aos-delay="200" data-aos-duration="700" data-aos-easing="ease-out-cubic">
        <a href="/social-media-marketing-shriram-properties">
          <span className="prev">
            <i className="fas fa-arrow-left"></i>
            Prev
          </span>
        </a>
        <a href="/realestate-property-development" className="back" aria-label="Back to Real Estate industry page">
          <span></span>
          <span></span>
        </a>
        <a href="/website-samruddhi">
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
