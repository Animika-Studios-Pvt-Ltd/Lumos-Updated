import WebsiteLayout from "../WebsiteLayout.jsx";

export default function ResearchAndDevelopmentIndustryPage() {
  return (
    <WebsiteLayout
      title="Research & Development | Industry Expertise | Lumos"
      description="Explore Lumos branding, marketing, and business strategy solutions for the Research and Development Labs. Over two decades of delivering creative, technology, and branding excellence."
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
            <li className="breadcrumb-item active" aria-current="page">R & D</li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="industries-section">
      <div className="container">
        <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
          Research and Development
        </h1>
         
                <p>Research and development organisations work at the intersection of innovation, scientific expertise, technology, and discovery. Their work often involves complex ideas and specialised capabilities that need to be communicated clearly to customers, partners, investors, researchers, and other stakeholders.</p>

        <p>For R&D-driven businesses and initiatives, a strong digital and brand presence can help make specialised work more accessible and understandable. Clear communication, structured digital experiences, and professional visual presentation can help organisations explain their capabilities, showcase areas of research, and establish credibility within their respective fields.</p>

        <p>The projects showcased below reflect different approaches to supporting research and development organisations through branding, digital experiences, business communication, and event-focused creative solutions. Each project is shaped around the organisation's specific objectives, helping translate complex expertise and innovative work into clear and engaging brand experiences.</p>
        <div className="row">
          <div className="col-lg-4 col-md-4 col-sm-6 col-12" data-aos="fade-up" data-aos-duration="900">
            <a href="/packaging-design-bbs" className="industries-section-card">
              <img src="/static/lumos-in/bbs-home.webp" className="img-fluid" alt="Bbs Home for Research And Development Industry industry solutions and brand development - Lumos India" />
              <span className="industries-section-arrow-bg">
                <img src="/static/lumos-in/bg.webp" className="img-fluid" alt="Research And Development Industry section background banner - Lumos India" />
                <i className="fas fa-arrow-right"></i>
                <p>
                    Branding, Website design and development for Barcode
                    Biosciences, a pioneer in genomic services
                  </p>
              </span>
            </a>
          </div>
          <div className="col-lg-4 col-md-4 col-sm-6 col-12" data-aos="fade-up" data-aos-delay="300" data-aos-duration="900">
            <a href="/website-complus" className="industries-section-card">
              <img src="/static/lumos-in/complus.webp" className="img-fluid" alt="Complus for Research And Development Industry industry solutions and brand development - Lumos India" />
              <span className="industries-section-arrow-bg">
                <img src="/static/lumos-in/bg.webp" className="img-fluid" alt="Research And Development Industry section background banner - Lumos India" />
                <i className="fas fa-arrow-right"></i>
                <p>
                    Website design and development, Services and Offerings
                    Brochure, Event Stall Design
                  </p>
              </span>
            </a>
          </div>
          <div className="col-lg-4 col-md-4 col-sm-6 col-12" data-aos="fade-up" data-aos-delay="150" data-aos-duration="900">
            <a href="/website-and-brochure-design" className="industries-section-card">
              <img src="/static/lumos-in/niranthara.webp" className="img-fluid" alt="Niranthara for Research And Development Industry industry solutions and brand development - Lumos India" />
              <span className="industries-section-arrow-bg">
                <img src="/static/lumos-in/bg.webp" className="img-fluid" alt="Research And Development Industry section background banner - Lumos India" />
                <i className="fas fa-arrow-right"></i>
                <p>
                    Branding and website design for Niranthara, an R&D
                    initiative driving innovation
                  </p>
              </span>
            </a>
          </div>
          {/* 
          Extra R&D project is not shown on the live site.
          <div
            class="col-lg-4 col-md-4 col-sm-6 col-12"
            data-aos="fade-up"
            data-aos-delay="250"
            data-aos-duration="900"
          >
            <a href="video-production-company-bangalore.html" class="industries-section-card">
              <img
                src="static/lumos-in/polylavis.webp"
                class="img-fluid"
                alt="Polylavis - Lumos India"
              />
              <span class="industries-section-arrow-bg">
                <img
                    src="static/lumos-in/bg.webp"
                    class="img-fluid"
                    alt="Research And Development Industry section background banner - Lumos India"
                  />
                <i class="fas fa-arrow-right"></i>
                <p>
                    Corporate Video, Branding, Website, Marketing Collaterals.
                  </p>
              </span>
            </a>
          </div>
           */}
        </div>
      </div>
    </div>
    </WebsiteLayout>
  );
}
