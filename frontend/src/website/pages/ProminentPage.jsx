import WebsiteLayout from "../WebsiteLayout.jsx";

export default function ProminentPage() {
  return (
    <WebsiteLayout
      title="Prominent | Marketing Collateral Design | Lumos"
      description="Lumos | Prominent. Discover how Lumos, a division of Animika Studios, helps brands unlock growth through full-funnel marketing, creative design, and business strategy."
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
              Prominent
            </li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1><b>Marketing Collateral Design Services</b></h1>
      <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Prominent
      </h2>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">For Prominent, we developed professionally designed marketing collaterals for a global leader in fluid handling and water treatment technology. The project focused on creating clear and visually engaging communication materials that could effectively present the company's products, solutions, and key messages while maintaining a strong and consistent brand presence.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">The collateral designs were created to support Prominent's marketing and sales communication across different business touchpoints. By combining structured information, purposeful layouts, and brand-aligned visual elements, the materials helped make complex offerings easier to communicate while strengthening the overall quality and consistency of the company's promotional communication.</p>
      <div className="portfolio-images">
        <div className="row g-4">
          <div className="col-12">
            <img alt="Prominent 1 brand identity and marketing assets by Lumos India" src="/static/lumos-in/prominent-1.webp" className="img-fluid" data-aos="fade-up" data-aos-delay="150" data-aos-duration="1000" data-aos-easing="ease-out-cubic" />
          </div>
          <div className="col-md-6 col-12" data-aos="zoom-in" data-aos-delay="100" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <img alt="Prominent 2 brand identity and marketing assets by Lumos India" src="/static/lumos-in/prominent-2.webp" className="img-fluid" />
          </div>
          <div className="col-md-6 col-12" data-aos="zoom-in" data-aos-delay="250" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <img alt="Prominent 3 brand identity and marketing assets by Lumos India" src="/static/lumos-in/prominent-3.webp" className="img-fluid" />
          </div>
        </div>
      </div>
      <div className="other-portfolios" data-aos="fade-up" data-aos-delay="200" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        <a href="/minebea">
          <span className="prev">
            <i className="fas fa-arrow-left"></i>
            Prev
          </span>
        </a>
        <a href="/manufacturing-industry" className="back" aria-label="Back to Manufacturing">
          <span></span>
          <span></span>
        </a>
        <a href="/sripaving">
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
