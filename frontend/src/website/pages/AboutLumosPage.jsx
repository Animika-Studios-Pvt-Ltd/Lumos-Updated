import WebsiteLayout from "../WebsiteLayout.jsx";

export default function AboutLumosPage() {
  return (
    <WebsiteLayout
      title="About Lumos - Branding, Marketing & Business Growth Solutions"
      description="Learn about Lumos, India's branding and digital marketing agency with over two decades of expertise in branding, marketing, technology and business strategy."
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
            About Lumos
          </li>
        </ol>
      </nav>
    </div>
  </div>

  <div className="about-hero-section">
    <div className="container">
      <div className="about-img" data-aos="fade-right" data-aos-duration="900" data-aos-easing="ease-out-cubic">
        <img src="/static/lumos-in/about-lumos-1.webp" className="img-fluid" alt="About Lumos brand identity and marketing assets by Lumos India" />
      </div>
      <div className="about-title-box" data-aos="fade-left" data-aos-duration="900" data-aos-easing="ease-out-cubic">
        <h1>About Lumos</h1>
        <p className="about-subtitle mt-0">A Division of Animika Studios</p>
      </div>
      <p className="about-p1" data-aos="fade-left" data-aos-duration="900" data-aos-easing="ease-out-cubic">
        For over two decades, LUMOS has been at the forefront of delivering
        strategic brand, <a href="/marketing-strategy-business-growth">marketing</a>, and business transformation solutions that
        enable organizations to achieve sustainable growth and lasting
        competitive advantage.
      </p>
      <p className="about-p2" data-aos="fade-left" data-aos-duration="900" data-aos-easing="ease-out-cubic">
        Since its inception in 2003, LUMOS has partnered with businesses
        across more than 25 <a href="/industries">industries</a> and served over 200 <a href="/clients">clients</a>, including
        startups, growth-stage enterprises, and leading corporations with
        equal depth of expertise and commitment.
      </p>
      <p className="about-p3" data-aos="fade-left" data-aos-duration="900" data-aos-easing="ease-out-cubic">
        Its integrated portfolio spans brand strategy, marketing, business
        strategy, <a href="/contentservices">content development</a>, learning and development, authoring and{" "}
        <a href="/publication-design">publishing</a>, printing, and event management, offering end-to-end
        solutions under one trusted partner.
      </p>
      <p className="about-p4" data-aos="fade-left" data-aos-duration="900" data-aos-easing="ease-out-cubic">
        By combining strategic insight, creative excellence, and execution
        precision, LUMOS empowers organizations to build enduring brands,
        strengthen market presence, engage stakeholders, and unlock new
        opportunities for growth in an increasingly dynamic business
        landscape.
      </p>
    </div>
  </div>

  <div className="container about-why-section">
    <div className="row">
      <div className="col-lg-12 col-md-12 col-sm-12 col-12">
        <h3 data-aos="fade-up" data-aos-duration="800">Why Choose Us?</h3>
        <div className="about-why-list">
          {/*  Item 1  */}
          <div className="about-why-item" data-aos="fade-up" data-aos-delay="100" data-aos-duration="700">
            <div className="about-why-item-icon">
              <i className="fas fa-check-circle"></i>
            </div>
            <p>
              In-depth and cross-industry experience in diverse audience
              segments, globally
            </p>
          </div>
          {/*  Item 2  */}
          <div className="about-why-item" data-aos="fade-up" data-aos-delay="150" data-aos-duration="700">
            <div className="about-why-item-icon">
              <i className="fas fa-check-circle"></i>
            </div>
            <p>
              Over two decades delivering qualitative creative, technology,
              and business solutions
            </p>
          </div>
          {/*  Item 3  */}
          <div className="about-why-item" data-aos="fade-up" data-aos-delay="200" data-aos-duration="700">
            <div className="about-why-item-icon">
              <i className="fas fa-check-circle"></i>
            </div>
            <p>
              Domain expertise in servicing all types and platforms of
              communication (brand-led, marketing-led, business-led)
            </p>
          </div>
          {/*  Item 4  */}
          <div className="about-why-item" data-aos="fade-up" data-aos-delay="250" data-aos-duration="700">
            <div className="about-why-item-icon">
              <i className="fas fa-check-circle"></i>
            </div>
            <p>Qualitative turnkey support and professional delivery</p>
          </div>
          {/*  Item 5  */}
          <div className="about-why-item" data-aos="fade-up" data-aos-delay="300" data-aos-duration="700">
            <div className="about-why-item-icon">
              <i className="fas fa-check-circle"></i>
            </div>
            <p>Exceptional client retention for over 15 years</p>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div className="container about-track-record-section">
    <div className="row">
      <div className="col-lg-12 col-md-12 col-sm-12 col-12">
        <h3 className="about-sec-title" data-aos="fade-up" data-aos-duration="800">
          Proven Track Record of Excellence
        </h3>
      </div>
    </div>
    <div className="row">
      {/*  Record 1  */}
      <div className="col-lg-6 col-md-6 col-12" data-aos="fade-up" data-aos-delay="100" data-aos-duration="700">
        <div className="about-excellence-card">
          <div className="about-excellence-card-content">
            <div className="about-excellence-icon">
              <i className="fas fa-award"></i>
            </div>
            <p>
              Built several highly-valued brands in India and International
              markets
            </p>
          </div>
        </div>
      </div>
      {/*  Record 2  */}
      <div className="col-lg-6 col-md-6 col-12" data-aos="fade-up" data-aos-delay="150" data-aos-duration="700">
        <div className="about-excellence-card">
          <div className="about-excellence-card-content">
            <div className="about-excellence-icon">
              <i className="fas fa-chart-line"></i>
            </div>
            <p>Created substantial impact with robust technology solutions</p>
          </div>
        </div>
      </div>
      {/*  Record 3  */}
      <div className="col-lg-6 col-md-6 col-12" data-aos="fade-up" data-aos-delay="200" data-aos-duration="700">
        <div className="about-excellence-card">
          <div className="about-excellence-card-content">
            <div className="about-excellence-icon">
              <i className="fas fa-sync-alt"></i>
            </div>
            <p>
              Rebranded enterprises significantly elevating their market
              presence and value
            </p>
          </div>
        </div>
      </div>
      {/*  Record 4  */}
      <div className="col-lg-6 col-md-6 col-12" data-aos="fade-up" data-aos-delay="250" data-aos-duration="700">
        <div className="about-excellence-card">
          <div className="about-excellence-card-content">
            <div className="about-excellence-icon">
              <i className="fas fa-bullseye"></i>
            </div>
            <p>
              Designed and developed brand identities, successful market
              positioning and thought leadership for new market entries
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div className="container about-callout-section">
    <div className="row">
      {/*  Hallmark Differentiator  */}
      <div className="col-lg-6 col-12" data-aos="fade-right" data-aos-duration="800">
        <div className="about-callout-card differentiator-card">
          <h3>Hallmark Differentiator</h3>
          <p>
            LUMOS understands a brand's specific needs comprehensively, from
            positioning, strategy, servicing to communication and establishing
            value. This has indeed been a game-changer for many individuals
            and organisations.
          </p>
        </div>
      </div>
      {/*  Grow Your Business  */}
      <div className="col-lg-6 col-12" data-aos="fade-left" data-aos-duration="800">
        <div className="about-callout-card growth-card">
          <h3>Grow your Business & Unlock your potential</h3>
          <p>
            Our framework of solutions comes from decades of experience, and
            proficiency in understanding business needs, industry-specific
            deliverables and growth segments for your business.
          </p>
          <div className="about-annual-return">
            <a href="/annual-return-2023-24.pdf" target="_blank" rel="noopener noreferrer" className="annual-return-btn">
              <i className="fas fa-file-pdf"></i> View Annual Return
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div className="container vision-and-philosophy-section">
    <div className="row">
      <div className="col-lg-12 col-md-12 col-sm-12 col-12">
        <img src="/static/lumos-in/vision-philosophy.webp" className="img-fluid vision-and-philosophy-img1" alt="Vision Philosophy for About Lumos brand identity and marketing assets by Lumos India" />
        <img src="/static/lumos-in/reference-vision-philosophy.webp" className="img-fluid vision-and-philosophy-img2" alt="Reference Vision Philosophy for About Lumos brand identity and marketing assets by Lumos India" />
        <div className="vision-philosophy-txt" data-aos="fade-up" data-aos-delay="150" data-aos-duration="900" data-aos-easing="ease-out-cubic">
          <h2>Vision & Philosophy</h2>
          <h3>Vision</h3>
          <p>
            Be a global service provider that builds equity and strengthens
            purpose for brands.
          </p>
          <h3>Philosophy</h3>
          <p>
            Above all, is to create value on the foundation within a moral
            fabric, synergized with spirit of compassion and joy.
          </p>
        </div>
      </div>
    </div>
  </div>
    </WebsiteLayout>
  );
}
