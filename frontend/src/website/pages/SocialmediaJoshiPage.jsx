import WebsiteLayout from "../WebsiteLayout.jsx";

export default function SocialmediaJoshiPage() {
  return (
    <WebsiteLayout
      title="Dr. Joshi's | Content & Digital Marketing | Lumos"
      description="Lumos | Joshi Urology & Andrology Center. Discover how Lumos, a division of Animika Studios, helps brands unlock growth through full-funnel marketing, creative design, and business strategy."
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
              <a href="/healthcare-industry">Healthcare</a>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Dr. Joshi's Urology & Andrology Center
            </li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic"><b>Brand Identity & Dynamic Website Development Services</b></h1>
      <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">Dr. Joshi's Urology & Andrology Center</h2>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">For Dr. Joshi's Urology & Andrology Center, we developed a cohesive brand identity and dynamic website designed to create a professional and trustworthy digital presence for the healthcare practice. The project focused on presenting the centre's expertise in a clear and approachable manner while establishing a consistent visual identity across its communication.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">The branding work included logo design and stationery design, creating a distinctive identity for the centre's professional and patient-facing communication. The visual elements were developed to maintain consistency across business materials while supporting a credible and recognisable healthcare brand.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">Alongside the branding, we designed and developed a dynamic website that provides an accessible platform for visitors to learn about the centre, its services, and areas of expertise. The website was structured with a focus on clear information, intuitive navigation, and a user-friendly digital experience.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">Together, the brand identity and website created a unified presence for Dr. Joshi's Urology & Andrology Center, helping the practice communicate its expertise professionally while making essential information easier for prospective patients to access online.</p>
      <div className="portfolio-images">
      <div className="row">
          <div className="col-lg-12 col-md-12 col-sm-12 col-12" data-aos="zoom-in" data-aos-delay="200" data-aos-duration="1000" data-aos-easing="ease-out-cubic">
            <img src="/static/lumos-in/joshi-1.webp" className="img-fluid" alt="Joshi 1 for Socialmedia Joshi brand identity and marketing assets by Lumos India: Urology and Andrology Center website design and digital marketing services" loading="lazy" />
          </div>
        </div>
      </div>
      <div className="other-portfolios" data-aos="fade-up" data-aos-delay="300" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        <a href="/website-shobha">
          <span className="prev">
            <i className="fas fa-arrow-left"></i>
            Prev
          </span>
        </a>
        <a href="/healthcare-industry" className="back" aria-label="Back to Healthcare industry page">
          <span></span>
          <span></span>
        </a>
        <a href="/branding-lakshmi-ivf">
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
