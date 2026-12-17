import { SITE, LINKS } from "./config.js";
import { InstagramIcon, WebsiteIcon, WhatsAppIcon, ArrowIcon } from "./icons.jsx";

const ICONS = {
  instagram: InstagramIcon,
  website: WebsiteIcon,
  whatsapp: WhatsAppIcon,
};

function GlassButton({ link }) {
  const Icon = ICONS[link.id];
  return (
    <li>
      <a
        className="glass-btn"
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${link.pre} ${link.name}`}
      >
        <span className="gb-icon">
          <Icon />
        </span>
        <span className="gb-divider" aria-hidden="true" />
        <span className="gb-text">
          <span className="gb-pre">{link.pre}</span>
          <span className="gb-name">{link.name}</span>
        </span>
        <span className="gb-arrow" aria-hidden="true">
          <ArrowIcon />
        </span>
      </a>
    </li>
  );
}

export default function App() {
  const logoSrc = `${import.meta.env.BASE_URL}${SITE.logo}`;

  return (
    <main className="page">
      <div className="stack">
        <img className="logo" src={logoSrc} alt={`${SITE.brand} - Ideas Crafted Beautifully`} />

        <div className="eyebrow">
          <span className="rule" />
          <span className="eyebrow-text">{SITE.eyebrow}</span>
          <span className="rule" />
        </div>

        <h1>
          <span className="h-top">{SITE.headingTop}</span>
          <span className="h-accent">{SITE.headingAccent}</span>
        </h1>

        <p className="sub">{SITE.subtitle}</p>

        <div className="stage">
          <div className="backdrop" aria-hidden="true">
            <span className="orb orb-a" />
            <span className="orb orb-b" />
          </div>

          <ul className="links">
            {LINKS.map((l) => (
              <GlassButton key={l.id} link={l} />
            ))}
          </ul>
        </div>

        <footer className="foot">
          <div className="eyebrow foot-row">
            <span className="rule" />
            <span className="foot-brand">{SITE.brand}</span>
            <span className="rule" />
          </div>
          <span className="foot-since">{SITE.experience}</span>
        </footer>
      </div>
    </main>
  );
}
