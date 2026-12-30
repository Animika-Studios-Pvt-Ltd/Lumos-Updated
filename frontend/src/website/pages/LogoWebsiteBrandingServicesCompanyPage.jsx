import WebsiteLayout from "../WebsiteLayout.jsx";

export default function LogoWebsiteBrandingServicesCompanyPage() {
  return (
    <WebsiteLayout
      title="Melpalani | Lumos"
      description="Lumos is a creative branding and digital marketing agency in Banaglore offering brand identity, logo design, websites, SEO, social media marketing and advertising."
      bodyClass=""
      htmlClass=""
    >
      <div className="container">
    <div className="row">
      <nav aria-label="breadcrumb" data-aos="fade-down" data-aos-duration="700">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <a href="/industries">Industries</a>
          </li>
          <li className="breadcrumb-item">
            <a href="/ngo-and-spiritual-industry">NGO & Spiritual Organisations</a>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            Melpalani
          </li>
        </ol>
      </nav>
    </div>
  </div>
  <div className="container portfolio-section">
    <h1 data-aos="fade-up" data-aos-duration="800">
      <b>Logo, Website & Brochure Design Services</b>
    </h1>
    <h2 data-aos="fade-up" data-aos-duration="800">Melpalani</h2>

    <div className="portfolio-content" data-aos="fade-up" data-aos-duration="800" data-aos-delay="100">
      <p>
        LUMOS partnered with the temple organisation to translate its
        spiritual vision, heritage and values into a cohesive and meaningful
        brand experience. Taking a strategic approach to identity and
        communication, LUMOS shaped the visual language across the logo,
        website and brochure—ensuring each touchpoint was rooted in the
        organisation’s ethos while remaining relevant and accessible to
        contemporary audiences.
      </p>
      <p>
        From defining the identity system to structuring digital and print
        experiences, LUMOS brought clarity, consistency and purpose to the
        organisation’s communications, creating a unified presence that
        strengthens its connection with devotees, visitors and the wider
        community.
      </p>

      <p className="mb-0"><b>Logo Design</b></p>
      <p>
        A distinctive visual identity developed to embody the organisation’s
        spiritual ethos, heritage and values.<br />
        Designed to create a recognisable and enduring identity across diverse
        communication touchpoints.
      </p>

      <p className="mb-0"><b>Website Design</b></p>
      <p>
        A purposeful digital experience that brings together the
        organisation’s vision, spiritual offerings, activities and information
        in a clear, accessible manner.<br />
        Structured to strengthen engagement, build trust and create a
        meaningful connection with devotees and visitors.
      </p>

      <p className="mb-0"><b>Brochure Design</b></p>
      <p>
        A thoughtfully crafted communication piece that translates the
        organisation’s story, purpose and offerings into a compelling visual
        narrative. Designed to inform, inspire and extend the brand experience
        into the physical space.
      </p>
    </div>

    <div className="portfolio-images"></div>
    <div className="other-portfolios" data-aos="fade-up" data-aos-delay="300">
      <a href="/design-development-of-sripuram">
        <span className="prev"><i className="fas fa-arrow-left"></i> Prev</span>
      </a>
      <a href="/ngo-and-spiritual-industry" className="back" aria-label="Back to NGO & Spiritual industry page"><span></span><span></span></a>
      <a href="javascript:void(0);" className="disabled">
        <span className="next">Next <i className="fas fa-arrow-right"></i></span>
      </a>
    </div>
  </div>
    </WebsiteLayout>
  );
}
