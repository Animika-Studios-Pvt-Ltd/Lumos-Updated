import WebsiteLayout from "../WebsiteLayout.jsx";
import { useEffect } from "react";

export default function BusinessBrandStrategyPage() {
  useEffect(() => {
    import("../banner-3d.js").then((mod) => mod.initGlobe3d());
  }, []);

  return (
    <WebsiteLayout
      title="Business Brand Strategy | Lumos"
      description="Lumos | Why Brand Intelligence Matters More Than Ever. Discover how Lumos, a division of Animika Studios, helps brands unlock growth through full-funnel marketing, creative design, and business strategy."
      bodyClass=""
      htmlClass=""
    >
      {/* ---------------------- HERO SECTION --------------------- */}
  <section className="palowise-hero">
    <div className="container palowise-hero-inner">
      <div className="row align-items-center">
        <div className="col-lg-7 palowise-hero-copy" data-aos="fade-right" data-aos-duration="800" data-aos-easing="ease-out-cubic">
          <span>Social intelligence, shaped for India</span>
          <h1>Global AI Capabilities, Activated Locally.</h1>
          <p>
            Palowise has entered the Indian market through a strategic
            partnership with Lumos, bringing advanced social and web
            intelligence, sentiment and emotion analysis, trend detection,
            influencer analytics, and reputation monitoring & analytics to
            local brands, agencies, and organisations.
          </p>
          <div className="palowise-hero-actions">
            <a href="/contact" target="_blank" rel="noopener noreferrer" className="button">Speak with Lumos</a>
          </div>
        </div>

        <div className="col-lg-5 text-center" data-aos="fade-left" data-aos-duration="800" data-aos-easing="ease-out-cubic">
          <div className="palowise-hero-globe-wrap">
            <div className="globe-3d-shell">
              <div id="globe3d"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  {/*  Globe Script Injection  */}
  

  {/* ---------------------- BREADCRUMBS ---------------------- */}
  <div className="container">
    <div className="row">
      <div className="col-12">
        <nav aria-label="breadcrumb" data-aos="fade-down" data-aos-duration="700" data-aos-easing="ease-out-cubic">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <a href="/">Home</a>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Palowise
            </li>
          </ol>
        </nav>
      </div>
    </div>
  </div>

  {/* ----------------------- PARTNERSHIP SHOWCASE ---------------------- */}
  <section className="partnership-section" id="partnership">
    <div className="container">
      <div className="row align-items-center">
        <div className="col-lg-6" data-aos="fade-right" data-aos-duration="800" data-aos-easing="ease-out-cubic">
          <h2>A Strategic Partnership <br />Built for India</h2>
          <p>
            India is one of the most dynamic digital markets in the world. To
            serve it effectively, Lumos is partnering with Palowise, an
            advanced AI-powered social media intelligence and analytics
            platform, to combine strong local market expertise with
            global-scale digital intelligence, consumer insights, trend
            analysis, influencer analytics, and real-time PR monitoring
            capabilities.
          </p>
          <ul>
            <li>
              <i className="fas fa-check-circle"></i>
              <span><strong>Lumos Representation:</strong> Lumos officially
                represents Palowise in India and supports local brands,
                agencies, and organisations.</span>
            </li>
            <li>
              <i className="fas fa-check-circle"></i>
              <span><strong>Full Stack Access:</strong> Indian clients gain full,
                unthrottled access to the complete Palowise analytics and
                intelligence stack.</span>
            </li>
            <li>
              <i className="fas fa-check-circle"></i>
              <span><strong>Noise to Value:</strong> Together, we help teams move
                from raw data and online noise to clear, actionable decision
                support.</span>
            </li>
          </ul>
          <div className="partnership-cta">
            <a href="/contact" className="button">Wish to Know Your Brand's Share of Voice</a>
          </div>
        </div>
        <div className="col-lg-6 text-center" data-aos="fade-left" data-aos-duration="800" data-aos-easing="ease-out-cubic">
          <div className="partnership-img">
            <img src="/static/lumos-in/palo.png" alt="Palo for Business Brand Strategy brand identity and marketing assets by Lumos India" className="img-fluid" />
          </div>
        </div>
      </div>
    </div>
  </section>

  {/* ----------------------- BRAND INTELLIGENCE ----------------------- */}
  <section className="brand-intelligence-section" id="business-intelligence">
    <div className="container">
      <div className="intelligence-header" data-aos="fade-up" data-aos-duration="800">
        <h2>Brand Intelligence</h2>
        <p>
          Turn digital conversations, social posts, and web signals into
          clear, actionable brand insight.
        </p>
      </div>
      <div className="row">
        <div className="col-lg-3 col-md-6" data-aos="zoom-in" data-aos-delay="100" data-aos-duration="800" data-aos-easing="ease-out-cubic">
          <div className="bi-card">
            <h3>Understand Audiences</h3>
            <p>
              Map sentiment, emotion, topics, and themes across social media
              and the web to see what people think, feel, and care about.
            </p>
          </div>
        </div>
        <div className="col-lg-3 col-md-6" data-aos="zoom-in" data-aos-delay="200" data-aos-duration="800" data-aos-easing="ease-out-cubic">
          <div className="bi-card">
            <h3>Protect Reputation</h3>
            <p>
              Track brand perception in real-time, detect early warning signs,
              and respond before issues escalate.
            </p>
          </div>
        </div>
        <div className="col-lg-3 col-md-6" data-aos="zoom-in" data-aos-delay="300" data-aos-duration="800" data-aos-easing="ease-out-cubic">
          <div className="bi-card">
            <h3>Outpace Competitors</h3>
            <p>
              Benchmark your brand against key competitors, identify
              whitespace, and spot emerging opportunities in your category.
            </p>
          </div>
        </div>
        <div className="col-lg-3 col-md-6" data-aos="zoom-in" data-aos-delay="400" data-aos-duration="800" data-aos-easing="ease-out-cubic">
          <div className="bi-card">
            <h3>See Trends Early</h3>
            <p>
              Detect fast-moving trends, discover influential voices, and
              understand which narratives shape behavior.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  {/* ----------------------- CAPABILITIES ----------------------- */}
  <section className="capabilities-section" id="capabilities">
    <div className="container">
      <div className="row">
        <div className="col-lg-12 text-center" data-aos="fade-up" data-aos-duration="800">
          <h2>A Full Intelligence Stack for India</h2>
          <p>
            Under the Lumos-Palowise partnership, Indian clients can access a
            broad suite of AI-powered intelligence capabilities designed for
            modern marketing, communications, and insights teams.
          </p>
        </div>
      </div>

      <div className="row">
        <div className="col-md-4" data-aos="fade-up" data-aos-delay="100" data-aos-duration="800">
          <div className="capability-card">
            <h3>Sentiment Analysis</h3>
            <p>
              Understand how people feel about your brand, campaigns, and key
              topics in real time with high statistical accuracy.
            </p>
          </div>
        </div>
        <div className="col-md-4" data-aos="fade-up" data-aos-delay="200" data-aos-duration="800">
          <div className="capability-card">
            <h3>Emotion Analysis</h3>
            <p>
              Go beyond dry positive/negative scores to capture exact
              emotional tones that drive reactions and decisions.
            </p>
          </div>
        </div>
        <div className="col-md-4" data-aos="fade-up" data-aos-delay="300" data-aos-duration="800">
          <div className="capability-card">
            <h3>Topic Analysis</h3>
            <p>
              Organize millions of unstructured social and web data points
              into clean thematic hierarchies and narratives.
            </p>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="100" data-aos-duration="800">
          <div className="capability-card">
            <h3>Competition Intelligence</h3>
            <p>
              Compare performance metrics, share of voice, and brand messaging
              across competitors and categories.
            </p>
          </div>
        </div>
        <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="200" data-aos-duration="800">
          <div className="capability-card">
            <h3>Trend Detection</h3>
            <p>
              Identify emerging topics, growing hashtags, and narrative
              patterns before they reach peak visibility.
            </p>
          </div>
        </div>
        <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="300" data-aos-duration="800">
          <div className="capability-card">
            <h3>Influencer Analytics</h3>
            <p>
              Find the creators, accounts, and authoritative voices that truly
              move the needle for your audience.
            </p>
          </div>
        </div>
        <div className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay="400" data-aos-duration="800">
          <div className="capability-card">
            <h3>Reputation Management</h3>
            <p>
              Track how your brand is perceived over time across media, social
              networks, and the broader web.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  {/* ----------------------- TARGET SEGMENTS ---------------------- */}
  <section className="target-segments-section" id="target-segments">
    <div className="container">
      <div className="row">
        <div className="col-lg-12 text-center" data-aos="fade-up" data-aos-duration="800">
          <h2>Designed for Strategic Teams</h2>
          <p className="section-desc">
            The Lumos-Palowise offering in India is designed for organisations
            that rely on timely, high-quality insights to make better
            operational decisions.
          </p>
        </div>
      </div>

      <div className="row">
        <div className="col-lg-4 text-center" data-aos="fade-right" data-aos-duration="800">
          <div className="segment-card">
            <div className="card-icon"><i className="fas fa-building"></i></div>
            <h3>For Brands</h3>
            <p>
              Understand consumer perception, measure campaign impact, and
              align marketing, communications, and product decisions around a
              single intelligence source.
            </p>
          </div>
        </div>
        <div className="col-lg-4 text-center" data-aos="fade-up" data-aos-duration="800">
          <div className="segment-card">
            <div className="card-icon"><i className="fas fa-bullhorn"></i></div>
            <h3>For Agencies</h3>
            <p>
              Strengthen strategy and reporting with deeper audience insight,
              competitive benchmarking, and trend analysis that clients can
              act on immediately.
            </p>
          </div>
        </div>
        <div className="col-lg-4 text-center" data-aos="fade-left" data-aos-duration="800">
          <div className="segment-card">
            <div className="card-icon"><i className="fas fa-university"></i></div>
            <h3>For Organisations</h3>
            <p>
              Track public conversation, monitor issues and themes, and
              support more informed communications, advocacy, and
              policy-related decisions.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  {/* ----------------------- FAQ SECTION ----------------------- */}
  <section className="faq-section" id="faq">
    <div className="container">
      <div className="row">
        <div className="col-lg-12 text-center" data-aos="fade-up" data-aos-duration="800">
          <h2>Frequently Asked Questions</h2>
          <p>
            Everything you need to know about the Palowise India platform and
            partnership.
          </p>
        </div>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-9" data-aos="fade-up" data-aos-duration="800">
          <div className="accordion-item">
            <div className="accordion-header active">Who is Palowise?</div>
            <div className="accordion-content open">
              Palowise is an award-winning European AI-powered social media
              intelligence and analytics company headquartered in Athens. We
              help organisations turn digital conversations and online content
              into clear, actionable brand insight.
            </div>
          </div>

          <div className="accordion-item">
            <div className="accordion-header">Who is Lumos?</div>
            <div className="accordion-content">
              Lumos is a Bengaluru-based digital marketing solutions and
              technology consulting agency. We support leading brands,
              agencies, and organisations in establishing their digital
              presence, executing strategic communications, and implementing
              high-impact campaigns.
            </div>
          </div>

          <div className="accordion-item">
            <div className="accordion-header">
              What does the partnership with Lumos mean for Indian clients?
            </div>
            <div className="accordion-content">
              It means that Indian brands, agencies, and organisations can
              access the full Palowise platform with dedicated local
              representation and support from Lumos, including onboarding,
              custom integration, training, and strategic guidance.
            </div>
          </div>

          <div className="accordion-item">
            <div className="accordion-header">
              Which capabilities are available in India?
            </div>
            <div className="accordion-content">
              Indian clients can access sentiment and emotion analysis, topic
              and theme analysis, competitive intelligence, trend detection,
              influencer analytics, reputation monitoring, and broader web and
              social intelligence, all through a single dashboard.
            </div>
          </div>

          <div className="accordion-item">
            <div className="accordion-header">
              Who is this solution best suited for?
            </div>
            <div className="accordion-content">
              The solution is ideal for brands, agencies, and organisations
              that need timely, high-fidelity insight to guide marketing,
              communications, reputation management, and strategic
              decision-making in the fast-moving Indian market.
            </div>
          </div>

          <div className="accordion-item">
            <div className="accordion-header">How do we get started?</div>
            <div className="accordion-content">
              You can book a demo or speak directly with our India team via
              Lumos. We will walk you through the platform, discuss your
              specific needs, and recommend an onboarding path that fits your
              team.
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
    </WebsiteLayout>
  );
}
