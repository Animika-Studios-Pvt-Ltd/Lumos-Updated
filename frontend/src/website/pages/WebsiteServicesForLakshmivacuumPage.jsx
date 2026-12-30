import WebsiteLayout from "../WebsiteLayout.jsx";

export default function WebsiteServicesForLakshmivacuumPage() {
  return (
    <WebsiteLayout
      title="Lakshmi Vacuums | Responsive Website Development | Lumos"
      description="Case study details for Lakshmi Vacuum by Lumos. Discover how we built and scaled this project with custom branding, marketing, and technology solutions."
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
            <li className="breadcrumb-item active" aria-current="page">
              Lakshmi Vacuums
            </li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="container portfolio-section">
      <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic"><b>Responsive Website Design & Development Services</b></h1>
      <h2 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
        Lakshmi Vacuums
      </h2>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">For Lakshmi Vacuums, we designed and developed a responsive corporate website to create a professional and accessible digital presence for the company. The project focused on presenting its products and services clearly while providing visitors with a smooth browsing experience across desktops, tablets, and mobile devices.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">The website was structured to make important business and product information easier to explore through clear navigation and a user-friendly interface. A responsive design approach ensured that the digital experience remained consistent across different screen sizes, helping visitors access relevant information conveniently from any device.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">For industrial and technology-focused businesses, a corporate website plays an important role in presenting products, capabilities, and expertise to prospective customers and business stakeholders. A well-organised digital platform can make complex offerings easier to understand while creating a professional first impression of the organisation.</p>
      <p data-aos="fade-up" data-aos-delay="120" data-aos-duration="900" data-aos-easing="ease-out-cubic">The completed website provided Lakshmi Vacuums with a modern digital platform that supports its online communication and enables customers to explore the company's offerings with greater ease and convenience.</p>
      <div className="portfolio-images"></div>
      <div className="other-portfolios" data-aos="fade-up" data-aos-delay="250" data-aos-duration="700" data-aos-easing="ease-out-cubic">
        <a href="/wall-fit">
          <span className="prev">
            <i className="fas fa-arrow-left"></i>
            Prev
          </span>
        </a>
        <a href="/manufacturing-industry" className="back" aria-label="Back to Manufacturing industry page">
          <span></span>
          <span></span>
        </a>
        <a href="/marketing-dimo">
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
