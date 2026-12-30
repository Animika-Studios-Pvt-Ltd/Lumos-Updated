import WebsiteLayout from "../WebsiteLayout.jsx";

export default function WebsitePurvankaraPage() {
  return (
    <WebsiteLayout
      title="Purvankara Website Design & Development | Lumos"
      description="Case study details for Purvankara by Lumos. Discover how we built and scaled this project with custom branding, marketing, and technology solutions."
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
              Purvankara
            </li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic"><b>Dynamic Website Design & Development Services</b></h1>
      <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Purvankara
      </h2>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">For Purvankara, we developed a dynamic website designed to provide a seamless and engaging digital experience for visitors exploring the brand and its offerings. The project focused on creating a scalable online platform that could support the company's digital communication while delivering clear information through an intuitive and user-friendly interface.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">The website was designed and developed with a focus on smooth navigation, functionality, and accessibility. A well-structured digital experience made it easier for visitors to explore relevant information while helping the brand maintain a professional and consistent presence online.</p>
      <div className="portfolio-images">
        <div className="row">
          <div className="col-lg-12 col-md-12 col-sm-12 col-12" data-aos="zoom-in" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <img src="/static/lumos-in/purvankara-1.webp" className="img-fluid" alt="Purvankara 1 for Website Purvankara brand identity and marketing assets by Lumos India" loading="lazy" />
          </div>
          <div className="col-lg-12 col-md-12 col-sm-12 col-12">
            <div className="portfolio-row-image" data-aos="fade-up" data-aos-delay="150" data-aos-duration="900" data-aos-easing="ease-out-cubic">
              <img src="/static/lumos-in/purvankara-2.webp" className="img-fluid" alt="Purvankara 2 for Website Purvankara brand identity and marketing assets by Lumos India" loading="lazy" />
            </div>
          </div>
          <div className="col-lg-12 col-md-12 col-sm-12 col-12">
            <div className="portfolio-row-image" data-aos="fade-up" data-aos-delay="300" data-aos-duration="900" data-aos-easing="ease-out-cubic">
              <img src="/static/lumos-in/purvankara-3.webp" className="img-fluid" alt="Purvankara 3 for Website Purvankara brand identity and marketing assets by Lumos India" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
      <div className="other-portfolios" data-aos="fade-up" data-aos-delay="200" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        <a href="/website-purvankara" className="disabled">
          <span className="prev">
            <i className="fas fa-arrow-left"></i>
            Prev
          </span>
        </a>
        <a href="/realestate-property-development" className="back" aria-label="Back to Real Estate industry page">
          <span></span>
          <span></span>
        </a>
        <a href="/social-media-marketing-shriram-properties">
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
