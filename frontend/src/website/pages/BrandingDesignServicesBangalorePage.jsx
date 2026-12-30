import WebsiteLayout from "../WebsiteLayout.jsx";

export default function BrandingDesignServicesBangalorePage() {
  return (
    <WebsiteLayout
      title="Avantis | Lumos"
      description="Lumos is a creative branding and digital marketing agency in Banaglore offering brand identity, logo design, websites, SEO, social media marketing and advertising."
      bodyClass=""
      htmlClass=""
    >
      <div className="container">
      <div className="row">
        <nav aria-label="breadcrumb" data-aos="fade-down" data-aos-duration="700">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><a href="/industries">Industries</a></li>
            <li className="breadcrumb-item"><a href="/healthcare-industry">Healthcare</a></li>
            <li className="breadcrumb-item active" aria-current="page">Avantis</li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800"><b>Healthcare Branding & Marketing Collateral Design</b></h1>
      <h2 data-aos="fade-up" data-aos-duration="800">Avantis</h2>
      
      <div className="portfolio-images">
      </div>
      <div className="other-portfolios" data-aos="fade-up" data-aos-delay="300">
        <a href="/socialmedia-joshi">
          <span className="prev"><i className="fas fa-arrow-left"></i> Prev</span>
        </a>
        <a href="/healthcare-industry" className="back" aria-label="Back to Healthcare industry page"><span></span><span></span></a>
        <a href="/marketing-collateral-design-services">
          <span className="next">Next <i className="fas fa-arrow-right"></i></span>
        </a>
      </div>
    </div>
    </WebsiteLayout>
  );
}
