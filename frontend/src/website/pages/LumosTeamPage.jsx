import WebsiteLayout from "../WebsiteLayout.jsx";

export default function LumosTeamPage() {
  return (
    <WebsiteLayout
      title="Lumos Team | Branding, Marketing & Digital Experts"
      description="Meet the experienced leadership team at Lumos, driving innovation in branding, digital marketing, business strategy, technology, and creative solutions. Discover the experts behind 20+ years of successful brand transformation across diverse industries."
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
              <a href="/about-lumos">About</a>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Leadership & Team
            </li>
          </ol>
        </nav>
      </div>
    </div>
    
    <div className="lumos-team-section">
      <div className="container">
        <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
          Leadership & Team
        </h1>
        <div className="row" id="gururaj-rao">
          <div className="col-lg-3 col-md-3 col-sm-12 col-12">
            <div className="lumos-team-img" data-aos="fade-right" data-aos-duration="900" data-aos-easing="ease-out-cubic">
              <img src="/static/lumos-in/gururajrao-1.webp" className="img-fluid" alt="Portrait of Gururaj Rao, Founder-Director at Lumos" loading="lazy" />
            </div>
          </div>
          <div className="col-lg-9 col-md-9 col-sm-12 col-12">
            <div data-aos="fade-left" data-aos-duration="900" data-aos-easing="ease-out-cubic">
              <span>Gururaj Rao</span>
              <p className="lumos-team-designation">Founder-Director</p>
              <p>
                Gururaj Rao has been leading Lumos for over two decades. His
                passion for purpose and impact, both in professional and
                social-impact spaces has enabled him to innovate and build a
                solution-centric model for all clients, across industries,
                globally.
              </p>
              <p className="lumos-team-mobile-1">
                An entrepreneur, brand consultant, creative strategist, and
                mentor, with a Bachelors in Engineering from Bangalore
                University, Karnataka, India. A senior industry thought leader,
                he has been delivering transformational solutions for companies
                and individuals, globally.
              </p>
            </div>
          </div>
          <div className="col-lg-12 col-md-12 col-sm-12 col-12">
            <div data-aos="fade-up" data-aos-delay="150" data-aos-duration="900" data-aos-easing="ease-out-cubic">
              <p className="lumos-team-mobile-2 mt-0 mt-md-2">
                An entrepreneur, brand consultant, creative strategist, and
                mentor, with a Bachelors in Engineering from Bangalore
                University, Karnataka, India. A senior industry thought leader,
                he has been delivering transformational solutions for companies
                and individuals, globally.
              </p>
              <p className="mt-0 mt-md-4">
                Professional experience which spans close to 30 years in
                Creative Media and IT industry, ranging from Positioning &
                Branding, <a href="/marketingservices">Digital Marketing</a>, Online Presence, <a href="/architecture-industry">Designing &
                Architecting solutions</a>, for a wide range of market segments
                including Healthcare, <a href="/realestate-property-development">Real Estate & Property development</a>,
                Entertainment, IT & ITES, Banking, NGOs, Not-for-profit
                organisations and spiritual organisations.
              </p>
              <p>
                Raj is known for his perseverance, a grit to deliver solutions
                to build successful and scalable business models for clients,
                combined with a new-age design-thinking, innovative leaning to
                enhance equity, success, presence for brands and leaders.
              </p>
              <p>
                <a href="https://in.linkedin.com/in/gururaj-rao-81677a1">
                  Connect on LinkedIn
                </a>
              </p>
            </div>
          </div>
        </div>
       <div className="row mt-3 mt-sm-4 mt-md-5" id="jayanth-shetty">
          <div className="col-lg-3 col-md-3 col-sm-12 col-12">
            <div className="lumos-team-img" data-aos="fade-right" data-aos-delay="100" data-aos-duration="900" data-aos-easing="ease-out-cubic">
              <img src="/static/lumos-in/jayanth-shetty.webp" className="img-fluid" alt="Portrait of Jayanth Shetty, Director-Consulting at Lumos" loading="lazy" />
            </div>
          </div>
          <div className="col-lg-9 col-md-9 col-sm-12 col-12">
            <div data-aos="fade-left" data-aos-delay="100" data-aos-duration="900" data-aos-easing="ease-out-cubic">
              <span>Jayanth Shetty</span>
              <p className="lumos-team-designation">Director</p>
              <p>
                Sales professional with experience in both B2C and B2B
                technology sales, with a strong ability to identify client
                requirements and challenges, communicate the value of complex
                SaaS solutions with clarity, and tailor communication to suit
                diverse industries, stakeholders, and decision-makers.  </p>         
            <p className="lumos-team-mobile-1">
                Spearheaded strategic client acquisition and market expansion
                initiatives across EMEA, North America, and APAC.
              
              </p>
              <p>
                <a href="https://www.linkedin.com/in/jayanth-shetty-ab389b21a/" target="_blank" rel="noopener noreferrer">
                  Connect on LinkedIn
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
    </WebsiteLayout>
  );
}
