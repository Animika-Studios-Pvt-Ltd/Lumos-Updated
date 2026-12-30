import WebsiteLayout from "../WebsiteLayout.jsx";

export default function HealthcareIndustryPage() {
  return (
    <WebsiteLayout
      title="Healthcare Industry Projects & Expertise | Lumos"
      description="Explore Lumos branding, marketing, and business strategy solutions for the healthcare industry. Over two decades of delivering creative, technology, and branding excellence."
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
              Healthcare
            </li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="industries-section">
      <div className="container">
        <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
          Healthcare
        </h1>
         
        <p>The healthcare industry is built on trust, credibility, and meaningful communication. For hospitals, healthcare providers, clinics, and healthcare organisations, a strong and consistent brand presence helps communicate expertise, build confidence, and create better connections with patients and other stakeholders.</p>

        <p>At Lumos, we help healthcare organisations create clear and engaging brand experiences across their physical and digital touchpoints. Our approach is tailored to the unique communication needs of each organisation, helping them present their expertise, services, values, and capabilities in a professional and accessible manner.</p>
        <p><b>Our Healthcare Projects</b></p>
        <div className="row">
          <div className="col-lg-4 col-md-4 col-sm-6 col-12" data-aos="fade-up" data-aos-delay="150" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <a href="/branding-printing-brains" className="industries-section-card">
              <img src="/static/lumos-in/brains.webp" className="img-fluid" alt="Brains for Healthcare Industry industry solutions and brand development - Lumos India" />
              <span className="industries-section-arrow-bg">
                <img src="/static/lumos-in/bg.webp" className="img-fluid" alt="Healthcare Industry section background banner - Lumos India" />
                <i className="fas fa-arrow-right"></i>
                <p>
                  Digital Marketing, Website Design, Development & Management,
                  Content Marketing, Advanced SEO.
                </p>
              </span>
            </a>
          </div>
          <div className="col-lg-4 col-md-4 col-sm-6 col-12" data-aos="fade-up" data-aos-delay="250" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <a href="/website-shobha" className="industries-section-card">
              <img src="/static/lumos-in/shobha-venkat.webp" className="img-fluid" alt="Shobha Venkat for Healthcare Industry industry solutions and brand development - Lumos India" />
              <span className="industries-section-arrow-bg">
                <img src="/static/lumos-in/bg.webp" className="img-fluid" alt="Healthcare Industry section background banner - Lumos India" />
                <i className="fas fa-arrow-right"></i>
                <p>
                  Brand Identity, Business Stationery, and Website Services
                  for this leading Gynaecology provider.
                </p>
              </span>
            </a>
          </div>
          <div className="col-lg-4 col-md-4 col-sm-6 col-12" data-aos="fade-up" data-aos-delay="350" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <a href="/socialmedia-joshi" className="industries-section-card">
              <img src="/static/lumos-in/joshi-uroandrology-center.webp" className="img-fluid" alt="Joshi Uroandrology Center for Healthcare Industry industry solutions and brand development - Lumos India" />
              <span className="industries-section-arrow-bg">
                <img src="/static/lumos-in/bg.webp" className="img-fluid" alt="Healthcare Industry section background banner - Lumos India" />
                <i className="fas fa-arrow-right"></i>
                <p>
                  Content Marketing, LinkedIn Channel Management, Digital
                  Marketing, Website Design, Development & Management.
                </p>
              </span>
            </a>
          </div>
          <div className="col-lg-4 col-md-4 col-sm-6 col-12" data-aos="fade-up" data-aos-delay="450" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <a href="/branding-lakshmi-ivf" className="industries-section-card">
              <img src="/static/lumos-in/shree-lakshmi-ivf.webp" className="img-fluid" alt="Shree Lakshmi Ivf for Healthcare Industry industry solutions and brand development - Lumos India" />
              <span className="industries-section-arrow-bg">
                <img src="/static/lumos-in/bg.webp" className="img-fluid" alt="Healthcare Industry section background banner - Lumos India" />
                <i className="fas fa-arrow-right"></i>
                <p>
                  Digital Marketing, Website Design, Development & Management,
                  Content Marketing, Publishing Services.
                </p>
              </span>
            </a>
          </div>
          {/* 
          Extra healthcare projects are not shown on the live site.
          <div
            class="col-lg-4 col-md-4 col-sm-6 col-12"
            data-aos="fade-up"
            data-aos-delay="550"
            data-aos-duration="900"
            data-aos-easing="ease-out-cubic"
          >
            <a href="branding-design-services-bangalore.html" class="industries-section-card">
              <img
                src="static/lumos-in/plain-image.webp"
                class="img-fluid"
                alt="Avantis Healthcare Solutions - Lumos India"
              />
              <span class="industries-section-arrow-bg">
                <img
                  src="static/lumos-in/bg.webp"
                  class="img-fluid"
                  alt="Healthcare Industry section background banner - Lumos India"
                />
                <i class="fas fa-arrow-right"></i>
                <p>
                  Logo, Stationery, Branding, Marketing Collaterals.
                </p>
              </span>
            </a>
          </div>
          <div
            class="col-lg-4 col-md-4 col-sm-6 col-12"
            data-aos="fade-up"
            data-aos-delay="650"
            data-aos-duration="900"
            data-aos-easing="ease-out-cubic"
          >
            <a href="marketing-collateral-design-services.html" class="industries-section-card">
              <img
                src="static/lumos-in/plain-image.webp"
                class="img-fluid"
                alt="Ramot Healthcare - Lumos India"
              />
              <span class="industries-section-arrow-bg">
                <img
                  src="static/lumos-in/bg.webp"
                  class="img-fluid"
                  alt="Healthcare Industry section background banner - Lumos India"
                />
                <i class="fas fa-arrow-right"></i>
                <p>
                  Marketing Collateral Design Services.
                </p>
              </span>
            </a>
          </div>
          <div
            class="col-lg-4 col-md-4 col-sm-6 col-12"
            data-aos="fade-up"
            data-aos-delay="750"
            data-aos-duration="900"
            data-aos-easing="ease-out-cubic"
          >
            <a href="website-design-development-services.html" class="industries-section-card">
              <img
                src="static/lumos-in/venkateshwara-eye-hospital-home.webp"
                class="img-fluid"
                alt="Venkateshwara Eye Hospital - Lumos India"
              />
              <span class="industries-section-arrow-bg">
                <img
                  src="static/lumos-in/bg.webp"
                  class="img-fluid"
                  alt="Healthcare Industry section background banner - Lumos India"
                />
                <i class="fas fa-arrow-right"></i>
                <p>
                  Website Design, Website Development.
                </p>
              </span>
            </a>
          </div>
           */}
        </div>
        <p>A strong digital presence and consistent branding play an important role in how healthcare organisations connect with their audiences. Websites and digital platforms provide opportunities to share information, communicate services, and build credibility, while consistency across visual identity, communication materials, physical environments, and digital platforms helps reinforce recognition and trust.</p>

        <p>Lumos works with healthcare organisations to create connected brand and communication experiences that support visibility, credibility, and meaningful engagement. Our work across the healthcare sector reflects an understanding of the importance of clear communication, consistent branding, and user-friendly digital experiences in helping organisations connect with the people they serve.</p>
      </div>
    </div>
    </WebsiteLayout>
  );
}
