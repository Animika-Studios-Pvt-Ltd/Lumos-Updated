import WebsiteLayout from "../WebsiteLayout.jsx";

export default function VidyanjaliWebsitePage() {
  return (
    <WebsiteLayout
      title="Vidyanjali | Educational Website Design & Development | Lumos"
      description="Lumos | Thought Leadership. Discover how Lumos, a division of Animika Studios, helps brands unlock growth through full-funnel marketing, creative design, and business strategy."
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
              <a href="/education-industry">Education</a>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Vidyanjali
            </li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic"><b>Educational Website Design & Development Services</b></h1>
      <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Vidyanjali
      </h2>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">For Vidyanjali, we designed and developed a dynamic website to create a more engaging and accessible digital presence for the educational institution. The project focused on making important information easier to access while providing a platform that could effectively represent the institution's activities, achievements, and communication.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">The website incorporated interactive modules that enabled the institution to manage and publish content such as updates, announcements, and important information. A dedicated photo gallery was also developed to showcase institutional events, activities, and achievements through an engaging visual format.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">For educational institutions, a well-structured website serves as an important communication channel connecting the organisation with students, parents, faculty, and other stakeholders. Easy navigation, regularly updated content, and relevant visual information can help create a more useful and engaging digital experience.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">The resulting website provides Vidyanjali with a flexible digital platform that supports ongoing communication while giving visitors a clear view of the institution and its activities.</p>
      <div className="portfolio-images">
        <div className="row">
          <div className="col-lg-12 col-md-12 col-sm-12 col-12" data-aos="zoom-in" data-aos-delay="200" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <img src="/static/lumos-in/vidyanjali.webp" className="img-fluid" alt="Vidyanjali for Vidyanjali Website brand identity and marketing assets by Lumos India" />
          </div>
        </div>
      </div>
      <div className="other-portfolios" data-aos="fade-up" data-aos-delay="300" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        <a href="javascript:void(0);" className="disabled">
          <span className="prev">
            <i className="fas fa-arrow-left"></i>
            Prev
          </span>
        </a>
        <a href="/education-industry" className="back">
          <span></span>
          <span></span>
        </a>
        <a href="/branding-website-brochure-designs-for-ysa">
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
