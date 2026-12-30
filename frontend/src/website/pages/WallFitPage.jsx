import WebsiteLayout from "../WebsiteLayout.jsx";

export default function WallFitPage() {
  return (
    <WebsiteLayout
      title="Wall Fit | Brochure & Brand Communication Design | Lumos"
      description="Lumos | Wall-Fit. Discover how Lumos, a division of Animika Studios, helps brands unlock growth through full-funnel marketing, creative design, and business strategy."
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
              <a href="/manufacturing-industry">Manufacturing</a>
            </li>
            <li className="breadcrumb-item active" aria-current="page">Wall Fit</li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic"><b>Professional Brochure & Brand Communication Design</b></h1>
      <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Wall Fit
      </h2>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">For Wall Fit, we designed a professional corporate brochure to create a clear and engaging representation of the company's products, services, and brand values. The project focused on organising business information into a visually structured format that could effectively communicate the brand to customers and other business audiences.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">The brochure was developed with careful attention to content flow, layout, visual presentation, and overall readability. Each section was designed to make information easier to navigate while maintaining a professional and consistent representation of the Wall Fit brand.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">As an important brand communication tool, the brochure supports the company in presenting its offerings during customer interactions, marketing initiatives, and business discussions. The combination of structured information and purposeful design helped create a communication asset that is both informative and visually engaging.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">The final design gave Wall Fit a polished corporate brochure that can support its ongoing communication needs while presenting the brand and its offerings with greater clarity and professionalism.</p>
      <div className="portfolio-images">
        <div className="row">
          <div className="col-lg-12 col-md-12 col-sm-12 col-12">
            <img data-aos="zoom-in" data-aos-delay="150" data-aos-duration="900" data-aos-easing="ease-out-cubic" src="/static/lumos-in/wall-fit-1.webp" className="img-fluid" alt="Wall Fit 1 brand identity and marketing assets by Lumos India" loading="lazy" />
          </div>
        </div>
      </div>
      <div className="other-portfolios" data-aos="fade-up" data-aos-delay="250" data-aos-duration="700" data-aos-easing="ease-out-cubic">
        <a href="/photo-and-video-services-for-trigno">
          <span className="prev">
            <i className="fas fa-arrow-left"></i>
            Prev
          </span>
        </a>
        <a href="/manufacturing-industry" className="back" aria-label="Back to Manufacturing industry page">
          <span></span>
          <span></span>
        </a>
        <a href="/website-services-for-lakshmivacuum">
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
