import WebsiteLayout from "../WebsiteLayout.jsx";

export default function EducationIndustryPage() {
  return (
    <WebsiteLayout
      title="Education Industry Projects | Lumos"
      description="Explore Lumos branding, marketing, and business strategy solutions for the education industry. Over two decades of delivering creative, technology, and branding excellence."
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
              Education
            </li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="industries-section">
      <div className="container">
        <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
          Education
        </h1>
         
        <p>The education sector is built around trust, communication, and meaningful engagement with students, parents, educators, and the wider community. In an increasingly digital world, educational institutions need a strong and consistent brand presence to communicate their vision, values, achievements, and educational offerings effectively.</p>

        <p>At Lumos, we help schools, colleges, educational institutions, academies, and learning organisations build stronger brands and create engaging digital experiences. Our integrated approach combines branding, website development, content, marketing, and technology solutions to help educational institutions communicate with their audiences more effectively.</p>
        <p><b>Our Work with Educational Institutions</b></p>
        <div className="row">
          <div className="col-lg-4 col-md-4 col-sm-6 col-12" data-aos="fade-up" data-aos-duration="900">
            <a href="/vidyanjali-website" className="industries-section-card">
              <img src="/static/lumos-in/vidyanjali-image.webp" className="img-fluid" alt="Vidyanjali Image for Education Industry industry solutions and brand development - Lumos India" />
              <span className="industries-section-arrow-bg">
                <img src="/static/lumos-in/bg.webp" className="img-fluid" alt="Education Industry section background banner - Lumos India" />
                <i className="fas fa-arrow-right"></i>
                <p>
                    Website Design and Development, Interactive and Dynamic
                    Modules for Content Updates and Announcements
                  </p>
              </span>
            </a>
          </div>
          <div className="col-lg-4 col-md-4 col-sm-6 col-12" data-aos="fade-up" data-aos-delay="100" data-aos-duration="900">
            <a href="/branding-website-brochure-designs-for-ysa" className="industries-section-card">
              <img src="/static/lumos-in/young-scholars.webp" className="img-fluid" alt="Young Scholars for Education Industry industry solutions and brand development - Lumos India" />
              <span className="industries-section-arrow-bg">
                <img src="/static/lumos-in/bg.webp" className="img-fluid" alt="Education Industry section background banner - Lumos India" />
                <i className="fas fa-arrow-right"></i>
                <p>
                    Creative and informative internal and external branding
                    designs, interactive website design and development
                  </p>
              </span>
            </a>
          </div>
          {/* 
          Extra education project is not shown on the live site.
          <div
            class="col-lg-4 col-md-4 col-sm-6 col-12"
            data-aos="fade-up"
            data-aos-delay="200"
            data-aos-duration="900"
          >
            <a href="website-logo-development-bangalore.html" class="industries-section-card">
              <img
                src="static/lumos-in/plain-image.webp"
                class="img-fluid"
                alt="ESD Management - Lumos India"
              />
              <span class="industries-section-arrow-bg">
                <img
                    src="static/lumos-in/bg.webp"
                    class="img-fluid"
                    alt="Education Industry section background banner - Lumos India"
                  />
                <i class="fas fa-arrow-right"></i>
                <p>
                    Logo, Website.
                  </p>
              </span>
            </a>
          </div>
           */}
        </div>
        <p>A well-designed website serves as an important digital platform for educational institutions. It allows schools and educational organisations to present their academic offerings, facilities, achievements, events, announcements, faculty, and other important information in an accessible and engaging manner. Interactive modules and dynamic content management systems can also help institutions keep their digital communication current.</p>

        <p>Branding plays an equally important role in shaping how an educational institution is perceived. Consistent internal and external branding helps create a unified environment while reinforcing the institution's identity across physical spaces, communication materials, and digital platforms. Brochures and marketing collaterals further support admissions, events, campaigns, and institutional communication.</p>

        <p>Through strategic branding, digital experiences, content, and marketing solutions, Lumos helps educational institutions build stronger visibility and meaningful connections with their stakeholders. Whether supporting an established institution or helping a growing educational organisation develop its identity, our solutions are designed to create consistent, engaging, and impactful brand experiences.</p>
      </div>
    </div>
    </WebsiteLayout>
  );
}
