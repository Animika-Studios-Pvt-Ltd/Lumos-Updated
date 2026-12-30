import WebsiteLayout from "../WebsiteLayout.jsx";

export default function ThoughtLeadershipIndustryPage() {
  return (
    <WebsiteLayout
      title="Lumos | Thought Leadership"
      description="Explore Lumos branding, marketing, and business strategy solutions for Thought Leadership. Over two decades of delivering creative, technology, and branding excellence."
      bodyClass=""
      htmlClass=""
    >
      <div className="container">
      <div className="row">
        <nav aria-label="breadcrumb" data-aos="fade-down" data-aos-duration="700" data-aos-easing="ease-out-cubic">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <a href="/">Home</a>
            </li>
            <li className="breadcrumb-item">
              <a href="/industries">Industries</a>
            </li>
            <li className="breadcrumb-item active" aria-current="page">Thought Leadership</li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="industries-section">
      <div className="container">
        <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
          Thought Leadership
        </h1>
         
        <div className="row">
          <div className="col-lg-4 col-md-4 col-sm-6 col-12" data-aos="fade-up" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <a href="/logo-design-services-bangalore" className="industries-section-card">
              <img src="/static/lumos-in/plain-image.webp" className="img-fluid" alt="Sita for Thought Leadership Industry solutions and brand development - Lumos India" />
              <span className="industries-section-arrow-bg">
                <img src="/static/lumos-in/bg.webp" className="img-fluid" alt="Thought Leadership Industry section background banner - Lumos India" />
                <i className="fas fa-arrow-right"></i>
                <p>
                    Logo, Website, Stationery
                  </p>
              </span>
            </a>
          </div>
          <div className="col-lg-4 col-md-4 col-sm-6 col-12" data-aos="fade-up" data-aos-delay="100" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <a href="/seo-social-media-services" className="industries-section-card">
              <img src="/static/lumos-in/plain-image.webp" className="img-fluid" alt="Langshott for Thought Leadership Industry solutions and brand development - Lumos India" />
              <span className="industries-section-arrow-bg">
                <img src="/static/lumos-in/bg.webp" className="img-fluid" alt="Thought Leadership Industry section background banner - Lumos India" />
                <i className="fas fa-arrow-right"></i>
                <p>
                    Website, SEO, Publications, Social Media Management/Campaigns
                  </p>
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
    </WebsiteLayout>
  );
}
