import { FACEBOOK_URL, INSTAGRAM_URL, PHONE_TEL, SITE_URL } from './config';

const TITLE = 'ndrs | Prémium mobil autókozmetika Budapesten és környékén';
const DESCRIPTION =
  'Kézi, karcmentes autómosás és belső takarítás a helyszínen. Odamegyek hozzád otthonra vagy a munkahelyedre Budán és környékén. Árak 10 000 Ft-tól.';

export function homeMeta() {
  return [
    { title: TITLE },
    { name: 'description', content: DESCRIPTION },
    { property: 'og:type', content: 'website' },
    { property: 'og:locale', content: 'hu_HU' },
    { property: 'og:title', content: TITLE },
    { property: 'og:description', content: DESCRIPTION },
    { property: 'og:url', content: `${SITE_URL}/` },
    { property: 'og:image', content: `${SITE_URL}/images/4.jpeg` },
    { name: 'theme-color', content: '#FAFAF8' },
    { tagName: 'link', rel: 'canonical', href: `${SITE_URL}/` },
    {
      'script:ld+json': {
        '@context': 'https://schema.org',
        '@type': 'AutoWash',
        name: 'ndrs',
        description: DESCRIPTION,
        url: `${SITE_URL}/`,
        telephone: PHONE_TEL,
        image: `${SITE_URL}/images/4.jpeg`,
        priceRange: '10 000 Ft – 40 000 Ft',
        areaServed: ['Budapest', 'Budaörs', 'Törökbálint', 'Budakeszi', 'Páty', 'Telki', 'Tatabánya', 'Tata', 'Oroszlány'],
        sameAs: [INSTAGRAM_URL, FACEBOOK_URL].filter(Boolean),
      },
    },
  ];
}


export function privacyMeta() {
  return [
    { title: 'Adatkezelési tájékoztató | ndrs' },
    { name: 'description', content: 'Az ndrs prémium mobil autókozmetika adatkezelési tájékoztatója.' },
    { tagName: 'link', rel: 'canonical', href: `${SITE_URL}/adatkezeles` },
  ];
}

// A gyökér útvonal meta függvénye: az oldal címét és leírását az útvonal alapján adja.
export function routeMeta(pathname = '/') {
  return pathname.replace(/\/+$/, '') === '/adatkezeles' ? privacyMeta() : homeMeta();
}
