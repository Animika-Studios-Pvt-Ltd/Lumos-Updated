import WebsiteLayout from "../WebsiteLayout.jsx";

export default function KelsiPage() {
  return (
    <WebsiteLayout
      title="Kelsi | Logo & Product Packaging Design | Lumos"
      description="Lumos | Kelsi. Discover how Lumos, a division of Animika Studios, helps brands unlock growth through full-funnel marketing, creative design, and business strategy."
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
              <a href="/fmcg-industry">FMCG</a>
            </li>
            <li className="breadcrumb-item active" aria-current="page">Kelsi</li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic"><b>FMCG Branding & Packaging Design Services</b></h1>
      <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Kelsi
      </h2>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">Launching a new product in the FMCG market requires a strong identity that can capture attention and create recognition in a competitive marketplace. A distinctive brand identity helps establish the personality of a product and creates a foundation for how it is presented to consumers.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">For Kelsi, the project focused on creating a brand logo and product packaging for a new FMCG product launch. The visual identity and packaging were designed to work together, creating a cohesive brand experience and helping the product establish a clear presence in the market.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">By bringing together brand identity and packaging design, the project demonstrates how thoughtful visual communication can help new consumer products create recognition, stand out at the point of purchase, and build a strong foundation for future brand growth.</p>
      <div className="portfolio-images">
        <div className="row">
          <div className="col-lg-12 col-md-12 col-sm-12">
            <img src="/static/lumos-in/kelsi-1.webp" className="img-fluid" alt="Kelsi 1 brand identity and marketing assets by Lumos India" loading="lazy" data-aos="fade-up" data-aos-duration="1000" data-aos-easing="ease-out-cubic" />
          </div>
          <div className="col-lg-12 col-md-12 col-sm-12">
            <div className="portfolio-row-image">
              <img src="/static/lumos-in/kelsi-2.webp" className="img-fluid" alt="Kelsi 2 brand identity and marketing assets by Lumos India" loading="lazy" data-aos="zoom-in" data-aos-delay="150" data-aos-duration="1000" data-aos-easing="ease-out-cubic" />
            </div>
          </div>
        </div>
      </div>
      <div className="other-portfolios" data-aos="fade-up" data-aos-delay="200" data-aos-duration="700" data-aos-easing="ease-out-cubic">
        <a href="/marketing-seo-sbl">
          <span className="prev">
            <i className="fas fa-arrow-left"></i>
            Prev
          </span>
        </a>
        <a href="/fmcg-industry" className="back" aria-label="Back to FMCG industry page">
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
