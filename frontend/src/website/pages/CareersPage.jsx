import WebsiteLayout from "../WebsiteLayout.jsx";

export default function CareersPage() {
  return (
    <WebsiteLayout
      title="Lumos Careers"
      description="Explore exciting career opportunities at Lumos. Join our team and help brands unlock growth through full-funnel marketing, creative design, and business strategy."
      bodyClass=""
      htmlClass=""
    >
      {/*  BREADCRUMB SECTION  */}
    <div className="container">
      <div className="row">
        <div className="col-lg-12">
          <nav aria-label="breadcrumb" data-aos="fade-down" data-aos-duration="700" data-aos-easing="ease-out-cubic">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <a href="/">Home</a>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                Careers
              </li>
            </ol>
          </nav>
        </div>
      </div>
    </div>

    {/*  MAIN CONTENT SECTION  */}
    <div className="careers-page-main careers-page-contact-layout">
      <div className="container">
        {/*  Heading Block  */}
        <div className="careers-page-heading">
          <div className="row align-items-end">
            <div className="col-lg-7 col-md-4 text-start">
              <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
                Careers
              </h1>
            </div>
            <div className="col-lg-5 col-md-8 text-start text-md-end mt-1 mt-md-0">
              <p data-aos="fade-up" data-aos-delay="100" data-aos-duration="900" data-aos-easing="ease-out-cubic">
                Join our team and help brands build strategy, design
                experiences, and accelerate growth.
              </p>
            </div>
          </div>
        </div>

        <h3 className="careers-page-section-title" data-aos="fade-up">
          Current Openings
        </h3>

        {/*  Job Board Grid  */}
        <div className="careers-page-job-board-grid">
          {/*  Job 1  */}
          <div className="careers-page-job-listing-card" data-aos="fade-up" data-aos-delay="100" data-aos-duration="800">
            <div>
              <h4 className="careers-page-job-listing-title">
                Sales Development Representative (SDR) / Business Development
                Associate (BDA)
              </h4>
              <div className="careers-page-job-listing-meta">
                <div className="careers-page-job-listing-meta-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>Bengaluru (Indiranagar)</span>
                </div>
                <div className="careers-page-job-listing-meta-item">
                  <i className="fas fa-briefcase"></i>
                  <span>Full-Time / Hybrid</span>
                </div>
                <div className="careers-page-job-listing-meta-item">
                  <i className="fas fa-clock"></i>
                  <span>1–2 Years Exp</span>
                </div>
              </div>
              <p className="careers-page-job-listing-desc">
                Be the driving force behind pipeline growth. Identify
                high-potential B2B/D2C accounts, engage key decision-makers
                across brand/PR sectors, and qualify inbound leads using BANT.
              </p>
            </div>
            <div className="careers-page-job-listing-actions">
              <a href="/sales-development-representative" className="careers-page-job-listing-btn careers-page-btn-secondary-custom">View Details</a>
              <a href="/application-form?role=sdr-bda" className="careers-page-job-listing-btn careers-page-btn-primary-custom">Apply Now</a>
            </div>
          </div>
        </div>
      </div>
    </div>
    </WebsiteLayout>
  );
}
