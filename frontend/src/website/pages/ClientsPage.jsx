import WebsiteLayout from "../WebsiteLayout.jsx";

export default function ClientsPage() {
  return (
    <WebsiteLayout
      title="Our Clients | Brands & Businesses | Lumos"
      description="Lumos | Clients. Discover how Lumos, a division of Animika Studios, helps brands unlock growth through full-funnel marketing, creative design, and business strategy."
      bodyClass=""
      htmlClass=""
    >
      <div className="clients-breadcrumb">
      <div className="container">
        <div className="row">
          <nav aria-label="breadcrumb" data-aos="fade-down" data-aos-duration="700" data-aos-easing="ease-out-cubic">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <a href="/">Home</a>
              </li>
              <li className="breadcrumb-item">
                <a href="/clients">Resources</a>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                Clients
              </li>
            </ol>
          </nav>
        </div>
      </div>
    </div>
    <div className="clients-page-section">
      <div className="container">
        <h1 id="title" data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
          Clients
        </h1>
        <p>At Lumos, we work with businesses and organisations across diverse industries to build stronger brands, create meaningful customer experiences, and drive sustainable growth. Our clients come from sectors including agronomy, architecture and construction, beauty and wellness, e-commerce, education, entertainment, FMCG, fashion and lifestyle, finance, hospitality, healthcare, IT and ITES, manufacturing, non-profit and spiritual organisations, research and development, real estate, sports, thought leadership, and travel and leisure.</p>
        <p>Explore our client portfolio to discover the diverse brands and businesses we have worked with across industries. From building new brand identities and digital experiences to supporting marketing campaigns and business growth initiatives, our experience reflects our ability to adapt our expertise to different sectors and business challenges.</p>
        <div className="row" data-aos="fade-up" data-aos-delay="100" data-aos-duration="1000" data-aos-easing="ease-out-cubic">
          <div className="col-lg-4 col-md-4 col-sm-4 col-12">
            <div className="nav flex-column nav-pills clients-nav-pills-custom" id="v-pills-tab" role="tablist" aria-orientation="vertical">
              <a className="nav-link active" id="unified" data-bs-toggle="pill" href="/clients#agronomy" role="tab" aria-controls="v-pills-home" aria-selected="true" tabIndex="-1">
                <span>Agronomy</span>
              </a>
              <a className="nav-link" id="unified" data-bs-toggle="pill" href="/clients#architect" role="tab" aria-controls="v-pills-home" aria-selected="true" tabIndex="-1">
                <span>Architecture & Construction</span>
              </a>

              <a className="nav-link" id="streamlined" data-bs-toggle="pill" href="/clients#beauty" role="tab" aria-controls="v-pills-profile" aria-selected="false">
                <span>Beauty & Wellness</span>
              </a>
              <a className="nav-link" id="ecommerce-tab" data-bs-toggle="pill" href="/clients#ecommerce" role="tab" aria-controls="v-pills-settings" aria-selected="false">
                <span>E-commerce</span>
              </a>
              <a className="nav-link" id="scalabale" data-bs-toggle="pill" href="/clients#education" role="tab" aria-controls="v-pills-messages" aria-selected="false" tabIndex="-1">
                <span>Education</span>
              </a>
              <a className="nav-link" id="visualization" data-bs-toggle="pill" href="/clients#entertainment" role="tab" aria-controls="v-pills-settings" aria-selected="false" tabIndex="-1">
                <span>Entertainment</span>
              </a>
              <a className="nav-link" id="advanced" data-bs-toggle="pill" href="/clients#fmcg" role="tab" aria-controls="v-pills-settings" aria-selected="false" tabIndex="-1">
                <span>FMCG</span>
              </a>
              <a className="nav-link" id="unified" data-bs-toggle="pill" href="/clients#fashion" role="tab" aria-controls="v-pills-home" aria-selected="false" tabIndex="-1">
                <span>Fashion & Lifestyle</span>
              </a>
              <a className="nav-link" id="unified" data-bs-toggle="pill" href="/clients#finance" role="tab" aria-controls="v-pills-home" aria-selected="false" tabIndex="-1">
                <span>Finance</span>
              </a>
              <a className="nav-link" id="streamlined" data-bs-toggle="pill" href="/clients#hospitality" role="tab" aria-controls="v-pills-profile" aria-selected="false">
                <span>Hospitality</span>
              </a>
              <a className="nav-link" id="scalabale" data-bs-toggle="pill" href="/clients#healthcare" role="tab" aria-controls="v-pills-messages" aria-selected="false" tabIndex="-1">
                <span>Healthcare</span>
              </a>
              <a className="nav-link" id="visualization" data-bs-toggle="pill" href="/clients#ites" role="tab" aria-controls="v-pills-settings" aria-selected="false" tabIndex="-1">
                <span>IT & ITES</span>
              </a>
              <a className="nav-link" id="advanced" data-bs-toggle="pill" href="/clients#manufacturing" role="tab" aria-controls="v-pills-settings" aria-selected="false" tabIndex="-1">
                <span>Manufacturing</span>
              </a>
              <a className="nav-link" id="unified" data-bs-toggle="pill" href="/clients#ngo" role="tab" aria-controls="v-pills-home" aria-selected="false" tabIndex="-1">
                <span>Ngo's & Spiritual Organisations</span>
              </a>
              <a className="nav-link" id="streamlined" data-bs-toggle="pill" href="/clients#research" role="tab" aria-controls="v-pills-profile" aria-selected="false">
                <span>R & D</span>
              </a>
              <a className="nav-link" id="scalabale" data-bs-toggle="pill" href="/clients#realestate" role="tab" aria-controls="v-pills-messages" aria-selected="false" tabIndex="-1">
                <span>Real Estate & Property Development</span>
              </a>
              <a className="nav-link" id="visualization" data-bs-toggle="pill" href="/clients#sports" role="tab" aria-controls="v-pills-settings" aria-selected="false" tabIndex="-1">
                <span>Sports</span>
              </a>
              <a className="nav-link" id="visualization" data-bs-toggle="pill" href="/clients#thoughtleadership" role="tab" aria-controls="v-pills-settings" aria-selected="false" tabIndex="-1">
                <span>Thought Leadership</span>
              </a>
              <a className="nav-link" id="advanced" data-bs-toggle="pill" href="/clients#travel" role="tab" aria-controls="v-pills-settings" aria-selected="false" tabIndex="-1">
                <span>Travel & Leisure</span>
              </a>
            </div>
          </div>
          <div className="col-lg-8 col-md-8 col-sm-8 col-12">
            <div className="tab-content" id="v-pills-tabContent">
              <div className="tab-pane fade active show" id="agronomy" role="tabpanel" aria-labelledby="unified">
                <div className="row">
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/nyagatare-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/niranthara-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/mef-logo.webp" className="img-fluid" alt="MEF logo design - Lumos India" />
                  </div>
                  <div className="col-lg-6 col-md-6 col-sm-6 col-12"></div>
                </div>
              </div>
              <div className="tab-pane fade" id="architect" role="tabpanel" aria-labelledby="unified">
                <h3 className="mb-3">Architecture</h3>
                <div className="row mb-5">
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/iria-logo.webp" className="img-fluid" alt="IRIA Architects logo design project by Lumos India" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/leterre-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                </div>
                <h3 className="mb-3">Construction</h3>
                <div className="row">
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/asn-group-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/melgiri-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/jayashree-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                </div>
              </div>

              <div className="tab-pane fade" id="beauty" role="tabpanel" aria-labelledby="streamlined">
                <div className="row">
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/herbal-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/sri-sugam-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/vsf-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/kerala-ayurveda-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/allovedas-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/sita-logo.webp" className="img-fluid" alt="Sita logo design - Lumos India" />
                  </div>
                  <div className="col-lg-6 col-md-6 col-sm-6 col-12"></div>
                </div>
              </div>
              <div className="tab-pane fade" id="ecommerce" role="tabpanel" aria-labelledby="ecommerce-tab">
                <div className="row">
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/sripuram-store-logo.webp" className="img-fluid" alt="Sripuram Store logo design - Lumos India" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/langshott-logo.webp" className="img-fluid" alt="Sripuram Store logo design - Lumos India" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/bonbon-logo.webp" className="img-fluid" alt="Bonbon logo design - Lumos India" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/herbal-logo.webp" className="img-fluid" alt="Herbal Destination logo design - Lumos India" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/india-incense-sticks-logo.webp" className="img-fluid" alt="India Incense Sticks logo design - Lumos India" />
                  </div>
                </div>
              </div>
              <div className="tab-pane fade" id="education" role="tabpanel" aria-labelledby="scalabale">
                <div className="row">
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/ysa-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/little-scholars-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/edu-genii-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/vidyanjali-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/narayani-vidyalaya-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/advaya-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/esd-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-9 col-md-9 col-sm-9 col-12"></div>
                </div>
              </div>
              <div className="tab-pane fade" id="entertainment" role="tabpanel" aria-labelledby="visualization">
                <div className="row">
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/ohana-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/happyness-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/first-foot-productions-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/pragnya-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                </div>
              </div>
              <div className="tab-pane fade" id="fmcg" role="tabpanel" aria-labelledby="advanced">
                <div className="row">
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/sbl-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/subhsree-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/milkywave-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/abi-group-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/bonbon-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/agathya-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/vishwam-ventures-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/india-incense-sticks-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/kelsi-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/sky-tea-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                </div>
              </div>
              <div className="tab-pane fade" id="fashion" role="tabpanel" aria-labelledby="unified">
                <div className="row">
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/madhusilks-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/audio-planet-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                </div>
              </div>
              <div className="tab-pane fade" id="finance" role="tabpanel" aria-labelledby="unified">
                <div className="row">
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/samastha-microfinance-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                </div>
              </div>
              <div className="tab-pane fade" id="hospitality" role="tabpanel" aria-labelledby="streamlined">
                <div className="row">
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/isobel-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/the-gateway-hotel.webp" className="img-fluid" alt="The Gateway Hotel for Clients brand identity and marketing assets by Lumos India" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/kerala-ayurveda-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/la-marvella-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/sri-mayyia-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/cocoon-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                </div>
              </div>
              <div className="tab-pane fade" id="healthcare" role="tabpanel" aria-labelledby="scalabale">
                <div className="row">
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/columbiaasia-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/brains-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/bgs-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/swaasthya-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/omega-hospitals-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/sri-venkateshwara-eye-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/ajnh-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/shree-lakshmi-ivf-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/dr-shobha-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>

                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/nova-medical-centers-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/joshis-logo-inner.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/beamsvilles-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/avantis-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/ramot-lv-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                </div>
              </div>
              <div className="tab-pane fade" id="ites" role="tabpanel" aria-labelledby="visualization">
                <div className="row">
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/em-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/techkey-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/paskan-design-logo.webp" className="img-fluid" alt="Paskan Design for Clients brand identity and marketing assets by Lumos India" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/wipro-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/hcl-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/crossdomain-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/bob-technologies-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/stag-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/katrasoft-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                </div>
              </div>
              <div className="tab-pane fade" id="manufacturing" role="tabpanel" aria-labelledby="visualization">
                <div className="row">
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/prominent-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/nash-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/bec-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/indus-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/cir-q-tech-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/ab-carter-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/minebea-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/bhutra-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/assam-electricals-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/innov-build-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/bsr-group-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/arv-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/sealtite-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/dimo-castings-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>

                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/sri-paving-tiling-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/trigno-engineering-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/rajas-kabel-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/agratha-mega-food-park-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/geeravani-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/lv-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/jei-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/sbl-logo.webp" className="img-fluid" alt="SBL logo design - Lumos India" />
                  </div>
                </div>
              </div>
              <div className="tab-pane fade" id="ngo" role="tabpanel" aria-labelledby="advanced">
                <h3 className="mb-3">NGO's</h3>
                <div className="row mb-5">
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/kalinga-foundation-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/diys-foundation-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/ctc-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/ctc-sanjeevini-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/spandana-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                </div>
                <h3 className="mb-3">Spiritual Organisations</h3>
                <div className="row">
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/sripuram-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/sharavanababa-foundation-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/peedam-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/saikoti-baba-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                </div>
              </div>
              <div className="tab-pane fade" id="research" role="tabpanel" aria-labelledby="unified">
                <div className="row">
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/bbs-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/complus-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/incite-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/polylavis-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/niranthara-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                </div>
              </div>
              <div className="tab-pane fade" id="realestate" role="tabpanel" aria-labelledby="streamlined">
                <div className="row">
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/shriram-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/puravankara-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/divyasree-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/mythreyi-group-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/samruddhi-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/unishire-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/bhoomi-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/varna-bhoomi-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/mef-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                </div>
              </div>
              <div className="tab-pane fade" id="sports" role="tabpanel" aria-labelledby="scalabale">
                <div className="row">
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/bluewaters-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/guts-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                </div>
              </div>
              <div className="tab-pane fade" id="thoughtleadership" role="tabpanel" aria-labelledby="visualization">
                <div className="row">
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/langshott-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/sita-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/cirak-1-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                </div>
              </div>
              <div className="tab-pane fade" id="travel" role="tabpanel" aria-labelledby="visualization">
                <div className="row">
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/vistara-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="col-lg-3 col-md-3 col-sm-3 col-12">
                    <img src="/static/lumos-in/total-travel-and-leisure-solutions-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="clients-mobile">
      <div className="container">
        <h2>Clients</h2>
        <div className="row">
          <div className="col-lg-12 col-md-12 col-sm-12 col-12">
            <div className="accordion-container">
              <div className="clients-accordion-item">
                <button className="clients-accordion-header">Agronomy</button>
                <div className="clients-accordion-content">
                  <div className="clients-image">
                    <img src="/static/lumos-in/nyagatare-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/niranthara-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/mef-logo.webp" className="img-fluid" alt="MEF logo design - Lumos India" />
                  </div>
                </div>
              </div>
              <div className="clients-accordion-item">
                <button className="clients-accordion-header">
                  Architecture & Construction
                </button>
                <div className="clients-accordion-content">
                  <div className="clients-image">
                    <h3 className="text-center mb-3">Architecture</h3>
                    <img src="/static/lumos-in/iria-logo.webp" className="img-fluid" alt="IRIA Architects logo design project by Lumos India" />
                    <img src="/static/lumos-in/leterre-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <h3 className="text-center mb-3">Construction</h3>
                    <img src="/static/lumos-in/asn-group-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/melgiri-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/jayashree-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                </div>
              </div>

              <div className="clients-accordion-item">
                <button className="clients-accordion-header">
                  Beauty & Wellness
                </button>
                <div className="clients-accordion-content">
                  <div className="clients-image">
                    <img src="/static/lumos-in/herbal-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/sri-sugam-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/vsf-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/kerala-ayurveda-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/allovedas-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/sita-logo.webp" className="img-fluid" alt="Sita logo design - Lumos India" />
                  </div>
                </div>
              </div>
              <div className="clients-accordion-item">
                <button className="clients-accordion-header">E-commerce</button>
                <div className="clients-accordion-content">
                  <div className="clients-image">
                    <img src="/static/lumos-in/sripuram-store-logo.webp" className="img-fluid" alt="Sripuram Store logo design - Lumos India" />
                    <img src="/static/lumos-in/langshott-logo.webp" className="img-fluid" alt="Sripuram Store logo design - Lumos India" />
                    <img src="/static/lumos-in/bonbon-logo.webp" className="img-fluid" alt="Bonbon logo design - Lumos India" />
                    <img src="/static/lumos-in/herbal-logo.webp" className="img-fluid" alt="Herbal Destination logo design - Lumos India" />
                    <img src="/static/lumos-in/india-incense-sticks-logo.webp" className="img-fluid" alt="India Incense Sticks logo design - Lumos India" />
                  </div>
                </div>
              </div>
              <div className="clients-accordion-item">
                <button className="clients-accordion-header">Education</button>
                <div className="clients-accordion-content">
                  <div className="clients-image">
                    <img src="/static/lumos-in/ysa-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/little-scholars-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/edu-genii-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/vidyanjali-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/narayani-vidyalaya-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/advaya-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/esd-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                </div>
              </div>
              <div className="clients-accordion-item">
                <button className="clients-accordion-header">Entertainment</button>
                <div className="clients-accordion-content">
                  <div className="clients-image">
                    <img src="/static/lumos-in/ohana-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/happyness-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/first-foot-productions-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />

                    <img src="/static/lumos-in/pragnya-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                </div>
              </div>
              <div className="clients-accordion-item">
                <button className="clients-accordion-header">FMCG</button>
                <div className="clients-accordion-content">
                  <div className="clients-image">
                    <img src="/static/lumos-in/sbl-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/subhsree-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/milkywave-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/abi-group-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/bonbon-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/agathya-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/vishwam-ventures-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/india-incense-sticks-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/kelsi-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/sky-tea-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                </div>
              </div>
              <div className="clients-accordion-item">
                <button className="clients-accordion-header">
                  Fashion & Lifestyle
                </button>
                <div className="clients-accordion-content">
                  <div className="clients-image">
                    <img src="/static/lumos-in/madhusilks-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/audio-planet-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                </div>
              </div>
              <div className="clients-accordion-item">
                <button className="clients-accordion-header">Finance</button>
                <div className="clients-accordion-content">
                  <div className="clients-image">
                    <img src="/static/lumos-in/samastha-microfinance-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                </div>
              </div>
              <div className="clients-accordion-item">
                <button className="clients-accordion-header">Hospitality</button>
                <div className="clients-accordion-content">
                  <div className="clients-image">
                    <img src="/static/lumos-in/isobel-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/the-gateway-hotel.webp" className="img-fluid" alt="The Gateway Hotel for Clients brand identity and marketing assets by Lumos India" />
                    <img src="/static/lumos-in/kerala-ayurveda-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/la-marvella-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/sri-mayyia-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/cocoon-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                </div>
              </div>
              <div className="clients-accordion-item">
                <button className="clients-accordion-header">Healthcare</button>
                <div className="clients-accordion-content">
                  <div className="clients-image">
                    <img src="/static/lumos-in/columbiaasia-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/brains-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/bgs-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/swaasthya-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/omega-hospitals-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/sri-venkateshwara-eye-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/ajnh-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/shree-lakshmi-ivf-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />

                    <img src="/static/lumos-in/dr-shobha-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />

                    <img src="/static/lumos-in/nova-medical-centers-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/joshis-logo-inner.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/beamsvilles-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/avantis-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/ramot-lv-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                </div>
              </div>
              <div className="clients-accordion-item">
                <button className="clients-accordion-header">IT & ITES</button>
                <div className="clients-accordion-content">
                  <div className="clients-image">
                    <img src="/static/lumos-in/em-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/techkey-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/paskan-design-logo.webp" className="img-fluid" alt="Paskan Design for Clients brand identity and marketing assets by Lumos India" />
                    <img src="/static/lumos-in/wipro-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/hcl-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/crossdomain-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/bob-technologies-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/stag-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/katrasoft-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                </div>
              </div>
              <div className="clients-accordion-item">
                <button className="clients-accordion-header">Manufacturing</button>
                <div className="clients-accordion-content">
                  <div className="clients-image">
                    <img src="/static/lumos-in/prominent-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/nash-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/bec-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/indus-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />

                    <img src="/static/lumos-in/cir-q-tech-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/ab-carter-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/minebea-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/bhutra-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/assam-electricals-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/innov-build-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/bsr-group-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/arv-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/sealtite-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/dimo-castings-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/sri-paving-tiling-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/trigno-engineering-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/rajas-kabel-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/agratha-mega-food-park-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/geeravani-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/lv-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/jei-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/sbl-logo.webp" className="img-fluid" alt="SBL logo design - Lumos India" />
                  </div>
                </div>
              </div>
              <div className="clients-accordion-item">
                <button className="clients-accordion-header">
                  NGO & Spiritual Organisations
                </button>
                <div className="clients-accordion-content">
                  <div className="clients-image">
                    <h3 className="text-center mb-3">NGO's</h3>
                    <img src="/static/lumos-in/kalinga-foundation-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/diys-foundation-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/ctc-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/ctc-sanjeevini-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/spandana-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <h3 className="text-center mb-3">Spiritual Organisations</h3>
                    <img src="/static/lumos-in/sripuram-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/sharavanababa-foundation-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/peedam-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/saikoti-baba-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                </div>
              </div>
              <div className="clients-accordion-item">
                <button className="clients-accordion-header">R & D</button>
                <div className="clients-accordion-content">
                  <div className="clients-image">
                    <img src="/static/lumos-in/bbs-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/complus-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/incite-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/polylavis-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/niranthara-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                </div>
              </div>
              <div className="clients-accordion-item">
                <button className="clients-accordion-header">
                  Real Estate & Property Development
                </button>
                <div className="clients-accordion-content">
                  <div className="clients-image">
                    <img src="/static/lumos-in/shriram-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/puravankara-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/divyasree-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/mythreyi-group-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/samruddhi-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/unishire-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/bhoomi-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/varna-bhoomi-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/mef-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                </div>
              </div>
              <div className="clients-accordion-item">
                <button className="clients-accordion-header">Sports</button>
                <div className="clients-accordion-content">
                  <div className="clients-image">
                    <img src="/static/lumos-in/bluewaters-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/guts-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                </div>
              </div>
              <div className="clients-accordion-item">
                <button className="clients-accordion-header">
                  Thought Leadership
                </button>
                <div className="clients-accordion-content">
                  <div className="clients-image">
                    <img src="/static/lumos-in/langshott-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/sita-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                    <img src="/static/lumos-in/cirak-1-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                </div>
              </div>
              <div className="clients-accordion-item">
                <button className="clients-accordion-header">
                  Travel & Leisure
                </button>
                <div className="clients-accordion-content">
                  <div className="clients-image">
                    <img src="/static/lumos-in/vistara-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                  <div className="clients-image">
                    <img src="/static/lumos-in/total-travel-and-leisure-solutions-logo.webp" className="img-fluid" alt="Lumos India company logo - branding and business strategy" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </WebsiteLayout>
  );
}
