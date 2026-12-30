import WebsiteLayout from "../WebsiteLayout.jsx";

export default function WebsiteVillasBaliPage() {
  return (
    <WebsiteLayout
      title="Top Luxe Villas Bali | Website & Digital Marketing | Lumos"
      description="Case study details for Top Luxe Villas, Bali by Lumos. Discover how we built and scaled this project with custom branding, marketing, and technology solutions."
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
              <a href="/hospitality-industry">Hospitality</a>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Top Luxe Villas, Bali
            </li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        <b>Hospitality Website Development & Digital Marketing Services</b>
      </h1>
      <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Top Luxe Villas Bali
      </h2>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">For Top Lux Villas Bali, we developed a digital solution designed to strengthen the brand's presence in the competitive hospitality and travel market. The project focused on creating an engaging online platform that could showcase the villa experience, attract prospective travellers, and support the business in generating enquiries and conversions.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">The website was designed to serve as a digital gateway for visitors exploring luxury accommodation in Bali. Through engaging visuals, structured property information, and an intuitive browsing experience, the platform made it easier for potential guests to discover the villas and explore what the destination had to offer.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">Alongside website development, the project included brand positioning and targeted digital marketing initiatives to improve visibility among relevant audiences. The communication approach focused on building awareness and reaching travellers who were actively exploring accommodation and holiday experiences in Bali.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">By bringing together digital experience, brand communication, and performance-focused marketing, the project helped Top Lux Villas Bali build a stronger online presence and create more opportunities to connect with prospective guests. The resulting platform supported the brand's journey towards becoming a more visible and preferred choice for travellers.</p>
      <div className="portfolio-images">
        <div className="row">
          <div className="col-lg-12 col-md-12 col-sm-12" data-aos="zoom-in" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <img src="/static/lumos-in/top-lux-villas-bali-1.webp" className="img-fluid" alt="Top Luxe Villas Bali 1 for Website Villas Bali brand identity and marketing assets by Lumos India" loading="lazy" />
          </div>
          <div className="col-lg-12 col-md-12 col-sm-12" data-aos="fade-up" data-aos-delay="150" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <div className="portfolio-row-image">
              <img src="/static/lumos-in/top-lux-villas-bali-2.webp" className="img-fluid" alt="Top Luxe Villas Bali 2 for Website Villas Bali brand identity and marketing assets by Lumos India" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
      <div className="other-portfolios" data-aos="fade-up" data-aos-delay="200" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        <a href="/lamarvella">
          <span className="prev">
            <i className="fas fa-arrow-left"></i>
            Prev
          </span>
        </a>
        <a href="/hospitality-industry" className="back" aria-label="Back to Hospitality industry page">
          <span></span>
          <span></span>
        </a>
        <a href="/website-villas-bali" className="disabled">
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
