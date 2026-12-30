import WebsiteLayout from "../WebsiteLayout.jsx";

export default function WebsiteAndBrochureDesignPage() {
  return (
    <WebsiteLayout
      title="Niranthara | Lumos"
      description="Lumos is a creative branding and digital marketing agency in Banaglore offering brand identity, logo design, websites, SEO, social media marketing and advertising."
      bodyClass=""
      htmlClass=""
    >
      <div className="container">
    <div className="row">
      <nav aria-label="breadcrumb" data-aos="fade-down" data-aos-duration="700">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><a href="/industries">Industries</a></li>
          <li className="breadcrumb-item"><a href="/research-and-development-industry">R & D</a></li>
          <li className="breadcrumb-item active" aria-current="page">Niranthara</li>
        </ol>
      </nav>
    </div>
  </div>
  <div className="container portfolio-section">
    <h1 data-aos="fade-up" data-aos-duration="800"><b>Website, Brochure & Marketing Collateral Services</b></h1>
    <h2 data-aos="fade-up" data-aos-duration="800">Niranthara</h2>
    <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">
      For Niranthara, a specialist in comprehensive turnkey project solutions, LUMOS created a cohesive digital and
      print communication ecosystem that translates its expertise, execution capabilities and commitment to excellence
      into a strong professional brand presence. The communication was designed to present complex project capabilities
      with clarity, credibility and a contemporary B2B visual language.
    </p>

    <p data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic"><b>Website Design & Development</b></p>
    <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">
      LUMOS designed a professional, intuitive website that communicates Niranthara’s turnkey project expertise,
      capabilities and value proposition with clarity. The digital experience was structured to build credibility,
      simplify complex offerings and create a strong platform for business engagement.
    </p>

    <p data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic"><b>Website Content Development</b></p>
    <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">
      Strategic content was crafted to articulate Niranthara’s end-to-end project capabilities in a clear and
      business-focused manner. The messaging brings together expertise, innovation, execution and reliability to
      strengthen the brand’s professional positioning.
    </p>

    <p data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic"><b>Brochure Design</b></p>
    <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">
      LUMOS developed a premium corporate brochure that brings Niranthara’s comprehensive project solutions and
      capabilities together in a compelling visual narrative. The design balances technical information with strong
      visual storytelling to create an effective business-development and sales tool.
    </p>

    <p data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic"><b>Corporate Communication</b></p>
    <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">
      The visual and content language was developed to present Niranthara as a dependable partner capable of
      transforming complex project visions into operational realities. Consistent messaging and design across digital
      and print touchpoints reinforce professionalism, expertise and execution excellence.
    </p>

    <p data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic"><b>Brand & Marketing Collateral</b></p>
    <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">
      Supporting communication assets were designed to extend the Niranthara brand consistently across client
      presentations and business-development touchpoints. Every element was aligned to create a cohesive, credible and
      contemporary B2B brand experience.
    </p>

    <div className="portfolio-images">
    </div>
    <div className="other-portfolios" data-aos="fade-up" data-aos-delay="300">
      <a href="/website-complus">
        <span className="prev"><i className="fas fa-arrow-left"></i> Prev</span>
      </a>
      <a href="/research-and-development-industry" className="back" aria-label="Back to R & D industry page"><span></span><span></span></a>
      <a href="/video-production-company-bangalore">
        <span className="next">Next <i className="fas fa-arrow-right"></i></span>
      </a>
    </div>
  </div>
    </WebsiteLayout>
  );
}
