import WebsiteLayout from "../WebsiteLayout.jsx";
import { useEffect } from "react";
import { initApplicationForm } from "../applicationForm.js";

export default function ApplicationFormPage() {
  useEffect(() => {
    initApplicationForm();
  }, []);

  return (
    <WebsiteLayout
      title="Job Application Form"
      description="Apply for job opportunities at Lumos. Submit your resume and details to join our team."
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
              <li className="breadcrumb-item">
                <a href="/careers">Careers</a>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                Job Application
              </li>
            </ol>
          </nav>
        </div>
      </div>
    </div>

    {/*  MAIN CONTENT SECTION  */}
    <div className="careers-page-apply-main careers-page-apply-contact-layout">
      <div className="container">
        {/*  Heading Block  */}

        <div className="row justify-content-md-start justify-content-center">
          <div className="col-lg-7 col-12 contact-column-left">
            {/*  Premium Application Card Container  */}
            <div className="careers-page-apply-contact-form-card" data-aos="fade-up" data-aos-duration="900" data-aos-easing="ease-out-cubic">
              <h3>Job Application Form</h3>
              <div className="careers-page-apply-contact-form-intro">
                Please fill in the details below and upload your resume. Our
                recruitment team will review your application and respond within
                48 hours.
              </div>
              <form id="applyForm">
                <div className="careers-page-apply-input-group-custom">
                  <label htmlFor="fullName" className="visually-hidden">Full Name</label>
                  <input type="text" id="fullName" name="name" placeholder="Full Name*" required={true} />
                  <i className="fas fa-user"></i>
                </div>

                <div className="careers-page-apply-input-group-custom">
                  <label htmlFor="emailAddr" className="visually-hidden">Email Address</label>
                  <input type="email" id="emailAddr" name="email" placeholder="Email Address*" required={true} />
                  <i className="fas fa-envelope"></i>
                </div>

                <div className="careers-page-apply-input-group-custom">
                  <label htmlFor="phoneNum" className="visually-hidden">Phone Number</label>
                  <input type="tel" id="phoneNum" name="phone" placeholder="Phone Number*" pattern="[0-9]{10}" maxLength="10" required={true} />
                  <i className="fas fa-phone" style={{ transform: 'scaleX(-1)' }}></i>
                </div>

                <div className="careers-page-apply-input-group-custom careers-page-apply-select-wrapper careers-page-apply-custom-select-container">
                  <label htmlFor="target-role" className="visually-hidden">Select Role</label>
                  <input type="hidden" id="target-role" name="role" value="" required={true} />
                  <div className="careers-page-apply-custom-select-trigger">
                    <span>Select Role*</span>
                  </div>
                  <i className="fas fa-briefcase"></i>
                  <ul className="careers-page-apply-custom-options-list">
                    <li data-value="sdr-bda">Sales Development Representative (SDR) / Business Development Associate (BDA)</li>
                  </ul>
                </div>

                {/*  Drag & Drop Upload Zone  */}
                <div className="careers-page-apply-drag-drop-zone" id="dropzone">
                  <i className="fas fa-cloud-upload-alt"></i>
                  <p>
                    Drag & drop your Resume/CV here, or{" "}
                    <strong>click to browse</strong>
                  </p>
                  <input type="file" id="resume" name="resume" accept=".pdf,.doc,.docx" required={true} />
                  <div className="careers-page-apply-file-selected-info" id="fileInfo">
                    <i className="fas fa-check-circle" style={{ color: '#2e7d32', display: 'inline', marginRight: '5px' }}></i>
                    <span id="fileName">No file chosen</span>
                  </div>
                </div>

                <div className="careers-page-apply-input-group-custom">
                  <label htmlFor="coverLetter" className="visually-hidden">Cover Letter / Note</label>
                  <textarea id="coverLetter" name="cover_letter" rows="4" placeholder="Brief Note / Cover Letter (Optional)"></textarea>
                  <i className="fas fa-comment-alt"></i>
                </div>

                <div className="careers-page-apply-submit-btn-wrapper">
                  <button type="submit" id="submit-button">
                    Submit Application
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="col-lg-5 col-12 contact-column-right">
            {/*  Client Showcase Card with Autoscrolling Grid  */}
            <div className="careers-apply-clients-card" data-aos="fade-left" data-aos-duration="900" data-aos-easing="ease-out-cubic">
              <h3>Brands We Partner With</h3>
              <p className="clients-intro-text">
                At Lumos, you will have the opportunity to collaborate on
                high-impact campaigns and marketing strategies for some of the
                region's leading enterprises and global brands.
              </p>

              <div className="clients-grid-container" id="clientsGridContainer">
                {/*  Populated dynamically via JS  */}
              </div>

              {/*  Slider Navigation dots  */}
              <div className="clients-slider-dots" id="clientsSliderDots">
                {/*  Populated dynamically via JS  */}
              </div>

              {/*  HR Contact info  */}
              <div className="hr-contact-info">
                <h4>Need Help?</h4>
                <p>
                  If you encounter any issues with the application form, please
                  write to us at{" "}
                  <a href="mailto:india.lumos@gmail.com">india.lumos@gmail.com</a>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/*  Premium Success Modal  */}
    <div id="successModal" className="careers-page-apply-success-modal-overlay" style={{ display: 'none' }}>
      <div className="careers-page-apply-success-modal-content">
        <div className="careers-page-apply-success-modal-icon">
          <i className="fas fa-check-circle"></i>
        </div>
        <h3>Application Sent!</h3>
        <p>
          Thank you for applying. We have successfully received your details and
          resume. Our recruitment team will review your application and get back
          to you shortly.
        </p>
        <button id="closeModalBtn" className="careers-page-apply-success-modal-close-btn">
          Close
        </button>
      </div>
    </div>
    </WebsiteLayout>
  );
}
