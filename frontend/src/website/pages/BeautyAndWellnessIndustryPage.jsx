import WebsiteLayout from "../WebsiteLayout.jsx";

export default function BeautyAndWellnessIndustryPage() {
  return (
    <WebsiteLayout
      title="Beauty & Wellness Industry | Brand & Digital Solutions | Lumos"
      description="Explore Lumos branding, marketing, and business strategy solutions for the beauty and wellness industry. Over two decades of delivering creative, technology, and branding excellence."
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
              Beauty & Wellness
            </li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="industries-section">
      <div className="container">
        <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
          Beauty & Wellness
        </h1>
         
                <p>The beauty and wellness industry is built on trust, experience, and strong customer connections. From beauty and personal care brands to wellness, Ayurveda, and lifestyle businesses, a strong brand and digital presence help businesses stand out and connect with their audiences.</p>

        <p>At Lumos, we help beauty and wellness businesses build distinctive brands and create consistent experiences across digital and physical touchpoints. Our work covers branding, websites, content, digital marketing, SEO, social media, packaging, and creative solutions tailored to each business.</p>
        <p><b>Our Work with Beauty & Wellness Brands</b></p>
        <p>We work with beauty, wellness, and Ayurveda brands to strengthen their brand presence, improve customer engagement, and support business growth through creative and digital solutions.</p>
        <div className="row">
          <div className="col-lg-4 col-md-4 col-sm-6 col-12" data-aos="zoom-in" data-aos-delay="150" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <a href="/ecommerce-kerala-ayurveda" className="industries-section-card">
              <img src="/static/lumos-in/kerala-ayurveda.webp" className="img-fluid" alt="Kerala Ayurveda for Beauty And Wellness Industry industry solutions and brand development - Lumos India" />
              <span className="industries-section-arrow-bg">
                <img src="/static/lumos-in/bg.webp" className="img-fluid" alt="Beauty And Wellness Industry section background banner - Lumos India" />
                <i className="fas fa-arrow-right"></i>
                <p>
                    Interactive online platform and content development for a
                    boutique brand offering Kerala Ayurveda solutions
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
