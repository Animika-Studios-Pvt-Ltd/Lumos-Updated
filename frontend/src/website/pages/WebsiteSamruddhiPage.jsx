import WebsiteLayout from "../WebsiteLayout.jsx";

export default function WebsiteSamruddhiPage() {
  return (
    <WebsiteLayout
      title="Samruddhi Reality | Website Design & Development | Lumos"
      description="Case study details for Samruddhi Reality by Lumos. Discover how we built and scaled this project with custom branding, marketing, and technology solutions."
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
              <a href="/realestate-property-development">Real Estate</a>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Samruddhi Reality
            </li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic"><b>Dynamic Website Design & Development Services</b></h1>
      <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Samruddhi Reality
      </h2>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">For Samruddhi Reality, we designed and developed a dynamic website to create a smooth and accessible digital experience for visitors exploring the company's business and offerings. The project focused on building a professional online platform that could support clear communication while strengthening the brand's presence in the digital space.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">The website was developed with attention to responsive functionality, structured navigation, and ease of use across different devices. A well-organised digital experience helped visitors access relevant information more efficiently while maintaining a professional representation of the brand.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">Ongoing website maintenance formed an important part of the engagement, helping support the platform's performance and functionality over time. The flexible structure also enabled efficient content management as the company's communication requirements evolved.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">The completed website gave Samruddhi Reality a dependable digital platform for presenting its business online. With a combination of thoughtful design, responsive development, and continued maintenance, the platform supports effective communication and provides a strong base for the brand's growing digital presence.</p>
      <div className="portfolio-images">
        <div className="row">
          <div className="col-lg-12 col-md-12 col-sm-12" data-aos="zoom-in" data-aos-delay="200" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <img src="/static/lumos-in/samruddhi-realty-website.webp" className="img-fluid" alt="Samruddhi Realty Website for Website Samruddhi brand identity and marketing assets by Lumos India" loading="lazy" />
          </div>
        </div>
      </div>
      <div className="other-portfolios" data-aos="fade-up" data-aos-delay="300" data-aos-duration="700" data-aos-easing="ease-out-cubic">
        <a href="/website-divyashree">
          <span className="prev">
            <i className="fas fa-arrow-left"></i>
            Prev
          </span>
        </a>
        <a href="/realestate-property-development" className="back" aria-label="Back to Real Estate industry page">
          <span></span>
          <span></span>
        </a>
        <a href="/seo-campaign-unishire">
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
