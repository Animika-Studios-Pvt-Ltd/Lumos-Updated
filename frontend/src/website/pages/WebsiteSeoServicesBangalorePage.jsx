import WebsiteLayout from "../WebsiteLayout.jsx";

export default function WebsiteSeoServicesBangalorePage() {
  return (
    <WebsiteLayout
      title="Audio Planet | Lumos"
      description="Lumos is a creative branding and digital marketing agency in Banaglore offering brand identity, logo design, websites, SEO, social media marketing and advertising."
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
            <a href="/fashion-and-lifestyle-industry">Fashion and Lifestyle</a>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            Audio Planet
          </li>
        </ol>
      </nav>
    </div>
  </div>
  <div className="container portfolio-section">
    <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
      <b>Website Design, Logo & SEO Services</b>
    </h1>
    <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
      Audio Planet
    </h2>

    <div className="portfolio-content" data-aos="fade-up" data-aos-duration="800" data-aos-delay="100">
      <p>
        LUMOS partnered with AUDIO PLANET, a premium Hi-Fi audio and sound
        solutions provider to build a sophisticated brand and digital presence
        that reflects the precision, performance and immersive experience of
        high-fidelity sound. The engagement brought together strategic brand
        thinking, refined visual design and search-led digital communication
        to position the business as a credible destination for discerning
        audio enthusiasts and customers seeking exceptional sound experiences.
      </p>

      <p className="mb-0"><b>Website Design</b></p>
      <p>
        Designed a premium, intuitive digital experience that showcases the
        brand’s audio expertise, product portfolio and bespoke sound solutions.
        The website brings together aesthetics, functionality and user
        experience to mirror the quality and sophistication of the listening
        experience.
      </p>

      <p className="mb-0"><b>Logo Design</b></p>
      <p>
        Developed a distinctive identity that captures the precision,
        technology and refined character of high-fidelity audio.<br />
        The visual language was crafted to establish a premium and memorable
        presence across digital and offline touchpoints.
      </p>

      <p className="mb-0"><b>SEO Services</b></p>
      <p>
        Built a search-focused content and optimization strategy to strengthen
        online visibility across relevant audio, Hi-Fi and sound-system
        searches. The approach connects search intent with the brand’s
        expertise, helping attract qualified audiences actively seeking
        premium audio solutions.
      </p>
    </div>

    <div className="portfolio-images">
    </div>
    <div className="other-portfolios" data-aos="fade-up" data-aos-delay="300" data-aos-duration="700" data-aos-easing="ease-out-cubic">
      <a href="/advertising-madhusilks">
        <span className="prev">
          <i className="fas fa-arrow-left"></i>
          Prev
        </span>
      </a>
      <a href="/fashion-and-lifestyle-industry" className="back" aria-label="Back to Fashion and Lifestyle industry page">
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
