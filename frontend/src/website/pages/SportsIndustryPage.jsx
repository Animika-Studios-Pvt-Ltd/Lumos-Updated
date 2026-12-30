import WebsiteLayout from "../WebsiteLayout.jsx";

export default function SportsIndustryPage() {
  return (
    <WebsiteLayout
      title="Sports Industry Projects & Expertise | Lumos"
      description="Explore Lumos branding, marketing, and business strategy solutions for the Sports. Over two decades of delivering creative, technology, and branding excellence."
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
            <li className="breadcrumb-item active" aria-current="page">Sports</li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="industries-section">
      <div className="container">
        <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
          Sports
        </h1>
                <p>The sports and adventure industry is driven by performance, experience, energy, and strong audience connections. For sports organisations, adventure businesses, fitness brands, and outdoor experience providers, a distinctive presence helps communicate what makes their offering unique and memorable.</p>

        <p>Visual communication and storytelling play an important role in this industry, where experiences are often action-oriented and highly visual. A consistent identity across digital platforms, marketing communication, and customer touchpoints can help businesses build recognition, communicate their offerings clearly, and create stronger engagement with their audiences.</p>

        <p>A strong digital presence also enables sports and adventure businesses to showcase their activities, facilities, experiences, achievements, and expertise. Engaging content and well-presented digital experiences can make it easier for potential customers to discover the brand and connect with its offerings.</p>
        <div className="row">
          <div className="col-lg-4 col-md-4 col-sm-6 col-12" data-aos="fade-up" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <a href="/blue-water" className="industries-section-card">
              <img src="/static/lumos-in/bluewaters-portfolio.webp" className="img-fluid" alt="Bluewaters Portfolio for Sports Industry industry solutions and brand development - Lumos India" />
              <span className="industries-section-arrow-bg">
                <img src="/static/lumos-in/bg.webp" className="img-fluid" alt="Sports Industry section background banner - Lumos India" />
                <i className="fas fa-arrow-right"></i>
                <p>
                    Branding, Marketing, Business Stationery, Website Design and
                    Development, Content Writing for Sports and Adventure
                    company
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
