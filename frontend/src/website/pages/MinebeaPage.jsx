import WebsiteLayout from "../WebsiteLayout.jsx";

export default function MinebeaPage() {
  return (
    <WebsiteLayout
      title="Minebea | Corporate Brochure Design | Lumos"
      description="Lumos | Minebea. Discover how Lumos, a division of Animika Studios, helps brands unlock growth through full-funnel marketing, creative design, and business strategy."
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
            <li className="breadcrumb-item active" aria-current="page">Minebea</li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic"><b>Corporate Brochure Design Services</b></h1>
      <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Minebea
      </h2>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">For Minebea, we developed a professional corporate brochure designed to communicate the company's expertise in industrial weighing and inspection technologies. The objective was to create a well-structured marketing document that clearly presented the organisation's capabilities, products, and commitment to quality for customers, partners, and other stakeholders.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">The brochure was carefully designed to align with Minebea's global brand standards while ensuring clarity, consistency, and visual appeal. Through a balanced combination of informative content, professional layouts, and engaging visuals, the brochure effectively showcased the company's technical strengths and industry expertise.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">A well-designed corporate brochure serves as an important communication tool for manufacturing and industrial businesses. It helps organisations present complex products and services in a clear, organised, and professional manner while supporting marketing, business development, exhibitions, and customer engagement initiatives.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">The completed brochure provided Minebea with a polished marketing asset that strengthens brand communication, enhances professional presentation, and supports meaningful business interactions across multiple industry touchpoints.</p>
      <div className="portfolio-images">
        <div className="estate-img">
          <img alt="Minebea brand identity and marketing assets by Lumos India" src="/static/lumos-in/minebea.webp" className="img-fluid" data-aos="zoom-in" data-aos-delay="200" data-aos-duration="1000" data-aos-easing="ease-out-cubic" />
        </div>
      </div>
      <div className="other-portfolios" data-aos="fade-up" data-aos-delay="300" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        <a href="/marketing-indus">
          <span className="prev">
            <i className="fas fa-arrow-left"></i>
            Prev
          </span>
        </a>
        <a href="/manufacturing-industry" className="back" aria-label="Back to Manufacturing industry page">
          <span></span>
          <span></span>
        </a>
        <a href="/prominent">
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
