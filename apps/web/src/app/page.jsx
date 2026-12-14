import { useEffect, useState } from 'react';
import '@fontsource-variable/inter/wght.css';
import '@fontsource-variable/inter-tight/wght.css';
import './_ndrs/ndrs.css';
import { CallButton, Footer, Header, InstagramIcon, PhoneIcon } from './_ndrs/chrome';
import { BEHOLD_FEED_ID, BOOKING_ENDPOINT, INSTAGRAM_URL, PHONE_DISPLAY, PHONE_TEL } from './_ndrs/config';
import { LOGO_ARC, LOGO_LETTERS } from './_ndrs/logo';

const AREAS = ['Budai kerületek', 'Budaörs', 'Törökbálint', 'Budakeszi', 'Páty', 'Telki', 'Tatabánya', 'Tata', 'Oroszlány'];

const PAIRS = [
  { title: 'Belső takarítás, utastér', before: 3, after: 4 },
  { title: 'Külső mosás, csomagtartó fedele', before: 1, after: 2 },
  { title: 'Külső mosás, hátsó lökhárító', before: 5, after: 6 },
  { title: 'Külső mosás, hátsó szélvédő', before: 9, after: 10 },
];

const IG_PHOTOS = [4, 2, 6, 10, 3, 5];

const PACKAGES = [
  {
    id: 'flash',
    name: 'Flash Shine',
    kind: 'Külső mosás',
    short: 'Külső',
    price: '10 000 Ft',
    items: ['Karcmentes kézi mosás', 'Felnik, gumik és műanyagok tisztítása', 'Bogár- és rovarmaradványok eltávolítása'],
  },
  {
    id: 'inner',
    name: 'Inner Glow',
    kind: 'Belső takarítás',
    short: 'Belső',
    price: '20 000 Ft',
    items: ['Porszívózás, textilfelületek tisztítása', 'Bőr- és műanyagfelületek ápolása', 'Ablakok belső tisztítása'],
  },
  {
    id: 'total',
    name: 'Total Care',
    kind: 'Külső és belső',
    short: 'Külső és belső',
    price: '40 000 Ft',
    popular: true,
    items: ['Teljes külső mosás, wax és gumiápolás', 'Bőrtisztítás, műanyagok ápolása', 'Porszívózás, szőnyegek és ablakok'],
  },
];

const FAQ = [
  {
    q: 'Kézi, karcmentes a mosás?',
    a: 'Igen, minden autót kézzel, karcmentes technikával tisztítok. Erősen szennyezett autónál a tisztítás több időt és extra munkát igényelhet, ami felárral járhat. Ilyenkor kérlek, jelezd előre a foglaláskor.',
  },
  {
    q: 'Mire van szükség a helyszíni mosáshoz?',
    a: 'Az autó minden oldalán körülbelül másfél méter szabad hely kell, hogy az ajtókat kényelmesen ki tudjam nyitni. Hideg időben és esőben is vállalok mosást, ilyenkor viszont fedett beálló vagy garázs szükséges.',
  },
  {
    q: 'Kárpittisztítást is vállalsz?',
    a: 'Igen, kárpittisztító géppel dolgozom. Bármelyik csomag mellé kérheted extraként, az ára 10 000 Ft-tól indul. Mivel az ár és az időigény a kárpit állapotától függ, a részleteket mindig telefonon egyeztetem veled. A bőrfelületek tisztítása a belső takarítás része.',
  },
  {
    q: 'Hogyan tudok időpontot foglalni?',
    a: BOOKING_ENDPOINT
      ? `Töltsd ki a foglalási űrlapot itt az oldalon, és 24 órán belül visszahívlak. Ha sietős, hívj bátran a ${PHONE_DISPLAY}-as számon.`
      : `Hívj bátran a ${PHONE_DISPLAY}-as számon, és telefonon egyeztetjük az időpontot. Az online foglalási űrlap hamarosan indul.`,
  },
  {
    q: 'Milyen területen dolgozol?',
    a: 'Elsősorban Budapesten, a budai kerületekben dolgozom, de a környező településekre is szívesen kimegyek. Ha máshol vagy, írj vagy hívj, és egyeztessünk.',
  },
];

