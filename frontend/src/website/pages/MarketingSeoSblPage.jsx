import WebsiteLayout from "../WebsiteLayout.jsx";

export default function MarketingSeoSblPage() {
  return (
    <WebsiteLayout
      title="SBL Foods | SEO & Website Development | Lumos"
      description="Case study details for SBL Foods by Lumos. Discover how we built and scaled this project with custom branding, marketing, and technology solutions."
      bodyClass=""
      htmlClass=""
    >
      <div className="container">
      <div className="row">
        <nav aria-label="breadcrumb" data-aos="fade-right" data-aos-duration="700" data-aos-easing="ease-out-cubic">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <a href="/industries">Industries</a>
            </li>
            <li className="breadcrumb-item">
              <a href="/fmcg-industry">FMCG</a>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              SBL Foods
            </li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic"><b>SEO & Website Development Services</b></h1>
      <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Sri Bhagya Lakshmi Foods
      </h2>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">For Sri Bhagyalakshmi Foods, we developed an integrated digital solution to strengthen the brand's online presence and improve customer engagement. The project focused on creating a modern website supported by strategic content and search engine optimisation, enabling the business to communicate its products and brand story more effectively.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">Our work included dynamic website design and development, SEO, content development, marketing collateral design, and professional photography. Each element was developed to create a consistent digital experience while presenting the brand's products, values, and capabilities in a clear and engaging manner.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">An effective digital presence is essential for food and FMCG businesses looking to improve visibility and connect with their target audience. A well-structured website, supported by quality content and SEO, helps customers discover products more easily while strengthening brand credibility and online reach.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">The project enabled SBL Foods to establish a consistent digital identity that makes it easier for customers to discover the brand, explore its products, and engage with the business online.</p>
      <div className="portfolio-images">
        <div className="row">
          <div className="col-lg-12 col-md-12 col-sm-12 col-12" data-aos="zoom-in" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <img src="/static/lumos-in/sbl-website.webp" className="img-fluid" alt="Sbl Website for Marketing Seo Sbl brand identity and marketing assets by Lumos India" loading="lazy" />
          </div>
          <div className="col-lg-12 col-md-12 col-sm-12 col-12">
            <div className="portfolio-row-image" data-aos="fade-up" data-aos-delay="150" data-aos-duration="900" data-aos-easing="ease-out-cubic">
              <img src="/static/lumos-in/sbl-broucher.webp" className="img-fluid" alt="Sbl Broucher for Marketing Seo Sbl brand identity and marketing assets by Lumos India" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
      <div className="other-portfolios" data-aos="fade-up" data-aos-delay="250" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        <a href="javascript:void(0);" className="disabled">
          <span className="prev">
            <i className="fas fa-arrow-left"></i>
            Prev
          </span>
        </a>
        <a href="/fmcg-industry" className="back" aria-label="Back to FMCG industry page">
          <span></span>
          <span></span>
        </a>
        <a href="/kelsi">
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
