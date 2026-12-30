import WebsiteLayout from "../WebsiteLayout.jsx";

export default function FmcgIndustryPage() {
  return (
    <WebsiteLayout
      title="FMCG Industry Projects & Expertise | Lumos"
      description="Explore Lumos branding, marketing, and business strategy solutions for the FMCG industry. Over two decades of delivering creative, technology, and branding excellence."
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
            <li className="breadcrumb-item active" aria-current="page">FMCG</li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="industries-section">
      <div className="container">
        <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
          FMCG
        </h1>
         
        <p>The FMCG industry is highly competitive, with brands constantly working to attract attention, build recognition, and create lasting connections with consumers. In a market where customers make quick purchasing decisions, a strong brand identity, clear communication, and consistent product presentation play an important role in building trust and recall.</p>

        <p>At Lumos, we work with FMCG businesses and consumer brands to create connected brand experiences that support visibility, engagement, and business growth. From new product launches to strengthening established brands, our approach is shaped around the unique market, audience, and growth objectives of each business.</p>
        <p><b>Our Work with FMCG Brands</b></p>
        <div className="row">
          <div className="col-lg-4 col-md-4 col-sm-6 col-12" data-aos="fade-up" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <a href="/marketing-seo-sbl" className="industries-section-card">
              <img src="/static/lumos-in/sbl-foods.webp" className="img-fluid" alt="Sbl Foods for Fmcg Industry industry solutions and brand development - Lumos India" />
              <span className="industries-section-arrow-bg">
                <img src="/static/lumos-in/bg.webp" className="img-fluid" alt="Fmcg Industry section background banner - Lumos India" />
                <i className="fas fa-arrow-right"></i>
                <p>
                    Website Design, Development & Management, Publishing
                    Services, Full-funnel Marketing Services
                  </p>
              </span>
            </a>
          </div>
          <div className="col-lg-4 col-md-4 col-sm-6 col-12" data-aos="fade-up" data-aos-delay="150" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <a href="/kelsi" className="industries-section-card">
              <img src="/static/lumos-in/kelsi.webp" className="img-fluid" alt="Kelsi for Fmcg Industry industry solutions and brand development - Lumos India" />
              <span className="industries-section-arrow-bg">
                <img src="/static/lumos-in/bg.webp" className="img-fluid" alt="Fmcg Industry section background banner - Lumos India" />
                <i className="fas fa-arrow-right"></i>
                <p>
                    Brand logo and product packaging design for a new product
                    launch in the FMCG category
                  </p>
              </span>
            </a>
          </div>
          {/* 
          Extra FMCG project is not shown on the live site.
          <div
            class="col-lg-4 col-md-4 col-sm-6 col-12"
            data-aos="fade-up"
            data-aos-delay="250"
            data-aos-duration="900"
            data-aos-easing="ease-out-cubic"
          >
            <a href="packaging-branding-services-bangalore.html" class="industries-section-card">
              <img
                src="static/lumos-in/plain-image.webp"
                class="img-fluid"
                alt="Subhashree Ayurveda - Lumos India"
              />
              <span class="industries-section-arrow-bg">
                <img
                    src="static/lumos-in/bg.webp"
                    class="img-fluid"
                    alt="Fmcg Industry section background banner - Lumos India"
                  />
                <i class="fas fa-arrow-right"></i>
                <p>
                    Packaging, Logo, Branding.
                  </p>
              </span>
            </a>
          </div>
           */}
        </div>
        <p>Packaging plays a particularly important role in FMCG brand communication. It is often one of the first points of interaction between a consumer and a product. Effective packaging can communicate a product's identity, create recognition, present information clearly, and support a consistent brand experience across a product range.</p>

        <p>A strong digital presence also helps FMCG businesses build awareness beyond the retail environment. Digital platforms provide opportunities to communicate a brand's story, showcase products, support new launches, and connect with customers. Consistent communication across packaging, marketing materials, digital platforms, and other customer touchpoints helps create a stronger and more recognisable brand presence.</p>

        <p>Whether launching a new product, developing a brand identity, refreshing packaging, or strengthening digital visibility, Lumos helps FMCG and consumer brands create meaningful connections with their audiences and support long-term business growth.</p>
      </div>
    </div>
    </WebsiteLayout>
  );
}