const img = (n) => `/images/${n}.jpeg`;

/* ---------- Nyitókép ---------- */

function Hero() {
  return (
    <section id="top" className="nd-hero">
      <div className="nd-hero-in">
        <p className="nd-kicker up">
          <span>Prémium mobil autókozmetika</span>
          <span className="dot" aria-hidden="true">·</span>
          <span>Budapest és környéke</span>
        </p>
        <h1 className="nd-h1 up" style={{ animationDelay: '.5s' }}>Ragyogó autó, anélkül hogy kimozdulnál.</h1>
        <p className="nd-hero-p up" style={{ animationDelay: '.7s' }}>
          Odamegyek hozzád otthonra vagy a munkahelyedre, és kézzel, karcmentesen rendbe teszem az autódat kívül-belül.
        </p>
        <div className="nd-cta">
          <svg className="nd-hlogo" viewBox="141.5 220 243.5 61" aria-hidden="true">
            <g opacity="0.06">
              <path d={LOGO_LETTERS} fill="#16181B" style={{ animation: 'nd-fadein 1.6s ease .2s both' }} />
            </g>
            <path
              d={LOGO_ARC}
              fill="none"
              stroke="#0B5F66"
              strokeWidth="1.1"
              strokeDasharray="171"
              opacity="0.35"
              style={{ animation: 'nd-draw 2.2s cubic-bezier(.6,0,.2,1) .3s both' }}
            />
            <path
              d={LOGO_ARC}
              fill="none"
              stroke="#2BB3BD"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeDasharray="22 200"
              style={{ animation: 'nd-streak 3.6s cubic-bezier(.45,0,.25,1) 2.4s infinite both' }}
            />
          </svg>
          <div className="nd-cta-btns up" style={{ animationDelay: '.9s' }}>
            <a className="nd-btn nd-btn--dark" href="#foglalas">Időpontot foglalok</a>
            <a className="nd-btn nd-btn--outline" href="#csomagok">Árak 10 000 Ft-tól</a>
          </div>
        </div>
        <div className="nd-trust up" style={{ animationDelay: '1.1s' }}>
          <span><b>Kézi</b>, karcmentes mosás</span>
          <span><b>Hozzád</b> megyek</span>
          <span><b>618</b> követő az Instagramon</span>
        </div>
      </div>
    </section>
  );
}

/* ---------- Előtte és utána ---------- */

function BeforeAfter({ pair, index }) {
  const [pos, setPos] = useState(50);
  const [touched, setTouched] = useState(false);
  const delay = { animationDelay: `-${index * 1.6}s` };
  const move = (e) => {
    setPos(Number(e.target.value));
    setTouched(true);
  };
  return (
    <div className={`nd-ba${touched ? '' : ' nd-ba--auto'}`}>
      <img src={img(pair.after)} alt={`${pair.title}, utána`} loading="lazy" decoding="async" />
      <img
        className="nd-ba-before"
        src={img(pair.before)}
        alt={`${pair.title}, előtte`}
        loading="lazy"
        decoding="async"
        style={touched ? { clipPath: `inset(0 ${100 - pos}% 0 0)` } : delay}
      />
      <div className="nd-ba-line" style={touched ? { transform: `translateX(${pos}%)` } : delay}>
        <i />
        <span className="nd-ba-knob">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#16181B" strokeWidth="2" aria-hidden="true">
            <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
          </svg>
        </span>
      </div>
      <span className="nd-ba-tag nd-ba-tag--b">Előtte</span>
      <span className="nd-ba-tag nd-ba-tag--a">Utána</span>
      <input type="range" min="0" max="100" value={pos} onInput={move} onChange={move} aria-label={`${pair.title}: előtte és utána`} />
    </div>
  );
}

