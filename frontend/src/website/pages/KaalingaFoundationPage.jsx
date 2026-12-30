import WebsiteLayout from "../WebsiteLayout.jsx";

export default function KaalingaFoundationPage() {
  return (
    <WebsiteLayout
      title="Kaalinga Foundation | Event Marketing & Social Media | Lumos"
      description="Lumos | Kaalinga Foundation. Discover how Lumos, a division of Animika Studios, helps brands unlock growth through full-funnel marketing, creative design, and business strategy."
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
              <a href="/ngo-and-spiritual-industry">
                NGO & Spiritual Organisations
              </a>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Kaalinga Foundation
            </li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        <b>Event Marketing & Social Media Management Services</b>
      </h1>
      <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Kaalinga Foundation
      </h2>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">
        For Kaalinga Foundation, we delivered end-to-end event marketing and
        digital communication solutions to maximize event visibility and
        audience engagement. Our services included event management, content
        writing, social media marketing, marketing design, and microsite
        development. By combining strategic communication, creative design, and
        digital outreach, we helped create a seamless event experience while
        strengthening brand awareness and stakeholder engagement across multiple
        channels.
      </p>
      <div className="portfolio-images">
        <div className="row">
          <div className="col-lg-12 col-md-12 col-sm-12 pb-5">
            <img src="/static/lumos-in/kaalinga-portgolio-banner.webp" className="img-fluid" alt="Kaalinga Portgolio Banner for Kaalinga Foundation brand identity and marketing assets by Lumos India" loading="lazy" data-aos="fade-up" data-aos-duration="1000" data-aos-easing="ease-out-cubic" />
          </div>
          <div className="row">
            <div className="col-lg-6 col-md-6 col-sm-6">
              <p data-aos="fade-right" data-aos-duration="900" data-aos-easing="ease-out-cubic">
                HISTORIC KING COBRA DISCOVERY EVENT MAKES WINNING SWEEP WITH
                CITIZENS!
              </p>
              <p data-aos="fade-right" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">
                Kalinga Foundation’s landmark event celebrating and officially
                announcing the four distinct species of King Cobra, received a
                phenomenal seal of acceptance from citizens across the State.
              </p>
            </div>
            <div className="col-lg-6 col-md-6 col-sm-6">
              <p data-aos="fade-left" data-aos-duration="900" data-aos-easing="ease-out-cubic">
                The historic feat was witnessed by over 1000 school students,
                passionate wildlife and environmentalists, conservationists,
                scientists, representatives from the cine world, musicians and
                political leaders too. The endorsement came in for the herculean
                efforts put in by Kalinga Foundation, and for bringing global
                laurels to our State.
              </p>
            </div>
          </div>
          <div className="col-lg-12 col-md-12 col-sm-12">
            <div className="portfolio-row-image">
              <img src="/static/lumos-in/kaalinga-portfolio-display.webp" className="img-fluid" alt="Kaalinga Portfolio Display for Kaalinga Foundation brand identity and marketing assets by Lumos India" loading="lazy" data-aos="fade-up" data-aos-duration="1000" data-aos-easing="ease-out-cubic" />
            </div>
          </div>
          <div className="col-lg-12 col-md-12 col-sm-12">
            <div className="portfolio-row-image">
              <img src="/static/lumos-in/kalinga-brochure.webp" className="img-fluid" alt="Kalinga Brochure for Kaalinga Foundation brand identity and marketing assets by Lumos India" loading="lazy" data-aos="fade-up" data-aos-delay="120" data-aos-duration="1000" data-aos-easing="ease-out-cubic" />
            </div>
          </div>
          <div className="col-lg-12 col-md-12 col-sm-12">
            <div className="portfolio-row-image">
              <img src="/static/lumos-in/kalinga-display.webp" className="img-fluid" alt="Kalinga Display for Kaalinga Foundation brand identity and marketing assets by Lumos India" loading="lazy" data-aos="fade-up" data-aos-delay="240" data-aos-duration="1000" data-aos-easing="ease-out-cubic" />
            </div>
          </div>
        </div>
      </div>
      <div className="other-portfolios" data-aos="fade-up" data-aos-delay="300" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        <a href="javascript:void(0);" className="disabled">
          <span className="prev">
            <i className="fas fa-arrow-left"></i>
            Prev
          </span>
        </a>
        <a href="/ngo-and-spiritual-industry" className="back" aria-label="Back to NGO & Spiritual Organisations industry page">
          <span></span>
          <span></span>
        </a>
        <a href="/design-development-of-sripuram">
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
