import WebsiteLayout from "../WebsiteLayout.jsx";

export default function NgoAndSpiritualIndustryPage() {
  return (
    <WebsiteLayout
      title="NGO & Spiritual Organizations | Lumos"
      description="Explore Lumos branding, marketing, and business strategy solutions for NGO and spiritual organizations. Over two decades of delivering creative, technology, and branding excellence."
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
              NGO & Spiritual Organisations
            </li>
          </ol>
        </nav>
      </div>
    </div>
    <div className="industries-section">
      <div className="container">
        <h1 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
          NGO & Spiritual Organisations
        </h1>
         
        <p>NGOs and spiritual organisations often work around purpose, community engagement, social impact, and meaningful experiences. A clear and authentic presence helps these organisations communicate their vision, connect with their communities, and make their initiatives easier for people to understand and engage with.</p>

        <p>Communication plays an important role in bringing these organisations closer to their audiences. From sharing initiatives and programmes to creating engaging digital experiences, consistent communication can help build awareness, encourage participation, and strengthen relationships with supporters, visitors, members, and wider communities.</p>

        <p>The projects showcased below reflect different ways organisations in this space can use creative communication, digital experiences, events, and technology to connect with their audiences. Each engagement is shaped around the organisation's purpose and the experience it aims to create, helping translate meaningful ideas and initiatives into accessible and engaging experiences.</p>
         
        <div className="row">
          <div className="col-lg-4 col-md-4 col-sm-6 col-12" data-aos="fade-up" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <a href="/kaalinga-foundation" className="industries-section-card">
              <img src="/static/lumos-in/kaalinga-portfolio.webp" className="img-fluid" alt="Kaalinga Portfolio for Ngo And Spiritual Industry industry solutions and brand development - Lumos India" />
              <span className="industries-section-arrow-bg">
                <img src="/static/lumos-in/bg.webp" className="img-fluid" alt="Ngo And Spiritual Industry section background banner - Lumos India" />
                <i className="fas fa-arrow-right"></i>
                <p>
                    End to end Event Management, Content Writing, Social Media
                    Marketing, Marketing Design for this foundation
                  </p>
              </span>
            </a>
          </div>
          <div className="col-lg-4 col-md-4 col-sm-6 col-12" data-aos="fade-up" data-aos-delay="150" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <a href="/design-development-of-sripuram" className="industries-section-card">
              <img src="/static/lumos-in/golden-temple.webp" className="img-fluid" alt="Golden Temple for Ngo And Spiritual Industry industry solutions and brand development - Lumos India" />
              <span className="industries-section-arrow-bg">
                <img src="/static/lumos-in/bg.webp" className="img-fluid" alt="Ngo And Spiritual Industry section background banner - Lumos India" />
                <i className="fas fa-arrow-right"></i>
                <p>
                    End to end Technology platform, Dynamic and integrated
                    Website Design and Development, Online booking and Ticketing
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