function BeforeAfterSection() {
  return (
    <section id="elotte-utana" className="nd-white nd-sec">
      <div className="nd-wrap">
        <div className="nd-ba-list">
          <div className="nd-head">
            <h2 className="nd-h2">Előtte és utána</h2>
            <p className="nd-lead">Húzd el a képet, és nézd meg a különbséget.</p>
          </div>
          {PAIRS.map((p, i) => (
            <BeforeAfter key={p.title} pair={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const row = (k) =>
    AREAS.flatMap((a) => [
      <span key={`${k}${a}`}>{a}</span>,
      <span key={`${k}${a}-s`} className="s">✦</span>,
    ]);
  return (
    <div className="nd-mq" aria-label={`Szolgáltatási terület: ${AREAS.join(', ')}`}>
      <div className="nd-mq-track" aria-hidden="true">
        {row('a')}
        {row('b')}
      </div>
    </div>
  );
}

/* ---------- Így működik ---------- */

const CAR = 'M10 88 L14 74 Q18 66 28 64 L44 62 Q52 52 64 52 L86 52 Q96 52 104 62 L116 64 Q124 66 124 76 L124 88 Z';
const WIN = 'M52 62 Q57 56 65 56 L84 56 Q92 56 97 62 Z';
const STAR = 'M0 -6 L1.6 -1.6 L6 0 L1.6 1.6 L0 6 L-1.6 1.6 L-6 0 L-1.6 -1.6 Z';
const a9 = (name, extra = {}) => ({ animationName: name, ...extra });

function Wheels() {
  return (
    <>
      <circle cx="36" cy="90" r="9" fill="#16181B" stroke="#fff" strokeWidth="3" />
      <circle cx="102" cy="90" r="9" fill="#16181B" stroke="#fff" strokeWidth="3" />
    </>
  );
}

function StepForm() {
  return (
    <svg viewBox="0 0 160 120" role="img" aria-label="Űrlap kitöltése">
      <rect x="40" y="8" width="80" height="104" rx="12" fill="#fff" stroke="#16181B" strokeWidth="2" />
      <rect x="52" y="20" width="36" height="6" rx="3" fill="#16181B" />
      {[36, 52, 68].map((y, i) => (
        <g key={y}>
          <rect x="52" y={y} width="56" height="9" rx="4.5" fill="#EFEDE8" />
          <rect className="a9" x="52" y={y} width={[56, 40, 48][i]} height="9" rx="4.5" fill="#7FD3D9" style={a9(`nd-f${i + 1}`, { transformOrigin: 'left' })} />
        </g>
      ))}
      <rect className="a9" x="52" y="86" width="56" height="16" rx="8" fill="#D5D2CB" style={a9('nd-bt')} />
      <path className="a9" d="M73 94 l4 4 l8 -8" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="20" style={a9('nd-ck')} />
    </svg>
  );
}

function StepDrive() {
  return (
    <svg viewBox="0 0 160 120" role="img" aria-label="Autó érkezik a helyszínre">
      <line x1="6" y1="104" x2="154" y2="104" stroke="#D5D2CB" strokeWidth="2" strokeDasharray="6 6" />
      <g className="a9" style={a9('nd-pin')}>
        <path d="M140 30 a9 9 0 0 1 9 9 c0 7 -9 16 -9 16 s-9 -9 -9 -16 a9 9 0 0 1 9 -9 z" fill="#0B5F66" />
        <circle cx="140" cy="39" r="3.2" fill="#fff" />
      </g>
      <g className="a9" style={a9('nd-car')}>
        <g transform="translate(-4 13) scale(0.9)">
          <path d={CAR} fill="#16181B" />
          <path d={WIN} fill="#fff" opacity="0.85" />
          <Wheels />
        </g>
      </g>
      <g className="a9" style={a9('nd-ppl')}>
        <circle cx="126" cy="72" r="5.5" fill="#16181B" />
        <rect x="119.5" y="80" width="13" height="22" rx="6.5" fill="#0B5F66" />
      </g>
    </svg>
  );
}

function StepShine() {
  return (
    <svg viewBox="0 0 160 120" role="img" aria-label="Csillogó, tiszta autó">
      <defs>
        <clipPath id="ndShineClip">
          <path transform="translate(16 6) scale(0.95)" d={CAR} />
        </clipPath>
      </defs>
      <line x1="6" y1="104" x2="154" y2="104" stroke="#D5D2CB" strokeWidth="2" />
      <g transform="translate(16 6) scale(0.95)">
        <path d={CAR} fill="#0B5F66" />
        <path d={WIN} fill="#fff" opacity="0.9" />
        <Wheels />
      </g>
      <g clipPath="url(#ndShineClip)">
        <rect className="a9" x="0" y="30" width="16" height="80" fill="#fff" opacity="0.55" transform="skewX(-20)" style={a9('nd-shine', { animationTimingFunction: 'linear' })} />
      </g>
      {[
        ['translate(34 34)', 0],
        ['translate(80 22) scale(1.3)', 0.25],
        ['translate(128 36)', 0.5],
      ].map(([t, d]) => (
        <g key={t} transform={t}>
          <path className="a9" d={STAR} fill="#2BB3BD" style={a9('nd-spk', { transformOrigin: 'center', animationDelay: `${d}s` })} />
        </g>
      ))}
    </svg>
  );
}

function Process() {
  const steps = [
    { n: 1, delay: 0, Svg: StepForm, title: 'Időpontfoglalás', text: 'Kitöltöd az űrlapot, én pedig visszahívlak, és egyeztetjük az időpontot.' },
    { n: 2, delay: 3, Svg: StepDrive, title: 'Odamegyek hozzád', text: 'Mindent viszek magammal, neked csak egy kis helyet kell biztosítanod.' },
    { n: 3, delay: 6, Svg: StepShine, title: 'Átveszed tisztán', text: 'A munka végén ragyogó autót veszel át.' },
  ];
  return (
    <section id="igy-mukodik" className="nd-bb">
      <div className="nd-wrap nd-sec" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 48 }}>
        <div className="nd-head">
          <h2 className="nd-h2">Így működik</h2>
          <p className="nd-lead">Három lépés, és az autód újra ragyog.</p>
        </div>
        <div className="nd-proc">
          <div className="nd-prog"><i /></div>
          <ol className="nd-steps" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {steps.map(({ n, delay, Svg, title, text }) => (
              <li key={n} className="nd-step" style={{ animationDelay: `${delay}s` }}>
                <span className="nd-step-n" style={{ animationDelay: `${delay}s` }}>{n}</span>
                <Svg />
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------- Csomagok ---------- */

function Packages({ onPick, onKarpit }) {
  return (
    <section id="csomagok" className="nd-wrap nd-sec" style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
      <div className="nd-head">
        <h2 className="nd-h2">Csomagok</h2>
        <p className="nd-lead">Ha az autó nagyon szennyezett, a felárat előre egyeztetem veled.</p>
      </div>
      <div className="nd-pk-grid">
        {PACKAGES.map((p) => (
          <div key={p.id} className={`nd-pk lift${p.popular ? ' nd-pk--dark' : ''}`}>
            <div className="nd-pk-top">
              <p className="nd-eyebrow">{p.kind}</p>
              {p.popular ? <span className="nd-badge">Legnépszerűbb</span> : null}
            </div>
            <h3>{p.name}</h3>
            <p className="nd-price">{p.price}</p>
            <ul>
              {p.items.map((it) => <li key={it}>{it}</li>)}
            </ul>
            <a className={`nd-btn ${p.popular ? 'nd-btn--light' : 'nd-btn--outline'}`} href="#foglalas" onClick={() => onPick(p.id)}>
              Ezt kérem
            </a>
          </div>
        ))}
      </div>
      <div className="nd-extra lift">
        <p className="nd-eyebrow" style={{ color: '#0B5F66' }}>Extra · bármelyik csomag mellé</p>
        <h3>Kárpittisztítás</h3>
        <p className="t">
          Kárpittisztító géppel alaposan kitisztítom az üléseket és a kárpitozott felületeket. Az ár és az időigény a kárpit
          állapotától függ, ezért a részleteket telefonon egyeztetem veled.
        </p>
        <p className="nd-price" style={{ fontSize: 32 }}>10 000 Ft-tól</p>
        <a className="nd-btn nd-btn--teal" href="#foglalas" onClick={onKarpit}>Ezt is kérem</a>
      </div>
    </section>
  );
}

/* ---------- Friss munkák (Instagram) ---------- */

function InstagramFeed() {
  useEffect(() => {
    if (!BEHOLD_FEED_ID || document.querySelector('script[data-behold]')) return;
    const s = document.createElement('script');
    s.type = 'module';
    s.src = 'https://w.behold.so/widget.js';
    s.dataset.behold = '1';
    document.head.append(s);
  }, []);
  if (BEHOLD_FEED_ID) return <behold-widget feed-id={BEHOLD_FEED_ID} />;
  return (
    <div className="nd-ig">
      {IG_PHOTOS.map((n, i) => (
        <a key={n} href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label={`Instagram-bejegyzés ${i + 1}`}>
          <img src={img(n)} alt="Munkám az Instagramon" loading="lazy" decoding="async" />
          <span className="nd-ig-badge"><InstagramIcon size={16} /></span>
        </a>
      ))}
    </div>
  );
}

function Works() {
  return (
    <section id="munkaink" className="nd-white nd-bt">
      <div className="nd-wrap nd-sec" style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
        <div className="nd-head">
          <h2 className="nd-h2">Friss munkák</h2>
          <p className="nd-lead">A legújabb munkáim az Instagramról.</p>
        </div>
        <InstagramFeed />
        <a className="nd-btn nd-btn--outline" style={{ alignSelf: 'center', background: 'transparent' }} href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
          Kövess Instagramon: @ndrswash
        </a>
      </div>
    </section>
  );
}

/* ---------- Foglalás ---------- */

function Booking({ pkg, setPkg, karpit, setKarpit }) {
  const [state, setState] = useState('idle'); // idle | sending | sent | error
  const chosen = PACKAGES.find((p) => p.id === pkg) || PACKAGES[2];

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new URLSearchParams(new FormData(form));
    data.set('csomag', `${chosen.name} (${chosen.price})`);
    if (karpit) data.set('karpit', 'Igen');
    else data.delete('karpit');
    setState('sending');
    try {
      await window.fetch(BOOKING_ENDPOINT, { method: 'POST', mode: 'no-cors', body: data });
      form.reset();
      setState('sent');
    } catch {
      setState('error');
    }
  }

  return (
    <section id="foglalas" className="nd-white nd-bt">
      <div className="nd-wrap nd-sec" style={{ maxWidth: 820, display: 'flex', flexDirection: 'column', gap: 40 }}>
        <div className="nd-head">
          <h2 className="nd-h2">Foglalj időpontot</h2>
          <p className="nd-lead">
            Írd meg, milyen autóról van szó és mire van szükséged. 24 órán belül visszahívlak, és egyeztetjük a pontos időpontot.
          </p>
        </div>

        {!BOOKING_ENDPOINT ? (
          <div className="nd-done">
            <PhoneIcon size={40} />
            <h3 style={{ fontSize: 26 }}>Az online foglalás hamarosan indul</h3>
            <p style={{ color: '#3D4147', fontSize: 17 }}>Addig hívj bátran, és telefonon egyeztetjük az időpontot.</p>
            <a className="nd-btn nd-btn--dark" href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
          </div>
        ) : state === 'sent' ? (
          <div className="nd-done up" role="status">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#0B5F66" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="M7 12.5l3.2 3.2L17 9" />
            </svg>
            <h3 style={{ fontSize: 28 }}>Köszönöm, megkaptam!</h3>
            <p style={{ color: '#3D4147', fontSize: 17 }}>24 órán belül visszahívlak a megadott számon, és megbeszéljük a részleteket.</p>
            <button type="button" className="nd-btn nd-btn--outline nd-btn--sm" onClick={() => setState('idle')}>Új foglalás</button>
          </div>
        ) : (
          <form className="nd-form" onSubmit={submit}>
            <fieldset>
              <legend>Melyik csomagot kéred? *</legend>
              <div className="nd-g3">
                {PACKAGES.map((p) => (
                  <button key={p.id} type="button" className="nd-pick" aria-pressed={p.id === chosen.id} onClick={() => setPkg(p.id)}>
                    <b>{p.name}</b>
                    <span>{p.short}, {p.price}</span>
                  </button>
                ))}
              </div>
            </fieldset>
            <label className="nd-check nd-check--box">
              <input type="checkbox" name="karpit" checked={karpit} onChange={(e) => setKarpit(e.target.checked)} />
              <span><b>Kárpittisztítást is kérek</b> (10 000 Ft-tól). A részleteket telefonon egyeztetem veled.</span>
            </label>
            <div className="nd-g2">
              <label className="nd-label">Neved *<input className="nd-fld" name="nev" required autoComplete="name" placeholder="Kovács Anna" /></label>
              <label className="nd-label">Telefonszámod *<input className="nd-fld" name="telefon" type="tel" required autoComplete="tel" placeholder="06 30 123 4567" /></label>
              <label className="nd-label">Milyen autóról van szó? *<input className="nd-fld" name="auto" required placeholder="pl. Lexus RX" /></label>
              <label className="nd-label">Rendszám *<input className="nd-fld" name="rendszam" required placeholder="ABC123" style={{ textTransform: 'uppercase' }} /></label>
              <label className="nd-label">Melyik nap lenne jó?<input className="nd-fld" name="nap" type="date" /></label>
              <label className="nd-label">
                Napszak
                <select className="nd-fld" name="napszak" defaultValue="Mindegy">
                  <option>Délelőtt</option>
                  <option>Kora délután</option>
                  <option>Késő délután</option>
                  <option>Mindegy</option>
                </select>
              </label>
            </div>
            <label className="nd-label">Hova menjek? *<input className="nd-fld" name="helyszin" required autoComplete="street-address" placeholder="pl. Budaörs, Szabadság út 12." /></label>
            <label className="nd-label">
              Megjegyzés
              <textarea className="nd-fld" name="megjegyzes" rows={4} style={{ resize: 'vertical' }} placeholder="Bármi, amiről jó, ha tudok: kutyaszőr, nagyon koszos belső, kapukód…" />
            </label>
            <label className="nd-hp" aria-hidden="true">
              Weboldal<input name="weboldal" tabIndex={-1} autoComplete="off" />
            </label>
            <label className="nd-check">
              <input type="checkbox" required />
              <span>Elolvastam az <a href="/adatkezeles" target="_blank">adatkezelési tájékoztatót</a>. *</span>
            </label>
            {state === 'error' ? (
              <p className="nd-err" role="alert">
                Valami hiba történt a küldéskor. Kérlek, próbáld újra, vagy hívj: {PHONE_DISPLAY}.
              </p>
            ) : null}
            <div className="nd-submit-row">
              <p style={{ fontSize: 15, color: '#4A4F56' }}>
                A választásod: <b style={{ color: '#16181B' }}>{chosen.name}, {chosen.price}</b>
                {karpit ? <b style={{ color: '#0B5F66' }}> + kárpittisztítás</b> : null}
              </p>
              <button type="submit" className="nd-btn nd-btn--dark" disabled={state === 'sending'}>
                {state === 'sending' ? 'Küldés…' : 'Foglalás elküldése'}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

/* ---------- GYIK ---------- */

function Faq() {
  return (
    <section id="gyik" className="nd-bt">
      <div className="nd-wrap nd-sec">
        <div className="nd-faq">
          <h2 className="nd-h2" style={{ textAlign: 'center', paddingBottom: 8 }}>Gyakori kérdések</h2>
          {FAQ.map((f) => (
            <div key={f.q} className="nd-faq-item">
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [pkg, setPkg] = useState('total');
  const [karpit, setKarpit] = useState(false);
  useEffect(() => {
    document.documentElement.lang = 'hu';
  }, []);
  return (
    <div className="nd">
      <Header />
      <main>
        <Hero />
        <BeforeAfterSection />
        <Marquee />
        <Process />
        <Packages onPick={setPkg} onKarpit={() => setKarpit(true)} />
        <Works />
        <Booking pkg={pkg} setPkg={setPkg} karpit={karpit} setKarpit={setKarpit} />
        <Faq />
      </main>
      <Footer />
      <CallButton />
    </div>
  );
}
