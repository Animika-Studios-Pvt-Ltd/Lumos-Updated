import WebsiteLayout from "../WebsiteLayout.jsx";

export default function ThoughtLeadershipPage() {
  return (
    <WebsiteLayout
      title="Thought Leadership - Executive & Personal Branding | Lumos"
      description="Build credibility and industry influence with Lumos Thought Leadership services. We help leaders and organizations with executive branding, personal branding, content strategy, leadership positioning, and thought leadership content."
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
              <a href="/thought-leadership">Consultative Services</a>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Thought Leadership
            </li>
          </ol>
        </nav>
      </div>
    </div>

    <div className="thought-leadership-hero-section">
      <div className="container">
        <div className="thought-leadership-img" data-aos="fade-right" data-aos-duration="900" data-aos-easing="ease-out-cubic">
          <img src="/static/lumos-in/thought-leadership.webp" className="img-fluid" alt="Thought Leadership brand identity and marketing assets by Lumos India" />
        </div>
        <div className="thought-leadership-title-box" data-aos="fade-left" data-aos-duration="900" data-aos-easing="ease-out-cubic">
          <h1>Thought Leadership</h1>
          <p className="thought-leadership-subtitle mt-0">
            Lead Conversations. Shape Perspectives. Build Influence.
          </p>
        </div>
        <p className="thought-leadership-p1" data-aos="fade-left" data-aos-duration="900" data-aos-easing="ease-out-cubic">
          In an increasingly competitive and information-driven world, expertise
          alone is not enough; it must be visible, credible, and influential.
          Thought leadership enables individuals and organizations to move
          beyond market participation and become trusted voices that shape
          industries, inspire confidence, and influence decisions.
        </p>
        <p className="thought-leadership-p2" data-aos="fade-left" data-aos-duration="900" data-aos-easing="ease-out-cubic">
          At LUMOS, we develop comprehensive Thought Leadership Solutions that
          transform knowledge into influence. We partner with business leaders,
          founders, executives, authors, brands, and organizations to build
          authentic leadership platforms that elevate credibility, strengthen
          reputation, and create lasting market differentiation.
        </p>
        <p className="thought-leadership-p3" data-aos="fade-left" data-aos-duration="900" data-aos-easing="ease-out-cubic">
          Our approach is strategic, integrated, and purpose-driven. We identify
          your unique perspective, craft compelling narratives, develop
          high-value intellectual content, and amplify your voice across the
          right platforms and channels.
        </p>
        <p className="thought-leadership-p4" data-aos="fade-left" data-aos-duration="900" data-aos-easing="ease-out-cubic">
          From thought leadership strategy and executive profiling to articles,
          white papers, keynote presentations, books, podcasts, social media,
          and media engagement, every initiative is designed to build authority,
          foster trust, and create meaningful influence. We don't simply create
          content. We build enduring leadership brands that inspire
          conversations, shape opinions, and drive business growth.
        </p>
      </div>
    </div>

    {/*  THOUGHT LEADERSHIP EXPERTISE SECTION  */}
    <div className="container thought-leadership-expertise-section">
      <div className="row">
        <div className="col-lg-12 col-md-12 col-sm-12 col-12">
          <h3 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
            OUR THOUGHT LEADERSHIP EXPERTISE
          </h3>
          <div className="row justify-content-center thought-leadership-expertise-row">
            <div className="col-lg-3 col-md-4 col-sm-6 col-6">
              <div className="thought-leadership-expertise-card" data-aos="fade-up" data-aos-delay="50">
                <span className="icon-wrap"><i className="fas fa-chess"></i></span>
                <h5>Thought Leadership Strategy</h5>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-6 col-6">
              <div className="thought-leadership-expertise-card" data-aos="fade-up" data-aos-delay="100">
                <span className="icon-wrap"><i className="fas fa-user-tie"></i></span>
                <h5>Executive & Founder Positioning</h5>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-6 col-6">
              <div className="thought-leadership-expertise-card" data-aos="fade-up" data-aos-delay="150">
                <span className="icon-wrap"><i className="fas fa-id-card"></i></span>
                <h5>Personal Branding</h5>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-6 col-6">
              <div className="thought-leadership-expertise-card" data-aos="fade-up" data-aos-delay="200">
                <span className="icon-wrap"><i className="fas fa-pen-nib"></i></span>
                <h5>Thought Leadership Content Development</h5>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-6 col-6">
              <div className="thought-leadership-expertise-card" data-aos="fade-up" data-aos-delay="250">
                <span className="icon-wrap"><i className="fas fa-newspaper"></i></span>
                <h5>Articles, White Papers & Research Reports</h5>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-6 col-6">
              <div className="thought-leadership-expertise-card" data-aos="fade-up" data-aos-delay="300">
                <span className="icon-wrap"><i className="fas fa-book"></i></span>
                <h5>Books, Publishing & Author Branding</h5>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-6 col-6">
              <div className="thought-leadership-expertise-card" data-aos="fade-up" data-aos-delay="350">
                <span className="icon-wrap"><i className="fas fa-chalkboard-teacher"></i></span>
                <h5>Keynote & Presentation Development</h5>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-6 col-6">
              <div className="thought-leadership-expertise-card" data-aos="fade-up" data-aos-delay="400">
                <span className="icon-wrap"><i className="fab fa-linkedin"></i></span>
                <h5>LinkedIn & Executive Social Media Strategy</h5>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-6 col-6">
              <div className="thought-leadership-expertise-card" data-aos="fade-up" data-aos-delay="450">
                <span className="icon-wrap"><i className="fas fa-bullhorn"></i></span>
                <h5>Media & Public Relations Support</h5>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-6 col-6">
              <div className="thought-leadership-expertise-card" data-aos="fade-up" data-aos-delay="500">
                <span className="icon-wrap"><i className="fas fa-microphone-alt"></i></span>
                <h5>Speaking Platforms & Industry Engagement</h5>
              </div>
            </div>
          </div>
          <div className="thought-leadership-expertise-footer-text" data-aos="fade-up" data-aos-delay="550" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <p>
              Transform expertise into influence. Build credibility that
              inspires trust. Become the voice your industry looks to, with LUMOS
              Thought Leadership Solutions.
            </p>
          </div>
        </div>
      </div>
    </div>
    </WebsiteLayout>
  );
}
