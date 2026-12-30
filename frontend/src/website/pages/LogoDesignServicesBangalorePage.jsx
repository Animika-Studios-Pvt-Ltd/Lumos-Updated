import WebsiteLayout from "../WebsiteLayout.jsx";

export default function LogoDesignServicesBangalorePage() {
  return (
    <WebsiteLayout
      title="Sita | Lumos"
      description="Lumos is a creative branding and digital marketing agency in Banaglore offering brand identity, logo design, websites, SEO, social media marketing and advertising."
      bodyClass=""
      htmlClass=""
    >
      <div className="container">
      <div className="row">
        <nav aria-label="breadcrumb" data-aos="fade-down" data-aos-duration="700">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><a href="/industries">Industries</a></li>
            <li className="breadcrumb-item"><a href="/thought-leadership-industry">Thought Leadership</a></li>
            <li className="breadcrumb-item active" aria-current="page">Sita</li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800"><b>Logo Design, Website & Stationery Services</b></h1>
      <h2 data-aos="fade-up" data-aos-duration="800">Sita</h2>
      
      <div className="portfolio-images">
      </div>
      <div className="other-portfolios" data-aos="fade-up" data-aos-delay="300">
        <a href="javascript:void(0);" className="disabled">
          <span className="prev"><i className="fas fa-arrow-left"></i> Prev</span>
        </a>
        <a href="/thought-leadership-industry" className="back" aria-label="Back to Thought Leadership industry page"><span></span><span></span></a>
        <a href="/seo-social-media-services">
          <span className="next">Next <i className="fas fa-arrow-right"></i></span>
        </a>
      </div>
    </div>
    </WebsiteLayout>
  );
}
