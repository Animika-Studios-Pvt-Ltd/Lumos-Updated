import WebsiteLayout from "../WebsiteLayout.jsx";

export default function WebsiteLogoDevelopmentBangalorePage() {
  return (
    <WebsiteLayout
      title="ESD Management | Lumos"
      description="Lumos is a creative branding and digital marketing agency in Banaglore offering brand identity, logo design, websites, SEO, social media marketing and advertising."
      bodyClass=""
      htmlClass=""
    >
      <div className="container">
      <div className="row">
        <nav aria-label="breadcrumb" data-aos="fade-down" data-aos-duration="700">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><a href="/industries">Industries</a></li>
            <li className="breadcrumb-item"><a href="/education-industry">Education</a></li>
            <li className="breadcrumb-item active" aria-current="page">ESD Management</li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800"><b>Logo Design, Website & Stationery Services</b></h1>
      <h2 data-aos="fade-up" data-aos-duration="800">ESD Management</h2>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">
        LUMOS partnered with ESD Management, a specialized organization focused on Electrostatic Discharge (ESD) control, management, consulting, training and testing for critical manufacturing environments. The engagement focused on translating a highly technical and specialized proposition into a clear, credible and cohesive brand presence. LUMOS brought together strategic brand thinking, visual identity, digital experience and corporate communication to create a professional platform that communicates ESD Management’s technical expertise and capabilities with clarity and confidence.
      </p>
      
      <p data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic"><b>Logo Design</b></p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">
        Developed a distinctive visual identity that reflects the precision, technology and specialized expertise inherent to ESD Management’s domain. The logo establishes a strong and professional brand signature designed for recognition across technical, corporate and industry-facing touchpoints.
      </p>
      
      <p data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic"><b>Website Design</b></p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">
        Created a structured digital experience that simplifies complex ESD solutions, consulting, training, audit and testing capabilities for diverse industry audiences. The website architecture brings technical expertise and service offerings together in a clear, intuitive and credible manner.
      </p>
      
      <p data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic"><b>Stationery Design</b></p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">
        Extended the brand identity into a cohesive corporate stationery system that reinforces professionalism and consistency. Every communication touchpoint was aligned to create a unified brand experience across business and client interactions.
      </p>
      <div className="portfolio-images">
      </div>
      <div className="other-portfolios" data-aos="fade-up" data-aos-delay="300">
        <a href="/branding-website-brochure-designs-for-ysa">
          <span className="prev"><i className="fas fa-arrow-left"></i> Prev</span>
        </a>
        <a href="/education-industry" className="back" aria-label="Back to Education industry page"><span></span><span></span></a>
        <a href="javascript:void(0);" className="disabled">
          <span className="next">Next <i className="fas fa-arrow-right"></i></span>
        </a>
      </div>
    </div>
    </WebsiteLayout>
  );
}
