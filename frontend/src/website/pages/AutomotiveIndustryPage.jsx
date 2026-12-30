import WebsiteLayout from "../WebsiteLayout.jsx";

export default function AutomotiveIndustryPage() {
  return (
    <WebsiteLayout
      title="Automotive"
      description="Explore Lumos branding, marketing, and business strategy solutions for the automotive industry."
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
            <li className="breadcrumb-item active" aria-current="page">Automotive</li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="industries-section">
      <div className="container">
        <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
          Automotive
        </h1>
        <p>Automotive businesses need a clear brand presence that communicates expertise, capability, and trust. Lumos helps organisations in this sector present their work with consistency across digital and offline channels.</p>
        <div className="row">
          <div className="col-lg-4 col-md-4 col-sm-6 col-12">
            <img src="/static/lumos-in/automotive.webp" className="img-fluid" alt="Automotive industry solutions by Lumos India" />
          </div>
        </div>
      </div>
    </div>
    </WebsiteLayout>
  );
}
