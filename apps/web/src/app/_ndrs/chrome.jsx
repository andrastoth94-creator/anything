import { LOGO_ARC, LOGO_LETTERS } from './logo';
import { FACEBOOK_URL, INSTAGRAM_URL, PHONE_DISPLAY, PHONE_TEL } from './config';

export function Logo({ color = 'currentColor', width = 92 }) {
  return (
    <svg viewBox="160 222 226 59" width={width} height={(width * 59) / 226} role="img" aria-label="ndrs logó">
      <path d={LOGO_LETTERS} fill={color} />
      <path d={LOGO_ARC} fill="none" stroke={color} strokeWidth="2.4" />
    </svg>
  );
}

export function PhoneIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
    </svg>
  );
}

export function InstagramIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
    </svg>
  );
}

export function FacebookIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" />
    </svg>
  );
}

export function Header() {
  return (
    <header className="nd-header">
      <div className="nd-wrap">
        <a href="/#top" aria-label="ndrs kezdőlap" style={{ display: 'flex', color: '#16181B' }}>
          <Logo />
        </a>
        <nav className="nd-nav nd-hide-m" aria-label="Fő menü">
          <a href="/#csomagok">Csomagok</a>
          <a href="/#munkaink">Munkáink</a>
          <a href="/#foglalas">Foglalás</a>
          <a href="/#gyik">GYIK</a>
          <a href="/#kapcsolat">Kapcsolat</a>
        </nav>
        <a className="nd-icon nd-icon--first" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <InstagramIcon />
        </a>
        {FACEBOOK_URL ? (
          <a className="nd-icon" href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <FacebookIcon />
          </a>
        ) : null}
        <a className="nd-tel nd-hide-m" href={`tel:${PHONE_TEL}`}>
          <PhoneIcon />
          {PHONE_DISPLAY}
        </a>
        <a className="nd-btn nd-btn--dark nd-btn--sm" href="/#foglalas">Foglalás</a>
      </div>
    </header>
  );
}

export function Footer() {
  const contacts = [
    { k: 'Telefon', v: PHONE_DISPLAY, href: `tel:${PHONE_TEL}` },
    { k: 'Instagram', v: '@ndrswash', href: INSTAGRAM_URL, ext: true },
  ];
  if (FACEBOOK_URL) contacts.push({ k: 'Facebook', v: 'ndrs', href: FACEBOOK_URL, ext: true });
  return (
    <footer id="kapcsolat" className="nd-foot">
      <div className="nd-wrap">
        <div className="nd-foot-cta">
          <h2>Foglalj időpontot még ma.</h2>
          <a className="nd-btn nd-btn--light" href="/#foglalas">Időpontot foglalok</a>
        </div>
        <div className="nd-contact" style={{ '--cols': contacts.length }}>
          {contacts.map((c) => (
            <a key={c.k} className="lift" href={c.href} {...(c.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
              <span className="k">{c.k}</span>
              <span className="v">{c.v}</span>
            </a>
          ))}
        </div>
        <div className="nd-foot-bottom">
          <Logo color="#fff" />
          <span>© {new Date().getFullYear()} ndrs, prémium mobil autókozmetika</span>
          <a href="/adatkezeles">Adatkezelési tájékoztató</a>
        </div>
      </div>
    </footer>
  );
}

export function CallButton() {
  return (
    <a className="nd-call" href={`tel:${PHONE_TEL}`} aria-label={`Hívás: ${PHONE_DISPLAY}`}>
      <PhoneIcon size={26} />
    </a>
  );
}
