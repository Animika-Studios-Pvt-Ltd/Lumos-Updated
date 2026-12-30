import WebsiteLayout from "../WebsiteLayout.jsx";

export default function WebsiteEmPage() {
  return (
    <WebsiteLayout
      title="Engineersmind | Custom Website Design & Development | Lumos"
      description="Case study details for Thought Leadership by Lumos. Discover how we built and scaled this project with custom branding, marketing, and technology solutions."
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
              <a href="/information-technology-industry">IT/ITES</a>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Engineersmind
            </li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic"><b>Custom Website Design & Development Services</b></h1>
      <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Engineersmind
      </h2>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">For Engineersmind, we designed and developed a customised corporate website to present the company's technology expertise, services, and global capabilities through a clear and engaging digital experience. The project focused on creating a professional online platform that could effectively communicate the organisation's specialised knowledge and make its offerings easier for visitors to explore.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">The website was structured to provide a clear walkthrough of Engineersmind's technology capabilities and services. Content enablement played an important role in organising specialised information into a format that was relevant, accessible, and easy for different audiences to understand.</p>
      <div className="portfolio-images">
        <div className="row">
          <div className="col-lg-12 col-md-12 col-sm-12 col-12">
            <img src="/static/lumos-in/engineersmind-website.webp" className="img-fluid" alt="Engineersmind Website for Website Em brand identity and marketing assets by Lumos India" loading="lazy" data-aos="zoom-in" data-aos-delay="200" data-aos-duration="1000" data-aos-easing="ease-out-cubic" />
          </div>
        </div>
      </div>
      <div className="other-portfolios" data-aos="fade-up" data-aos-delay="300" data-aos-duration="700" data-aos-easing="ease-out-cubic">
        <a href="/information-technology-industry" className="back" aria-label="Back to IT/ITES industry page">
          <span></span>
          <span></span>
        </a>
      </div>
    </div>
    </WebsiteLayout>
  );
}
