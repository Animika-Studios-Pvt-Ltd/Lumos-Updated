import WebsiteLayout from "../WebsiteLayout.jsx";

export default function LumosAllEventsPage() {
  return (
    <WebsiteLayout
      title="Events & Activities | Lumos Marketing & Branding"
      description="Lumos | All Events. Discover how Lumos, a division of Animika Studios, helps brands unlock growth through full-funnel marketing, creative design, and business strategy."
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
              <a href="/">Resources</a>
            </li>
            <li className="breadcrumb-item">
              <a href="/lumos-events">Events</a>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              All Events
            </li>
          </ol>
        </nav>
      </div>
    </div>
    {/*  Events Section  */}
    <div className="all-events-section">
      <div className="container">
        <h1 className="all-events-heading" data-aos="fade-up" data-aos-duration="800" data-aos-easing="ease-out-cubic">
          All Events
        </h1>
        <p>Events create opportunities for learning, networking, collaboration, and meaningful conversations. They bring together industry professionals, business leaders, entrepreneurs, and communities to exchange ideas, share experiences, and explore new perspectives that inspire growth and innovation.</p>
        <p>Lumos actively participates in and supports events that encourage leadership, business transformation, personal development, and knowledge sharing. From industry conferences and business forums to thought leadership sessions and community initiatives, these events reflect our commitment to creating meaningful engagement beyond branding and marketing.</p>
        <p>Each event represents an opportunity to connect with diverse audiences, encourage collaboration, and contribute to conversations that drive positive change. Through strategic participation and creative support, we help transform events into memorable experiences that leave a lasting impact on attendees.</p>
        <p>Explore our events to discover the initiatives, knowledge-sharing sessions, and industry engagements that reflect Lumos passion for innovation, leadership, and business excellence.</p>
        {/*  Event 5  */}
        <div className="all-events-card" id="event5" data-aos="fade-up" data-aos-duration="900" data-aos-easing="ease-out-cubic">
          <div className="all-events-header-row">
            <div className="all-events-img-col" data-aos="fade-right" data-aos-duration="900" data-aos-easing="ease-out-cubic">
              <img src="/static/lumos-in/lak-vac-cirak-event-main.webp" className="img-fluid rounded shadow" alt="Lak Vac Cirak Event Main for Lumos All Events brand identity and marketing assets by Lumos India" />
            </div>
            <div className="all-events-info-col" data-aos="fade-left" data-aos-duration="900" data-aos-easing="ease-out-cubic">
              <h2 className="all-events-title">
                Enhance Productivity and Efficiency
              </h2>
              <p>
                <strong>Date:</strong>{" "}
                20th September, 2025
                <br />
                <strong>Venue:</strong>{" "}
                Rotary Udyog, Peenya Industrial Area, Bengaluru.
              </p>
            </div>
          </div>
          <div className="all-events-gallery">
            <div className="all-events-gallery-item" data-aos="zoom-in" data-aos-delay="150" data-aos-duration="800" data-aos-easing="ease-out-cubic">
              <img src="/static/lumos-in/lak-vac-cirak-event.webp" className="img-fluid" alt="Lak Vac Cirak Event for Lumos All Events brand identity and marketing assets by Lumos India's Make Life Meaningful event" />
            </div>
            <div className="all-events-gallery-item" data-aos="zoom-in" data-aos-delay="250" data-aos-duration="800" data-aos-easing="ease-out-cubic">
              <img src="/static/lumos-in/lak-vac-cirak-event-1.webp" className="img-fluid" alt="Lak Vac Cirak Event 1 for Lumos All Events brand identity and marketing assets by Lumos India's Make Life Meaningful event" />
            </div>
            <div className="all-events-gallery-item" data-aos="zoom-in" data-aos-delay="350" data-aos-duration="800" data-aos-easing="ease-out-cubic">
              <img src="/static/lumos-in/lak-vac-cirak-event-2.webp" className="img-fluid" alt="Lak Vac Cirak Event 2 for Lumos All Events brand identity and marketing assets by Lumos India's Make Life Meaningful event" />
            </div>
            <div className="all-events-gallery-item" data-aos="zoom-in" data-aos-delay="450" data-aos-duration="800" data-aos-easing="ease-out-cubic">
              <img src="/static/lumos-in/lak-vac-cirak-event-3.webp" className="img-fluid" alt="Lak Vac Cirak Event 3 for Lumos All Events brand identity and marketing assets by Lumos India's Make Life Meaningful event" />
            </div>
          </div>
        </div>
        {/*  Event 1  */}
        <div className="all-events-card" id="event1" data-aos="fade-up" data-aos-duration="900" data-aos-easing="ease-out-cubic">
          <div className="all-events-header-row">
            <div className="all-events-img-col" data-aos="fade-right" data-aos-duration="900" data-aos-easing="ease-out-cubic">
              <img src="/static/lumos-in/rotary.webp" className="img-fluid rounded shadow" alt="Rotary for Lumos All Events brand identity and marketing assets by Lumos India's Make Life Meaningful" />
            </div>
            <div className="all-events-info-col" data-aos="fade-left" data-aos-duration="900" data-aos-easing="ease-out-cubic">
              <h2 className="all-events-title">Let's Make Life Meaningful</h2>
              <p>
                <strong>Date:</strong>{" "}
                13th August, 2025
                <br />
                <strong>Venue:</strong>{" "}
                The Auditorium, Seshadripuram Academy of Business Studies,
                Bengaluru.
              </p>
            </div>
          </div>
          <div className="all-events-gallery">
            <div className="all-events-gallery-item" data-aos="zoom-in" data-aos-delay="150" data-aos-duration="800" data-aos-easing="ease-out-cubic">
              <img src="/static/lumos-in/rotary-event-image.webp" className="img-fluid" alt="Rotary Event Image for Lumos All Events brand identity and marketing assets by Lumos India's Make Life Meaningful event" />
            </div>
            <div className="all-events-gallery-item" data-aos="zoom-in" data-aos-delay="250" data-aos-duration="800" data-aos-easing="ease-out-cubic">
              <img src="/static/lumos-in/rotary-event-image2.webp" className="img-fluid" alt="Rotary Event Image2 for Lumos All Events brand identity and marketing assets by Lumos India's Make Life Meaningful event" />
            </div>
          </div>
        </div>
        {/*  Event 2  */}
        <div className="all-events-card" id="event2" data-aos="fade-up" data-aos-duration="900" data-aos-easing="ease-out-cubic">
          <div className="all-events-header-row">
            <div className="all-events-img-col" data-aos="fade-right" data-aos-duration="900" data-aos-easing="ease-out-cubic">
              <img src="/static/lumos-in/bharatnomics.webp" className="img-fluid rounded shadow" alt="Bharatnomics for Lumos All Events brand identity and marketing assets by Lumos India" />
            </div>
            <div className="all-events-info-col" data-aos="fade-left" data-aos-duration="900" data-aos-easing="ease-out-cubic">
              <h2 className="all-events-title">Making Life Meaningful</h2>
              <p>
                <strong>Date:</strong>{" "}
                08th August, 2025
                <br />
                <strong>Venue:</strong>{" "}
                Prestige Falcon Towers, Brunton Road, off MG Road, Bengaluru.
              </p>
            </div>
          </div>
          <div className="all-events-gallery">
            <div className="all-events-gallery-item" data-aos="zoom-in" data-aos-delay="150" data-aos-duration="800" data-aos-easing="ease-out-cubic">
              <img src="/static/lumos-in/bharatnomics-1.webp" className="img-fluid" alt="Bharatnomics 1 for Lumos All Events brand identity and marketing assets by Lumos India" />
            </div>
            <div className="all-events-gallery-item" data-aos="zoom-in" data-aos-delay="250" data-aos-duration="800" data-aos-easing="ease-out-cubic">
              <img src="/static/lumos-in/bharatnomics-2.webp" className="img-fluid" alt="Bharatnomics 2 for Lumos All Events brand identity and marketing assets by Lumos India" />
            </div>
            <div className="all-events-gallery-item" data-aos="zoom-in" data-aos-delay="350" data-aos-duration="800" data-aos-easing="ease-out-cubic">
              <img src="/static/lumos-in/bharatnomics-3.webp" className="img-fluid" alt="Bharatnomics 3 for Lumos All Events brand identity and marketing assets by Lumos India" />
            </div>
          </div>
        </div>
        {/*  Event 3  */}
        <div className="all-events-card" id="event3" data-aos="fade-up" data-aos-duration="900" data-aos-easing="ease-out-cubic">
          <div className="all-events-header-row">
            <div className="all-events-img-col" data-aos="fade-right" data-aos-duration="900" data-aos-easing="ease-out-cubic">
              <img src="/static/lumos-in/cirak-42.webp" className="img-fluid rounded shadow" alt="Cirak 42 for Lumos All Events brand identity and marketing assets by Lumos India" />
            </div>
            <div className="all-events-info-col" data-aos="fade-left" data-aos-duration="900" data-aos-easing="ease-out-cubic">
              <h2 className="all-events-title">Making Life Meaningful</h2>
              <p>
                <strong>Date:</strong>{" "}
                07th June, 2025
                <br />
                <strong>Venue:</strong>{" "}
                Nirguna Mandir, Koramangala, Bengaluru.
              </p>
            </div>
          </div>
          <div className="all-events-gallery">
            <div className="all-events-gallery-item" data-aos="zoom-in" data-aos-delay="150" data-aos-duration="800" data-aos-easing="ease-out-cubic">
              <img src="/static/lumos-in/cirak-48.webp" className="img-fluid" alt="Cirak 48 for Lumos All Events brand identity and marketing assets by Lumos India" />
            </div>
            <div className="all-events-gallery-item" data-aos="zoom-in" data-aos-delay="250" data-aos-duration="800" data-aos-easing="ease-out-cubic">
              <img src="/static/lumos-in/cirak-51.webp" className="img-fluid" alt="Cirak 51 for Lumos All Events brand identity and marketing assets by Lumos India" />
            </div>
            <div className="all-events-gallery-item" data-aos="zoom-in" data-aos-delay="350" data-aos-duration="800" data-aos-easing="ease-out-cubic">
              <img src="/static/lumos-in/cirak-15.webp" className="img-fluid" alt="Cirak 15 for Lumos All Events brand identity and marketing assets by Lumos India" />
            </div>
            <div className="all-events-gallery-item" data-aos="zoom-in" data-aos-delay="450" data-aos-duration="800" data-aos-easing="ease-out-cubic">
              <img src="/static/lumos-in/cirak-81.webp" className="img-fluid" alt="Cirak 81 for Lumos All Events brand identity and marketing assets by Lumos India" />
            </div>
            <div className="all-events-gallery-item" data-aos="zoom-in" data-aos-delay="550" data-aos-duration="800" data-aos-easing="ease-out-cubic">
              <img src="/static/lumos-in/cirak-26.webp" className="img-fluid" alt="Cirak 26 for Lumos All Events brand identity and marketing assets by Lumos India" />
            </div>
            <div className="all-events-gallery-item" data-aos="zoom-in" data-aos-delay="650" data-aos-duration="800" data-aos-easing="ease-out-cubic">
              <img src="/static/lumos-in/cirak-118.webp" className="img-fluid" alt="Cirak 118 for Lumos All Events brand identity and marketing assets by Lumos India" />
            </div>
          </div>
        </div>
      </div>
    </div>
    </WebsiteLayout>
  );
}
