import WebsiteLayout from "../WebsiteLayout.jsx";

export default function WebsiteShobhaPage() {
  return (
    <WebsiteLayout
      title="Dr. Shobha Venkat | Logo Design & Website Development | Lumos"
      description="Case study details for Dr. Shobha Venkat by Lumos. Discover how we built and scaled this project with custom branding, marketing, and technology solutions."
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
              Dr. Shobha Venkat
            </li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic"><b>Logo Design & Dynamic Website Development Services</b></h1>
      <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Dr. Shobha Venkat
      </h2>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">For Dr. Shobha Venkat, we developed a distinctive visual identity and dynamic website designed to create a professional and cohesive presence across key communication touchpoints. The project focused on establishing a recognisable identity that could represent her professional profile while creating an accessible digital platform for visitors.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">Our work included <a href="/packaging-design-bbs">logo design and stationery design</a>, which helped create a consistent visual language for professional communication. The branding elements were developed to provide a clear and polished identity that could be carried across different materials and interactions.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">The <a href="/website-em">dynamic website</a> was designed to serve as an engaging digital extension of the professional identity. With structured information and a user-friendly interface, the platform made it easier for visitors to explore relevant information and connect with Dr. Shobha Venkat online.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">By bringing branding and website development together, the project created a unified presence across both offline and digital communication. The result was a professional platform that supports clear communication while providing a strong foundation for an evolving digital presence.</p>
      <div className="portfolio-images">
        <div className="row">
          <div className="col-lg-12 col-md-12 col-sm-12 col-12" data-aos="zoom-in" data-aos-delay="150" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <img src="/static/lumos-in/sobha-venkat-website.webp" className="img-fluid" alt="Sobha Venkat Website for Website Shobha brand identity and marketing assets by Lumos India" loading="lazy" />
          </div>
        </div>
      </div>
      <div className="other-portfolios" data-aos="fade-up" data-aos-delay="200" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        <a href="/branding-printing-brains">
          <span className="prev">
            <i className="fas fa-arrow-left"></i>
            Prev
          </span>
        </a>
        <a href="/healthcare-industry" className="back" aria-label="Back to Healthcare industry page">
          <span></span>
          <span></span>
        </a>
        <a href="/socialmedia-joshi">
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
