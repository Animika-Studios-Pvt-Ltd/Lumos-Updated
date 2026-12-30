import WebsiteLayout from "../WebsiteLayout.jsx";

export default function SeoCampaignUnishirePage() {
  return (
    <WebsiteLayout
      title="Unishire | Search Engine Marketing & Lead Generation | Lumos"
      description="Lumos | Unishire. Discover how Lumos, a division of Animika Studios, helps brands unlock growth through full-funnel marketing, creative design, and business strategy."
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
            <li className="breadcrumb-item active" aria-current="page">Unishire</li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic"><b>Search Engine Marketing & Lead Generation Services</b></h1>
      <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Unishire
      </h2>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">For Unishire, we executed targeted search engine marketing and lead generation initiatives aimed at improving online visibility and reaching relevant audiences. The project focused on creating a stronger digital presence for the brand while supporting its customer acquisition and business development objectives.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">The campaign was built around strategic search advertising and audience-focused digital communication. By aligning campaign messaging with relevant search intent, the initiative aimed to connect Unishire with potential customers who were actively exploring property-related opportunities and solutions.</p>
      <div className="portfolio-images">
        <div className="row">
          <div className="col-lg-12 col-md-12 col-sm-12" data-aos="zoom-in" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <img src="/static/lumos-in/unishire-1.webp" className="img-fluid" alt="Unishire 1 for Seo Campaign Unishire brand identity and marketing assets by Lumos India" loading="lazy" />
          </div>
          <div className="col-lg-12 col-md-12 col-sm-12" data-aos="fade-up" data-aos-delay="150" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <div className="portfolio-row-image">
              <img src="/static/lumos-in/unishire-2.webp" className="img-fluid" alt="Unishire 2 for Seo Campaign Unishire brand identity and marketing assets by Lumos India" loading="lazy" />
            </div>
          </div>
          <div className="col-lg-12 col-md-12 col-sm-12" data-aos="fade-up" data-aos-delay="300" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <div className="portfolio-row-image">
              <img src="/static/lumos-in/unishire-3.webp" className="img-fluid" alt="Unishire 3 for Seo Campaign Unishire brand identity and marketing assets by Lumos India" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
      <div className="other-portfolios" data-aos="fade-up" data-aos-delay="200" data-aos-duration="700" data-aos-easing="ease-out-cubic">
        <a href="/website-samruddhi">
          <span className="prev">
            <i className="fas fa-arrow-left"></i>
            Prev
          </span>
        </a>
        <a href="/realestate-property-development" className="back" aria-label="Back to Real Estate industry page">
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
