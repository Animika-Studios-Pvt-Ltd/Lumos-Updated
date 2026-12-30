import WebsiteLayout from "../WebsiteLayout.jsx";

export default function LterrePage() {
  return (
    <WebsiteLayout
      title="L'terre | Brand Identity & Logo Design | Lumos"
      description="Lumos | L'terre. Discover how Lumos, a division of Animika Studios, helps brands unlock growth through full-funnel marketing, creative design, and business strategy."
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
              <a href="/architecture-industry">Architecture</a>
            </li>
            <li className="breadcrumb-item active" aria-current="page">Lterre</li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic"><b>Brand Identity & Logo Design Services</b></h1>
      <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        L'terre
      </h2>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">L'Terre required a brand identity that reflected its expertise as an integrated building solutions provider while establishing a strong and professional presence in the market. The objective was to create a visual identity that aligned with the company's vision and communicated trust, reliability, and technical excellence.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">The project included the creation of a distinctive logo, a cohesive brand identity system, and professionally designed business stationery. Each element was developed to ensure consistency across everyday business interactions while reinforcing the company's corporate image.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">The visual identity was designed to create a clean, modern, and memorable representation of the brand. A consistent identity across stationery and communication materials enables L'Terre to present itself professionally to clients, partners, and stakeholders while supporting long-term brand recognition.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">The completed branding system provides L'Terre with a strong visual foundation that reflects its expertise, strengthens its professional image, and supports consistent communication as the business continues to grow.</p>
      <div className="portfolio-images">
        <div className="other-portfolios" data-aos="fade-up" data-aos-delay="200" data-aos-duration="900" data-aos-easing="ease-out-cubic">
          <a href="/website-iria">
            <span className="prev">
              <i className="fas fa-arrow-left"></i>
              Prev
            </span>
          </a>
          <a href="/architecture-industry" className="back" aria-label="Back to Architecture industry page">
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
