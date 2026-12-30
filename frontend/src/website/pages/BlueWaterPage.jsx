import WebsiteLayout from "../WebsiteLayout.jsx";

export default function BlueWaterPage() {
  return (
    <WebsiteLayout
      title="Blue Waters | Brand Identity & Website Development | Lumos"
      description="Lumos | Blue Water. Discover how Lumos, a division of Animika Studios, helps brands unlock growth through full-funnel marketing, creative design, and business strategy."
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
              <a href="/sports-industry">Sports</a>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Blue Waters Adventure Sports
            </li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic"><b>Brand Identity & Website Development Services</b></h1>
      <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Blue Waters Adventure Sports
      </h2>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">For Blue Water, Lumos developed a distinctive brand identity and digital presence designed to strengthen the brand's recognition within the sport fishing and adventure sports industry. The project focused on creating a cohesive visual language that reflected the brand's connection with the outdoors, marine experiences, and sport fishing.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">Our services included logo design, stationery+3 design, brand guidelines, sport fishing boat branding, marketing collateral development, and website design and development. Each element was created to ensure that the brand maintained a consistent and professional identity across its physical and digital touchpoints.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">The brand guidelines provided a clear framework for the consistent use of the visual identity across different communication materials. From stationery and marketing collaterals to the branding applied on sport fishing boats, the visual system was designed to create a recognisable and memorable brand experience.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">Lumos also developed the website to establish a strong digital presence for Blue Water. The website serves as an important platform to present the brand, its offerings, and its unique positioning within the sport fishing and adventure sports space.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">By combining strategic brand identity development with physical branding, marketing communication, and website development, Lumos helped Blue Water build a unified brand presence across multiple customer touchpoints. The project demonstrates how consistent branding can help businesses in specialised industries establish credibility, recognition, and a stronger connection with their target audience.</p>
      <div className="portfolio-images">
        <div className="other-portfolios" data-aos="fade-left" data-aos-delay="200" data-aos-duration="800" data-aos-easing="ease-out-cubic">
          <a href="/sports-industry" className="back" aria-label="Back to Sports industry page">
            <span></span>
            <span></span>
          </a>
        </div>
      </div>
    </div>
    </WebsiteLayout>
  );
}
