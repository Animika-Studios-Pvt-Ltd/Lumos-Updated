import WebsiteLayout from "../WebsiteLayout.jsx";

export default function DesignDevelopmentOfSripuramPage() {
  return (
    <WebsiteLayout
      title="Sripuram Golden Temple | Branding & Digital Solutions | Lumos"
      description="Lumos | Sripuram. Discover how Lumos, a division of Animika Studios, helps brands unlock growth through full-funnel marketing, creative design, and business strategy."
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
              <a href="/ngo-and-spiritual-industry">
                NGO & Spiritual Organisations
              </a>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Sripuram Golden Temple
            </li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        <b>Integrated Branding, Website Development & Digital Solutions</b>
      </h1>
      <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Sripuram Golden Temple
      </h2>
      <p data-aos="fade-up" data-aos-delay="100" data-aos-duration="900" data-aos-easing="ease-out-cubic">
        For Sripuram, we delivered a comprehensive branding, digital
        transformation, and communication solution designed to strengthen brand
        presence and operational efficiency. Our services included logo design,
        stationery design, dynamic website development, website maintenance,
        marketing collateral design, internal and external branding, printing
        services, packaging design, invitation design, diary and calendar
        design, coffee table book creation, event support, and the development
        of software solutions for inventory management, ticketing, and
        donations. This integrated approach helped create a consistent brand
        experience while enhancing both visitor engagement and organisational
        operations.
      </p>

      <div className="portfolio-images">
        <div className="row">
          <div className="col-lg-12 col-md-12 col-sm-12 col-12">
            <img src="/static/lumos-in/sripuram-website.webp" className="img-fluid" alt="Sripuram Website for Design Development Of Sripuram brand identity and marketing assets by Lumos India" loading="lazy" data-aos="fade-up" data-aos-delay="150" data-aos-duration="1000" data-aos-easing="ease-out-cubic" />
          </div>
          <div className="col-lg-12 col-md-12 col-sm-12 col-12">
            <div className="portfolio-row-image">
              <img src="/static/lumos-in/sripuram-publications.webp" className="img-fluid" alt="Sripuram Publications for Design Development Of Sripuram brand identity and marketing assets by Lumos India" loading="lazy" data-aos="zoom-in" data-aos-delay="200" data-aos-duration="1000" data-aos-easing="ease-out-cubic" />
            </div>
          </div>
        </div>
      </div>
      <div className="other-portfolios" data-aos="fade-up" data-aos-delay="250" data-aos-duration="700" data-aos-easing="ease-out-cubic">
        <a href="/kaalinga-foundation">
          <span className="prev">
            <i className="fas fa-arrow-left"></i>
            Prev
          </span>
        </a>
        <a href="/ngo-and-spiritual-industry" className="back" aria-label="Back to NGO & Spiritual Organisations industry page">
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
