import WebsiteLayout from "../WebsiteLayout.jsx";

export default function SitemapPage() {
  return (
    <WebsiteLayout
      title="Sitemap"
      description="Lumos | Sitemap. Discover how Lumos, a division of Animika Studios, helps brands unlock growth through full-funnel marketing, creative design, and business strategy."
      bodyClass=""
      htmlClass=""
    >
      <div className="container">
      <div className="row">
        <div className="col-lg-12">
          <nav aria-label="breadcrumb" data-aos="fade-down" data-aos-duration="700" data-aos-easing="ease-out-cubic">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <a href="/">Home</a>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                Sitemap
              </li>
            </ol>
          </nav>
        </div>
      </div>
    </div>
    <div id="inner-padding">
      <div className="container mb-5">
        <div className="heading" data-aos="fade-down" data-aos-duration="900" data-aos-easing="ease-out-cubic">
          <h1>Sitemap</h1>
          <p>Explore the complete structure of the Lumos website and easily navigate through our services, industry expertise, resources, company information, and important policies. Use the sitemap to find relevant pages and discover more about our branding, technology, marketing, content, SEO, consulting, and other business solutions.</p>
        </div>
        <div className="row">
          <div className="col-lg-12 col-md-12 col-sm-12 col-12">
            <div className="sitemap" data-aos="fade-up" data-aos-delay="150" data-aos-duration="900" data-aos-easing="ease-out-cubic">
              <ul>
                <li data-aos="fade-up" data-aos-duration="700" data-aos-easing="ease-out-cubic">
                  <a className="rootNode" href="/">Home</a>
                </li>
                {/*  About Section  */}
                <li data-aos="fade-up" data-aos-delay="100" data-aos-duration="700" data-aos-easing="ease-out-cubic">
                  <a className="parentNode" href="/about-lumos">About</a>
                  <ul>
                    <li>
                      <a href="/about-lumos">About Lumos</a>
                    </li>
                    <li>
                      <a href="/lumos-team">Leadership</a>
                    </li>
                  </ul>
                </li>
                {/*  Industries  */}
                <li data-aos="fade-up" data-aos-delay="150" data-aos-duration="700" data-aos-easing="ease-out-cubic">
                  <a className="parentNode" href="/industries">Industries</a>
                </li>
                {/*  Services  */}
                <li data-aos="fade-up" data-aos-delay="200" data-aos-duration="700" data-aos-easing="ease-out-cubic">
                  <a className="parentNode">Services</a>
                  <ul>
                    <li>
                      <a href="/brandingservices">Branding</a>
                    </li>
                    <li>
                      <a href="/technologyservices">Technology</a>
                    </li>
                    <li>
                      <a href="/marketingservices">Marketing</a>
                    </li>
                    <li>
                      <a href="/contentservices">Content</a>
                    </li>
                    <li>
                      <a href="/content-seostrategy">Content & SEO Strategy</a>
                    </li>
                  </ul>
                </li>
                {/*  Consultative Services  */}
                <li data-aos="fade-up" data-aos-delay="250" data-aos-duration="700" data-aos-easing="ease-out-cubic">
                  <a className="parentNode">Consultative Services</a>
                  <ul>
                    <li>
                      <a href="/thought-leadership">Thought Leadership</a>
                    </li>
                    <li>
                      <a href="/social-impact-marketing">Social Impact Marketing</a>
                    </li>
                    <li>
                      <a href="/advisory-and-consulting">
                        Advisory & Consulting
                      </a>
                    </li>
                  </ul>
                </li>
                {/*  Resources  */}
                <li data-aos="fade-up" data-aos-delay="300" data-aos-duration="700" data-aos-easing="ease-out-cubic">
                  <a className="parentNode">Resources</a>
                  <ul>
                    <li>
                      <a href="/services-articles">Articles</a>
                    </li>
                    <li>
                      <a href="/clients">Clients</a>
                    </li>
                    <li>
                      <a href="/publication-design">Publications</a>
                    </li>
                    <li>
                      <a href="/lumos-events">Events</a>
                    </li>
                    <li>
                      <a href="/videos">Videos</a>
                    </li>
                  </ul>
                </li>
                {/*  Contact  */}
                <li data-aos="fade-up" data-aos-delay="350" data-aos-duration="700" data-aos-easing="ease-out-cubic">
                  <a className="parentNode" href="/contact">Contact</a>
                </li>
                {/*  Policies  */}
                <li data-aos="fade-up" data-aos-delay="100" data-aos-duration="400" data-aos-easing="ease-out-cubic">
                  <a className="parentNode" href="/sitemap">Sitemap</a>
                </li>
                <li data-aos="fade-up" data-aos-delay="450" data-aos-duration="700" data-aos-easing="ease-out-cubic">
                  <a className="parentNode" href="/terms-and-conditions">
                    Terms & Conditions
                  </a>
                </li>
                <li data-aos="fade-up" data-aos-delay="500" data-aos-duration="700" data-aos-easing="ease-out-cubic">
                  <a className="parentNode" href="/privacy-policy">Privacy Policy</a>
                </li>
                <li data-aos="fade-up" data-aos-delay="550" data-aos-duration="700" data-aos-easing="ease-out-cubic">
                  <a className="parentNode" href="/cancellation-and-refund-policy">
                    Cancellation & Refund Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
    </WebsiteLayout>
  );
}
