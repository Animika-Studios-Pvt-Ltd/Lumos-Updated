import WebsiteLayout from "../WebsiteLayout.jsx";

export default function AdvisoryAndConsultingPage() {
  return (
    <WebsiteLayout
      title="Advisory & Consulting - Business Growth & Brand Strategy | Lumos"
      description="Accelerate business growth with Lumos Advisory & Consulting services. We provide brand strategy, business consulting, marketing strategy, content strategy, thought leadership, and growth advisory solutions for organizations and leaders."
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
              <a href="/advisory-and-consulting">Consultative Services</a>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Advisory & Consulting
            </li>
          </ol>
        </nav>
      </div>
    </div>

    <div className="advisory-hero-section">
      <div className="container">
        <div className="advisory-img" data-aos="fade-right" data-aos-duration="900" data-aos-easing="ease-out-cubic">
          <img src="/static/lumos-in/advisory-and-consulting.webp" className="img-fluid" alt="Advisory And Consulting brand identity and marketing assets by Lumos India" />
        </div>
        <div className="advisory-title-box" data-aos="fade-left" data-aos-duration="900" data-aos-easing="ease-out-cubic">
          <h1>Advisory & Consulting</h1>
          <p className="advisory-subtitle mt-0">
            Where Vision Meets Strategy. Where Growth Becomes Reality.
          </p>
        </div>
        <p className="advisory-p1" data-aos="fade-left" data-aos-duration="900" data-aos-easing="ease-out-cubic">
          The most successful organizations are built on clarity of purpose,
          strategic direction, and the ability to adapt in a rapidly evolving
          world. At LUMOS, we partner with businesses, brands, entrepreneurs,
          and leaders to transform vision into measurable business success
          through strategic advisory and consulting.
        </p>
        <p className="advisory-p2" data-aos="fade-left" data-aos-duration="900" data-aos-easing="ease-out-cubic">
          Operating at the convergence of brand, strategy, marketing, content,
          thought leadership, and business growth, LUMOS provides integrated
          advisory services that empower organizations to navigate complexity,
          unlock new opportunities, and create enduring value. We don't simply
          offer recommendations; we work alongside our clients to shape strategy,
          strengthen market positioning, and accelerate execution.
        </p>
        <p className="advisory-p3" data-aos="fade-left" data-aos-duration="900" data-aos-easing="ease-out-cubic">
          Our consultative approach is rooted in deep industry expertise,
          business intelligence, and a holistic understanding of organizational
          growth. Whether defining a brand's purpose, developing market
          expansion strategies, building leadership visibility, driving business
          transformation, or creating impactful stakeholder engagement, we
          deliver solutions that are practical, insightful, and
          results-oriented.
        </p>
        <p className="advisory-p4" data-aos="fade-left" data-aos-duration="900" data-aos-easing="ease-out-cubic">
          Serving organizations across diverse industries, as well as founders,
          executives, and thought leaders, LUMOS helps clients build stronger
          brands, sharper strategies, and sustainable competitive advantage.
          Every engagement is designed to create lasting impact, strengthen
          brand equity, and position businesses for long-term success in an
          increasingly dynamic marketplace.
        </p>
      </div>
    </div>

    <div className="advisory-approach-sec">
      <div className="container">
        <div className="row">
          <div className="col-lg-12 col-md-12 col-sm-12 col-12">
            <div className="advisory-approach-content" data-aos="fade-up" data-aos-duration="900" data-aos-easing="ease-out-cubic">
              <h2>Our Approach</h2>
              <span className="approach-highlight">Insight-Led. Strategy-Driven. Outcome-Focused.</span>
              <p className="approach-desc">
                Every engagement at Lumos begins with a deep understanding of
                your business: your market, your audience, your challenges, and
                your ambition. From there, we design integrated solutions that
                are not only creative, but commercially effective.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="advisory-capabilities-sec">
      <div className="container">
        <h2>What We Do</h2>
        <div className="row advisory-capabilities-grid">
          {/*  Card 1  */}
          <div className="col-lg-4 col-md-6 col-sm-12 col-12" data-aos="fade-up" data-aos-delay="100" data-aos-duration="800">
            <div className="advisory-card">
              <div className="card-num">01</div>
              <h4>Branding & Positioning</h4>
              <p className="card-intro">
                We help organisations articulate a compelling identity that
                stands out in competitive markets.
              </p>
              <ul>
                <li>Brand strategy and architecture</li>
                <li>Positioning and differentiation frameworks</li>
                <li>Brand identity systems (verbal and visual)</li>
                <li>Rebranding and transformation initiatives</li>
              </ul>
              <div className="outcome-box">
                <strong>Outcome:</strong> A distinct, credible, and scalable
                brand that resonates with your audience and aligns with your
                business goals.
              </div>
            </div>
          </div>
          {/*  Card 2  */}
          <div className="col-lg-4 col-md-6 col-sm-12 col-12" data-aos="fade-up" data-aos-delay="200" data-aos-duration="800">
            <div className="advisory-card">
              <div className="card-num">02</div>
              <h4>Marketing Strategy & Execution</h4>
              <p className="card-intro">
                We design marketing ecosystems that connect brand purpose with
                performance.
              </p>
              <ul>
                <li>Integrated marketing strategy</li>
                <li>Digital and omnichannel campaigns</li>
                <li>Go-to-market planning</li>
                <li>Customer journey design and optimization</li>
              </ul>
              <div className="outcome-box">
                <strong>Outcome:</strong> Cohesive marketing that drives
                awareness, engagement, and conversion.
              </div>
            </div>
          </div>
          {/*  Card 3  */}
          <div className="col-lg-4 col-md-6 col-sm-12 col-12" data-aos="fade-up" data-aos-delay="300" data-aos-duration="800">
            <div className="advisory-card">
              <div className="card-num">03</div>
              <h4>Content Strategy & Creation</h4>
              <p className="card-intro">
                Content is not just communication; it is influence. We craft
                content that builds authority, trust, and engagement.
              </p>
              <ul>
                <li>Content strategy and editorial frameworks</li>
                <li>Long-form and short-form content development</li>
                <li>Website, blog, and social media content</li>
                <li>Corporate storytelling and brand narratives</li>
              </ul>
              <div className="outcome-box">
                <strong>Outcome:</strong> High-impact content that informs,
                inspires, and drives action.
              </div>
            </div>
          </div>
          {/*  Card 4  */}
          <div className="col-lg-4 col-md-6 col-sm-12 col-12" data-aos="fade-up" data-aos-delay="400" data-aos-duration="800">
            <div className="advisory-card">
              <div className="card-num">04</div>
              <h4>Thought Leadership Development</h4>
              <p className="card-intro">
                We position leaders and organisations as credible voices in
                their domain.
              </p>
              <ul>
                <li>Executive positioning and personal branding</li>
                <li>Thought leadership platforms and content series</li>
                <li>Whitepapers, articles, and keynote narratives</li>
                <li>LinkedIn and digital authority building</li>
              </ul>
              <div className="outcome-box">
                <strong>Outcome:</strong> Enhanced credibility, visibility, and
                influence in your industry.
              </div>
            </div>
          </div>
          {/*  Card 5  */}
          <div className="col-lg-4 col-md-6 col-sm-12 col-12" data-aos="fade-up" data-aos-delay="500" data-aos-duration="800">
            <div className="advisory-card">
              <div className="card-num">05</div>
              <h4>Business Development & Growth Advisory</h4>
              <p className="card-intro">
                We go beyond brand and marketing to support tangible business
                expansion.
              </p>
              <ul>
                <li>Market entry and expansion strategies</li>
                <li>Partnership and ecosystem development</li>
                <li>Sales enablement content and frameworks</li>
                <li>Strategic growth planning</li>
                <li>Brand Reputation management</li>
              </ul>
              <div className="outcome-box">
                <strong>Outcome:</strong> Structured pathways to revenue growth
                and market leadership.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/*  ADVISORY & CONSULTING EXPERTISE SECTION  */}
    <div className="container advisory-expertise-section">
      <div className="row">
        <div className="col-lg-12 col-md-12 col-sm-12 col-12">
          <h3 data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
            OUR ADVISORY & CONSULTING EXPERTISE
          </h3>
          <div className="row justify-content-center advisory-expertise-row">
            <div className="col-lg-3 col-md-4 col-sm-6 col-6">
              <div className="advisory-expertise-card" data-aos="fade-up" data-aos-delay="50">
                <span className="icon-wrap"><i className="fas fa-chart-line"></i></span>
                <h5>Business Strategy & Growth Consulting</h5>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-6 col-6">
              <div className="advisory-expertise-card" data-aos="fade-up" data-aos-delay="100">
                <span className="icon-wrap"><i className="fas fa-bullseye"></i></span>
                <h5>Brand Strategy & Positioning</h5>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-6 col-6">
              <div className="advisory-expertise-card" data-aos="fade-up" data-aos-delay="150">
                <span className="icon-wrap"><i className="fas fa-route"></i></span>
                <h5>Marketing Strategy & Go-to-Market Planning</h5>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-6 col-6">
              <div className="advisory-expertise-card" data-aos="fade-up" data-aos-delay="200">
                <span className="icon-wrap"><i className="fas fa-sync-alt"></i></span>
                <h5>Business Transformation & Change Advisory</h5>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-6 col-6">
              <div className="advisory-expertise-card" data-aos="fade-up" data-aos-delay="250">
                <span className="icon-wrap"><i className="fas fa-user-tie"></i></span>
                <h5>Thought Leadership & Executive Positioning</h5>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-6 col-6">
              <div className="advisory-expertise-card" data-aos="fade-up" data-aos-delay="300">
                <span className="icon-wrap"><i className="fas fa-comments"></i></span>
                <h5>Corporate Communications & Reputation Strategy</h5>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-6 col-6">
              <div className="advisory-expertise-card" data-aos="fade-up" data-aos-delay="350">
                <span className="icon-wrap"><i className="fas fa-search"></i></span>
                <h5>Market Research & Strategic Insights</h5>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-6 col-6">
              <div className="advisory-expertise-card" data-aos="fade-up" data-aos-delay="400">
                <span className="icon-wrap"><i className="fas fa-users"></i></span>
                <h5>Customer Experience & Engagement Strategy</h5>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-6 col-6">
              <div className="advisory-expertise-card" data-aos="fade-up" data-aos-delay="450">
                <span className="icon-wrap"><i className="fas fa-lightbulb"></i></span>
                <h5>Innovation & Business Development</h5>
              </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-6 col-6">
              <div className="advisory-expertise-card" data-aos="fade-up" data-aos-delay="500">
                <span className="icon-wrap"><i className="fas fa-graduation-cap"></i></span>
                <h5>Leadership Advisory & Strategic Mentoring</h5>
              </div>
            </div>
          </div>
          <div className="advisory-expertise-footer-text" data-aos="fade-up" data-aos-delay="550" data-aos-duration="900" data-aos-easing="ease-out-cubic">
            <p>
              At LUMOS, we believe enduring growth happens where brand,
              strategy, and execution converge. We help organizations define
              their future, build lasting value, and lead with confidence in a
              world of constant change.
            </p>
          </div>
        </div>
      </div>
    </div>

    <div className="advisory-highlights-sec">
      <div className="container">
        <div className="row">
          {/*  Who We Work With  */}
          <div className="col-lg-6 col-md-12 col-sm-12 col-12" data-aos="fade-right" data-aos-duration="800">
            <div className="advisory-work-with">
              <h2>Who We Work With</h2>
              <div className="work-with-list">
                <div className="work-with-item">
                  <i className="fas fa-chart-line"></i>
                  <span>Growth-stage companies seeking scale</span>
                </div>
                <div className="work-with-item">
                  <i className="fas fa-sync-alt"></i>
                  <span>Established enterprises undergoing transformation</span>
                </div>
                <div className="work-with-item">
                  <i className="fas fa-user-tie"></i>
                  <span>Founders and leaders building influence</span>
                </div>
                <div className="work-with-item">
                  <i className="fas fa-globe"></i>
                  <span>Global organisations entering new markets</span>
                </div>
              </div>
            </div>
          </div>
          {/*  Why Lumos  */}
          <div className="col-lg-6 col-md-12 col-sm-12 col-12" data-aos="fade-left" data-aos-duration="800">
            <div className="advisory-why-lumos">
              <h2>Why Lumos</h2>
              <div className="row advisory-why-grid">
                <div className="col-lg-6 col-md-6 col-sm-12 col-12">
                  <div className="why-lumos-card">
                    <h4><i className="fas fa-cubes"></i> Integrated Expertise</h4>
                    <p>Strategy, storytelling, and growth under one roof.</p>
                  </div>
                </div>
                <div className="col-lg-6 col-md-6 col-sm-12 col-12">
                  <div className="why-lumos-card">
                    <h4>
                      <i className="fas fa-globe-americas"></i> Global Perspective
                    </h4>
                    <p>Solutions designed for diverse markets and audiences.</p>
                  </div>
                </div>
                <div className="col-lg-6 col-md-6 col-sm-12 col-12">
                  <div className="why-lumos-card">
                    <h4><i className="fas fa-award"></i> Senior-Led Engagements</h4>
                    <p>Deep experience across industries and domains.</p>
                  </div>
                </div>
                <div className="col-lg-6 col-md-6 col-sm-12 col-12">
                  <div className="why-lumos-card">
                    <h4><i className="fas fa-bullseye"></i> Outcome Orientation</h4>
                    <p>Every initiative aligned to measurable impact.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="advisory-cta-sec">
      <div className="container">
        <div className="row">
          <div className="col-lg-12 col-md-12 col-sm-12 col-12" data-aos="fade-up" data-aos-duration="800">
            <div className="advisory-cta-content">
              <p className="cta-primary-text">
                Whether you are redefining your brand, expanding your market, or
                elevating your voice, Lumos is your partner in progress.
              </p>
              <p className="cta-secondary-text">
                Connect with us to begin your journey.
              </p>
              <div className="cta-btn-wrapper">
                <a href="/contact" className="advisory-cta-btn">
                  Connect with us
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </WebsiteLayout>
  );
}
