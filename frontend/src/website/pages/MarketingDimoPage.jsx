import WebsiteLayout from "../WebsiteLayout.jsx";

export default function MarketingDimoPage() {
  return (
    <WebsiteLayout
      title="Dimo Castings | Website & Marketing Collateral | Lumos"
      description="Case study details for Dimo Castings by Lumos. Discover how we built and scaled this project with custom branding, marketing, and technology solutions."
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
              Dimo Castings
            </li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic"><b>Corporate Website Development & Marketing Collateral Design Services</b></h1>
      <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Dimo Castings
      </h2>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">For DIMO, we developed an integrated digital communication platform and brand communication strategy to support its journey from an SME to a leading enterprise in the die-casting industry. The objective was to create a professional and consistent brand presence that effectively communicated the company's manufacturing expertise, capabilities, and commitment to quality.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">Our work included website design and development, marketing collateral creation, brochure design, and standee design. Each communication element was developed to present DIMO's products, services, and technical capabilities in a clear, engaging, and professional manner while ensuring consistency across both digital and offline platforms.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">A professionally designed website and well-structured marketing materials play an important role in helping manufacturing companies showcase their expertise and connect with customers, partners, and stakeholders. By presenting information clearly and reinforcing the brand's strengths, these communication tools help build credibility and support business development.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">The completed solution provided DIMO with a stronger digital presence and a cohesive communication platform that reflects its position within the die-casting industry. The project demonstrates how integrated digital experiences and effective brand communication can support long-term visibility, customer engagement, and business growth.</p>
      <div className="portfolio-images">
        <div className="row g-4">
          <div className="col-12" data-aos="zoom-in" data-aos-duration="1000" data-aos-easing="ease-out-cubic">
            <img src="/static/lumos-in/dimo-castings-1.webp" className="img-fluid" alt="Dimo Castings 1 for Marketing Dimo brand identity and marketing assets by Lumos India" loading="lazy" />
          </div>
          <div className="col-12" data-aos="fade-up" data-aos-delay="150" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <img src="/static/lumos-in/dimo-castings-2.webp" className="img-fluid" alt="Dimo Castings 2 for Marketing Dimo brand identity and marketing assets by Lumos India" loading="lazy" />
          </div>
          <div className="col-md-6 col-12" data-aos="fade-up" data-aos-delay="250" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <img src="/static/lumos-in/dimo-castings-5.webp" className="img-fluid" alt="Dimo Castings 5 for Marketing Dimo brand identity and marketing assets by Lumos India" loading="lazy" />
          </div>
          <div className="col-md-6 col-12" data-aos="fade-up" data-aos-delay="250" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <img src="/static/lumos-in/dimo-castings-6.webp" className="img-fluid" alt="Dimo Castings 6 for Marketing Dimo brand identity and marketing assets by Lumos India" loading="lazy" />
          </div>
          <div className="col-12" data-aos="fade-up" data-aos-delay="200" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <img src="/static/lumos-in/dimo-castings-3.webp" className="img-fluid" alt="Dimo Castings 3 for Marketing Dimo brand identity and marketing assets by Lumos India" loading="lazy" />
          </div>
          <div className="col-12" data-aos="fade-up" data-aos-delay="250" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <img src="/static/lumos-in/dimo-castings-4.webp" className="img-fluid" alt="Dimo Castings 4 for Marketing Dimo brand identity and marketing assets by Lumos India" loading="lazy" />
          </div>
        </div>
        <div className="other-portfolios" data-aos="fade-up" data-aos-delay="300" data-aos-duration="700" data-aos-easing="ease-out-cubic">
          <a href="/website-services-for-lakshmivacuum">
            <span className="prev">
              <i className="fas fa-arrow-left"></i>
              Prev
            </span>
          </a>
          <a href="/manufacturing-industry" className="back" aria-label="Back to Manufacturing industry page">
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
    </div>
    </WebsiteLayout>
  );
}
