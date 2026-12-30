import WebsiteLayout from "../WebsiteLayout.jsx";

export default function PrivacyPolicyPage() {
  return (
    <WebsiteLayout
      title="Lumos Privacy Policy | Data Protection & Privacy"
      description="Lumos | Privacy Policy. Discover how Lumos, a division of Animika Studios, helps brands unlock growth through full-funnel marketing, creative design, and business strategy."
      bodyClass=""
      htmlClass=""
    >
      <div className="container">
      <div className="row">
        <div className="col-lg-12 col-md-12 col-sm-12 col-12">
          <nav aria-label="breadcrumb" data-aos="fade-down" data-aos-duration="600" data-aos-easing="ease-out-cubic">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <a href="/">Home</a>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                Privacy Policy
              </li>
            </ol>
          </nav>
        </div>
      </div>
    </div>

    <div className="privacy-policy-section">
      <div className="container">
        <h1 className="privacy-policy-title">Privacy Policy</h1>
        <p className="privacy-policy-meta">Effective Date: January 3, 2025</p>
        <div className="row">
          <div className="col-lg-12 col-md-12 col-sm-12 col-12">
            <div className="privacy-policy-content" data-aos="fade-up" data-aos-duration="800">
              <p>
                Welcome to LUMOS.in. This Privacy Policy applies to LUMOS.in
                (hereinafter, “we,” “our,” “us,” or “LUMOS”) and any related
                websites (collectively, the “Site”). We are committed to
                protecting your privacy and personal information.
              </p>

              <p>
                This Privacy Policy explains when, how, and why we collect and
                process your information through your use of the Site, including
                any data you may provide when communicating with us. We collect
                user information to improve your experience, communicate about
                our products and services, and fulfill our contractual
                obligations.
              </p>

              <p>
                We do not sell or rent your personal information to third
                parties. This Privacy Policy does not apply to the practices of
                companies we do not own or control, or to individuals we do not
                employ or manage.
              </p>

              <p>
                To properly use the Site and our services, some personal
                information may be required. If you prefer not to provide
                personal information, please do not use the Site. If you have
                already submitted information, you may review, correct, or
                request removal by logging into your account or contacting us at{" "}
                <a href="mailto:info@lumos.in" className="privacy-policy-link">info@lumos.in</a>.
              </p>

              <p>
                We retain personal information only for as long as necessary to
                fulfill the purposes outlined in this Privacy Policy, unless a
                longer retention period is required by law. We also implement
                reasonable technical and organisational measures to protect your
                personal information against unauthorized access, use, or
                disclosure.
              </p>

              <p>
                For a complete understanding of how the Site works, please also
                read our{" "}
                <a href="/terms-and-conditions" className="privacy-policy-link">Terms & Conditions</a>.
              </p>

              <p>
                By using the Site, you agree to the provisions of this Privacy
                Policy. If you are located in the EU or Switzerland, you may
                have additional rights under applicable data protection laws,
                including the right to access, correct, or request deletion of
                your personal information.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
    </WebsiteLayout>
  );
}
