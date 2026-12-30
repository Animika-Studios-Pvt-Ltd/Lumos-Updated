import WebsiteLayout from "../WebsiteLayout.jsx";

export default function InformationTechnologyIndustryPage() {
  return (
    <WebsiteLayout
      title="Information Technology Industry | Lumos"
      description="Explore Lumos branding, marketing, and business strategy solutions for the information technology industry. Over two decades of delivering creative, technology, and branding excellence."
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
            <li className="breadcrumb-item active" aria-current="page">
              IT / ITES
            </li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="industries-section">
      <div className="container">
        <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
          IT / ITES
        </h1>
         
                <p>The Information Technology industry is constantly evolving, with businesses relying on digital platforms, technology, and connected experiences to operate, communicate, and grow. In this environment, a strong digital presence helps technology companies present their expertise, solutions, capabilities, and value proposition clearly to their target audiences.</p>

        <p>Technology businesses often work with complex products, services, and solutions that need to be communicated in a simple and engaging manner. A well-structured digital experience can help translate technical expertise into clear communication, making it easier for potential customers, partners, and stakeholders to understand the value a business offers.</p>

        <p>The project showcased below reflect how technology-focused businesses can use digital experiences, clear communication, and strategic brand presence to strengthen visibility and support business growth. By combining business understanding with creative and technology expertise, complex offerings can be presented through simple, engaging, and effective experiences.</p>
        <div className="row">
          <div className="col-lg-4 col-md-4 col-sm-6 col-12" data-aos="zoom-in" data-aos-delay="150" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <a href="/website-em" className="industries-section-card">
              <img src="/static/lumos-in/engineersmind.webp" className="img-fluid" alt="Engineersmind for Information Technology Industry industry solutions and brand development - Lumos India" />
              <span className="industries-section-arrow-bg">
                <img src="/static/lumos-in/bg.webp" className="img-fluid" alt="Information Technology Industry section background banner - Lumos India" />
                <i className="fas fa-arrow-right"></i>
                <p>
                    Customized website design and development, content
                    enablement, CMS to deliver impactful experiences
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
