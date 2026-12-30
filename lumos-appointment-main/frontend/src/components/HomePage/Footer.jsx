import "./Footer.css";

const SOCIAL_LINKS = [
  {
    label: "Follow us on LinkedIn",
    href: "https://www.linkedin.com/company/animika-studios",
    iconClass: "fab fa-linkedin",
  },
  {
    label: "Follow us on Instagram",
    href: "https://www.instagram.com/lumosanimikastudios/?next=%2F",
    iconClass: "fab fa-instagram",
  },
  {
    label: "Follow us on Facebook",
    href: "https://www.facebook.com/share/1DbsSV1mrX/?mibextid=LQQJ4d",
    iconClass: "fab fa-facebook",
  },
  {
    label: "Subscribe to our YouTube channel",
    href: "https://www.youtube.com/@lumosindia7010",
    iconClass: "fab fa-youtube",
  },
];

function Footer() {
  return (
    <footer className="lumos-footer-copy">
      <p className="lumos-footer-copy__text">
        © Lumos 2003-2026.
        <br className="lumos-footer-copy__break lumos-footer-copy__break--narrow" />
        A Division Of{" "}
        <span className="lumos-footer-copy__company">Animika Studios Pvt. Ltd.</span>
        <br className="lumos-footer-copy__break" />
        All Rights Reserved.
      </p>

      <p className="lumos-footer-copy__social" aria-label="Follow Lumos on social media">
        {SOCIAL_LINKS.map(({ label, href, iconClass }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
          >
            <i className={iconClass} aria-hidden="true" />
            <span className="sr-only">{label}</span>
          </a>
        ))}
      </p>
    </footer>
  );
}

export default Footer;
