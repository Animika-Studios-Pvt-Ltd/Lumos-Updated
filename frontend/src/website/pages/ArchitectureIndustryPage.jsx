import WebsiteLayout from "../WebsiteLayout.jsx";

export default function ArchitectureIndustryPage() {
  return (
    <WebsiteLayout
      title="Architecture Industry Projects | Lumos"
      description="Explore Lumos branding, marketing, and business strategy solutions for the architecture industry. Over two decades of delivering creative, technology, and branding excellence."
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
              Architecture
            </li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="industries-section">
      <div className="container">
        <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
          Architecture
        </h1>
         
        <p>Architecture and design firms operate in a highly visual and competitive industry where reputation, creativity, and the ability to communicate ideas clearly play a crucial role in business growth. A strong brand presence helps architecture firms establish credibility, showcase their design philosophy, and create a distinctive position in the market.</p>

        <p>A professionally designed website serves as an important digital portfolio for architecture firms. It provides a platform to showcase completed projects, design expertise, services, team capabilities, and the firm's approach. At Lumos, we create engaging and user-friendly digital experiences that help architecture businesses build credibility and connect with potential clients.</p>

        <p>Lumos helps architecture firms build a consistent presence across online and offline channels. Our approach enables businesses to communicate their design expertise, strengthen market visibility, engage their target audiences, and create meaningful opportunities for sustainable growth. Our integrated solutions combine branding, marketing, content, digital experiences, and technology to support firms at different stages of their growth.</p>
        <p><b>Architecture & Design Industry Projects</b></p>
        <div className="row">
          <div className="col-lg-4 col-md-4 col-sm-6 col-12" data-aos="fade-up" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <a href="/website-iria" className="industries-section-card">
              <img src="/static/lumos-in/iria-architects.webp" className="img-fluid" alt="Iria Architects for Architecture Industry industry solutions and brand development - Lumos India" />
              <span className="industries-section-arrow-bg">
                <img src="/static/lumos-in/bg.webp" className="img-fluid" alt="Architecture Industry section background banner - Lumos India" />
                <i className="fas fa-arrow-right"></i>
                <p>
                    Brand logo, identity and creative rationale, Marketing
                    Collaterals, Website Design and Development
                  </p>
              </span>
            </a>
          </div>
          <div className="col-lg-4 col-md-4 col-sm-6 col-12" data-aos="fade-up" data-aos-delay="150" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <a href="/lterre" className="industries-section-card">
              <img src="/static/lumos-in/lterre.webp" className="img-fluid" alt="Lterre for Architecture Industry industry solutions and brand development - Lumos India: terre building solutions branding project by Lumos India" />
              <span className="industries-section-arrow-bg">
                <img src="/static/lumos-in/bg.webp" className="img-fluid" alt="Architecture Industry section background banner - Lumos India" />
                <i className="fas fa-arrow-right"></i>
                <p>
                    Brand Identity, Logo and Business Stationery for a emerging
                    architecture, integrated building solutions provider
                  </p>
              </span>
            </a>
          </div>
        </div>
        <p>Our services for the architecture industry include brand strategy, brand identity design, logo development, corporate branding, website design and development, content development, marketing collaterals, corporate presentations, photography, videography, digital marketing, search engine optimisation, and social media marketing. These solutions are tailored to help architecture and design businesses present their work, expertise, projects, and capabilities with clarity and impact.</p>

        <p>Whether you are an emerging architecture practice building your identity or an established firm looking to strengthen your market presence, Lumos provides integrated branding, marketing, content, and digital solutions designed around your business objectives.</p>
      </div>
    </div>
    </WebsiteLayout>
  );
}
