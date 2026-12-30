import WebsiteLayout from "../WebsiteLayout.jsx";

export default function PackagingBrandingServicesBangalorePage() {
  return (
    <WebsiteLayout
      title="Subhashree Ayurveda | Lumos"
      description="Lumos is a creative branding and digital marketing agency in Banaglore offering brand identity, logo design, websites, SEO, social media marketing and advertising."
      bodyClass=""
      htmlClass=""
    >
      <div className="container">
      <div className="row">
        <nav aria-label="breadcrumb" data-aos="fade-down" data-aos-duration="700">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><a href="/industries">Industries</a></li>
            <li className="breadcrumb-item"><a href="/fmcg-industry">FMCG</a></li>
            <li className="breadcrumb-item active" aria-current="page">Subhashree Ayurveda</li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800"><b>Packaging Design, Logo & Brand Identity Services</b></h1>
      <h2 data-aos="fade-up" data-aos-duration="800">Subhashree Ayurveda</h2>

      <div className="portfolio-content" data-aos="fade-up" data-aos-duration="800" data-aos-delay="100">
        <p>
          LUMOS partnered with this leading wellness and FMCG brand to translate its connection with Ayurveda, organic wellness and traditional Indian knowledge into a distinctive contemporary brand experience. The engagement focused on creating a cohesive identity and packaging language that honors the authenticity of traditional remedies while making the brand relevant, recognizable and appealing to today’s conscious consumers.
        </p>

        <p className="mb-0"><b>Packaging Design</b></p>
        <p>
          Created a distinctive packaging system that communicates the natural, authentic and heritage-led character of the brand across its product portfolio.<br />
          The design balances traditional Ayurvedic cues with contemporary aesthetics to build shelf appeal, recognition and consumer trust.
        </p>

        <p className="mb-0"><b>Logo Design</b></p>
        <p>
          Developed a memorable logo rooted in the brand’s wellness philosophy and connection with traditional Indian knowledge. The identity was designed to convey authenticity, naturality and trust while providing a strong foundation for brand recognition.
        </p>

        <p className="mb-0"><b>Brand Identity Services</b></p>
        <p>
          Shaped a cohesive visual and communication identity that brings consistency across products, packaging and brand touchpoints.
        </p>
        
        <p>
          LUMOS aligned the brand’s heritage, values and contemporary market aspirations into a distinctive identity designed for long-term growth.
        </p>
      </div>
      
      <div className="portfolio-images">
      </div>
      <div className="other-portfolios" data-aos="fade-up" data-aos-delay="300">
        <a href="/kelsi">
          <span className="prev"><i className="fas fa-arrow-left"></i> Prev</span>
        </a>
        <a href="/fmcg-industry" className="back" aria-label="Back to FMCG industry page"><span></span><span></span></a>
        <a href="javascript:void(0);" className="disabled">
          <span className="next">Next <i className="fas fa-arrow-right"></i></span>
        </a>
      </div>
    </div>
    </WebsiteLayout>
  );
}
