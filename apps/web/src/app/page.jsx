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
    items: ['Karcmentes kézi mosás', 'Felnik, gumik és műanyagok tisztítása', 'Bogár- és rovarmaradányok eltávolítása'.replace('maradányok', 'maradványok')],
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
