import { useEffect } from 'react';
import '@fontsource-variable/inter/wght.css';
import '@fontsource-variable/inter-tight/wght.css';
import '../_ndrs/ndrs.css';
import { CallButton, Footer, Header } from '../_ndrs/chrome';
import { PHONE_DISPLAY, SITE_URL } from '../_ndrs/config';

// A szögletes zárójeles részeket élesítés előtt ki kell tölteni (az ügyvédi átnézés után).
const CONTROLLER = {
  name: '[A VÁLLALKOZÓ TELJES NEVE]',
  form: '[pl. egyéni vállalkozó]',
  seat: '[IRÁNYÍTÓSZÁM, TELEPÜLÉS, UTCA, HÁZSZÁM]',
  tax: '[ADÓSZÁM]',
  reg: '[EGYÉNI VÁLLALKOZÓI NYILVÁNTARTÁSI SZÁM]',
  email: '[ADATVÉDELMI E-MAIL CÍM]',
  accountant: '[KÖNYVELŐ NEVE, SZÉKHELYE]',
  invoicing: '[SZÁMLÁZÓ PROGRAM SZOLGÁLTATÓJA]',
  effective: '[KÖZZÉTÉTEL DÁTUMA]',
};

function Rows({ rows }) {
  return (
    <div className="nd-scroll">
      <table>
        <tbody>
          {rows.map(([k, v]) => (
            <tr key={k}>
              <th scope="row">{k}</th>
              <td>{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const ext = { target: '_blank', rel: 'noopener noreferrer' };

export default function Adatkezeles() {
  useEffect(() => {
    document.documentElement.lang = 'hu';
  }, []);
  const c = CONTROLLER;
  return (
    <div className="nd">
      <Header />
      <main className="nd-doc">
        <h1>Adatkezelési tájékoztató</h1>
        <p>
          Ez a tájékoztató azt írja le, hogy az ndrs prémium mobil autókozmetika milyen személyes adatokat kezel az ndrswash.hu
          weboldal, az időpontfoglalás és a szolgáltatás teljesítése során, milyen célból és jogalapon, mennyi ideig, és milyen
          jogok illetik meg Önt ezekkel kapcsolatban.
        </p>

        <h2>1. Az adatkezelő</h2>
        <Rows
          rows={[
            ['Adatkezelő neve', c.name],
            ['Vállalkozási forma', c.form],
            ['Székhely', c.seat],
            ['Adószám', c.tax],
            ['Nyilvántartási szám', c.reg],
            ['Telefon', PHONE_DISPLAY],
            ['E-mail (adatvédelmi ügyekben)', c.email],
            ['Weboldal', SITE_URL],
          ]}
        />
        <p>
          Az adatkezelő adatvédelmi tisztviselő kinevezésére nem köteles, mert tevékenysége nem jár az általános adatvédelmi
          rendelet 37. cikke szerinti, nagy számú érintettre kiterjedő rendszeres megfigyeléssel vagy különleges adatok
          kezelésével.
        </p>
        <p>
          A tájékoztatóban a „Szolgáltató” vagy „én” az adatkezelőt, az „Ön” pedig az érintettet, vagyis azt a természetes
          személyt jelenti, akinek az adatait kezelem.
        </p>

        <h2>2. Jogszabályi háttér és fogalmak</h2>
        <p>Az adatkezelés a következő jogszabályok szerint történik:</p>
        <ul>
          <li>az Európai Parlament és a Tanács (EU) 2016/679 rendelete az általános adatvédelmi rendeletről (a továbbiakban: GDPR);</li>
          <li>az információs önrendelkezési jogról és az információszabadságról szóló 2011. évi CXII. törvény (a továbbiakban: Infotv.);</li>
          <li>a Polgári Törvénykönyvről szóló 2013. évi V. törvény (a továbbiakban: Ptk.);</li>
          <li>az általános forgalmi adóról szóló 2007. évi CXXVII. törvény (a továbbiakban: Áfa tv.);</li>
          <li>a számvitelről szóló 2000. évi C. törvény (a továbbiakban: Számv. tv.).</li>
        </ul>
        <p>A tájékoztatóban használt fogalmak a GDPR 4. cikkében meghatározott jelentéssel bírnak. A legfontosabbak:</p>
        <ul>
          <li><b>személyes adat:</b> minden olyan információ, amely alapján Ön közvetlenül vagy közvetve azonosítható (például név, telefonszám, cím, rendszám);</li>
          <li><b>adatkezelés:</b> a személyes adatokon végzett bármely művelet, így a gyűjtés, tárolás, felhasználás, továbbítás és törlés;</li>
          <li><b>adatfeldolgozó:</b> az a szervezet, amely az adatkezelő nevében és utasításai szerint kezel személyes adatot (például a tárhelyszolgáltató);</li>
          <li><b>címzett:</b> az a személy vagy szervezet, akivel a személyes adatot közlik;</li>
          <li><b>hozzájárulás:</b> az Ön önkéntes, konkrét, tájékoztatáson alapuló és egyértelmű akaratnyilvánítása, amellyel beleegyezik adatai kezelésébe.</li>
        </ul>

        <h2>3. Az egyes adatkezelések</h2>
        <p>
          Személyes adatot csak a lent felsorolt célokra, a cél eléréséhez szükséges mértékben és ideig kezelek. Az adatok
          megadása önkéntes, de egyes adatok nélkül nem tudom az időpontot egyeztetni vagy a szolgáltatást teljesíteni: ezt az
          egyes pontoknál jelzem. Automatizált döntéshozatalt, profilalkotást nem végzek, és az adatokat nem adom el, nem
          használom reklámcélra.
        </p>

        <h3>3.1. Időpontfoglalás a weboldalon</h3>
        <Rows
          rows={[
            ['Cél', 'Az Ön által kért időpont egyeztetése, a visszahívás és az ajánlat (csomag és ár) pontosítása.'],
            ['Kezelt adatok', 'Név, telefonszám, az autó márkája és típusa, rendszám, a választott csomag, a kárpittisztítás igénye, a kívánt nap és napszak, a szolgáltatás helyszíne (cím), az Ön által írt megjegyzés, valamint a beküldés időpontja.'],
            ['Jogalap', 'GDPR 6. cikk (1) bekezdés b) pont: a szerződés megkötését megelőzően, az Ön kérésére tett lépések.'],
            ['Az adatok forrása', 'Közvetlenül Öntől, az űrlap kitöltésével.'],
            ['Megőrzési idő', 'Ha nem jön létre megrendelés: az utolsó kapcsolatfelvételtől számított [30 nap], ezt követően törlöm. Ha létrejön: a 3.3. pontban írt ideig.'],
            ['A megadás elmaradásának következménye', 'A név, a telefonszám, az autó adatai, a rendszám és a helyszín nélkül a foglalás nem küldhető el.'],
          ]}
        />
        <p>A beküldött adatok egy Google-táblázatba kerülnek, és értesítő e-mailt is kapok róluk (lásd a 4. pontot).</p>
        <p>
          Kérem, a megjegyzés mezőben ne adjon meg egészségi állapotra vagy más különleges kategóriába tartozó adatra vonatkozó
          információt, mert ezekre a foglaláshoz nincs szükségem.
        </p>

        <h3>3.2. Telefonos kapcsolattartás</h3>
        <Rows
          rows={[
            ['Cél', 'Az időpont és a részletek egyeztetése, ha Ön felhív, vagy ha én hívom vissza a foglalás alapján.'],
            ['Kezelt adatok', 'Telefonszám, név, a hívás időpontja, az egyeztetés tartalma (az időpont, a helyszín és a kért szolgáltatás).'],
            ['Jogalap', 'GDPR 6. cikk (1) bekezdés b) pont: a szerződés megkötését megelőző lépések, illetve a szerződés teljesítése.'],
            ['Megőrzési idő', 'A telefon híváslistájában és névjegyei között legfeljebb [12 hónapig], ezt követően törlöm, kivéve, ha a 3.3. pont szerinti hosszabb megőrzés szükséges.'],
          ]}
        />
        <p>A beszélgetéseket nem rögzítem.</p>

        <h3>3.3. A szolgáltatás teljesítése</h3>
        <Rows
          rows={[
            ['Cél', 'A megrendelt autókozmetikai szolgáltatás elvégzése a megadott helyszínen, a kapcsolattartás, valamint az esetleges reklamációk és jogviták intézése.'],
            ['Kezelt adatok', 'Név, telefonszám, a helyszín címe, az autó márkája, típusa és rendszáma, az elvégzett szolgáltatás, az időpont és az ár.'],
            ['Jogalap', 'GDPR 6. cikk (1) bekezdés b) pont: szerződés teljesítése.'],
            ['Megőrzési idő', 'A szerződés teljesítésétől számított 5 év, a Ptk. 6:22. § (1) bekezdése szerinti általános elévülési idő végéig.'],
          ]}
        />

        <h3>3.4. Számlázás</h3>
        <Rows
          rows={[
            ['Cél', 'A számla kiállítása és megőrzése a jogszabályi kötelezettség teljesítésére.'],
            ['Kezelt adatok', 'Név, számlázási cím, cég esetén a cégnév és az adószám, a szolgáltatás megnevezése, ára és a teljesítés időpontja.'],
            ['Jogalap', 'GDPR 6. cikk (1) bekezdés c) pont: jogi kötelezettség teljesítése (Áfa tv. 169. és 179. §, Számv. tv. 169. §).'],
            ['Megőrzési idő', 'A számla kiállítása évének utolsó napjától számított 8 év.'],
            ['A megadás elmaradásának következménye', 'A számlához kötelezően feltüntetendő adatok nélkül a számla nem állítható ki, így a szolgáltatás sem teljesíthető.'],
          ]}
        />

        <h3>3.5. A weboldal látogatása</h3>
        <p>
          A weboldal nem használ sütiket (cookie-kat), nem használ látogatottságmérő vagy hirdetési eszközt, és a betűtípusokat is
          saját tárhelyről tölti be, így látogatáskor nem jut adat a Google betűtípus-szolgáltatásához.
        </p>
        <p>
          A weboldalt a GitHub Pages szolgáltatás tárolja. A tárhelyszolgáltató a weboldal megnyitásakor a látogató IP-címét
          biztonsági célból naplózza és tárolja (
          <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages" {...ext}>GitHub Pages dokumentáció</a>
          ). Ezekhez a naplókhoz nem férek hozzá, és nem használom fel őket. Az adatkezelésről a{' '}
          <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" {...ext}>GitHub adatvédelmi nyilatkozata</a>{' '}
          ad tájékoztatást.
        </p>

        <h3>3.6. Közösségi média (Instagram, Facebook)</h3>
        <p>
          A weboldal az Instagram- és a Facebook-oldalamra mutató egyszerű hivatkozásokat tartalmaz, ezek megnyitásakor a Meta
          Platforms Ireland Limited saját adatkezelése érvényes. Ha az Instagram- vagy a Facebook-oldalamat követi, ott üzenetet
          küld vagy hozzászól, azt a Meta szabályai szerint látom. Ezekből az adatokból nem készítek külön nyilvántartást, és csak
          arra használom őket, hogy válaszoljak Önnek.
        </p>
        <p>
          A Facebook-oldal statisztikáinak (Page Insights) adatkezelése tekintetében a Meta Platforms Ireland Limiteddel közös
          adatkezelőnek minősülök. Az ezzel kapcsolatos jogait elsősorban a Metánál gyakorolhatja, amelynek tájékoztatója a{' '}
          <a href="https://www.facebook.com/legal/terms/information_about_page_insights_data" {...ext}>Facebook-oldalak statisztikáiról</a>{' '}
          szóló oldalon olvasható.
        </p>

        <h2>4. Adatfeldolgozók és címzettek</h2>
        <p>Az adatokhoz rajtam kívül csak az alábbi szolgáltatók férhetnek hozzá, kizárólag a felsorolt feladat elvégzéséhez szükséges mértékben.</p>
        <div className="nd-scroll">
          <table>
            <thead>
              <tr>
                <th scope="col">Szolgáltató</th>
                <th scope="col">Feladat</th>
                <th scope="col">Érintett adatok</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Google Ireland Limited (Gordon House, Barrow Street, Dublin 4, Írország) és Google LLC (Amerikai Egyesült Államok)</td>
                <td>A foglalási űrlap adatainak fogadása (Google Apps Script), tárolása (Google Táblázatok) és az értesítő e-mail kézbesítése (Gmail)</td>
                <td>A 3.1. pontban felsorolt adatok</td>
              </tr>
              <tr>
                <td>GitHub, Inc. (Amerikai Egyesült Államok)</td>
                <td>A weboldal tárhelye (GitHub Pages)</td>
                <td>A látogató IP-címe (3.5. pont)</td>
              </tr>
              <tr>
                <td>{c.accountant}</td>
                <td>Könyvelés, adóbevallás</td>
                <td>A 3.4. pontban felsorolt adatok</td>
              </tr>
              <tr>
                <td>{c.invoicing}</td>
                <td>Számla kiállítása és tárolása, adatszolgáltatás a NAV felé</td>
                <td>A 3.4. pontban felsorolt adatok</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          A számlák adatai jogszabály alapján a Nemzeti Adó- és Vámhivatalhoz is eljutnak (online számla-adatszolgáltatás).
          Hatóságnak, bíróságnak csak jogszabályban előírt esetben, hivatalos megkeresésre adok ki adatot.
        </p>
        <h3>Adattovábbítás az Európai Gazdasági Térségen kívülre</h3>
        <p>
          A Google és a GitHub szolgáltatása során adatok kerülhetnek az Amerikai Egyesült Államokba. Az Európai Bizottság (EU)
          2023/1795 végrehajtási határozata szerint az EU–USA adatvédelmi keretrendszerhez (Data Privacy Framework) csatlakozott
          amerikai vállalkozások megfelelő szintű védelmet biztosítanak. A{' '}
          <a href="https://policies.google.com/privacy/frameworks?hl=hu" {...ext}>Google LLC tanúsította</a>, hogy betartja a
          keretrendszer előírásait. Ahol a keretrendszer nem alkalmazható, a szolgáltatók az Európai Bizottság által elfogadott
          általános szerződési feltételekkel (GDPR 46. cikk) biztosítják az adatok védelmét.
        </p>

        <h2>5. Adatbiztonság</h2>
        <p>Az adatokat a GDPR 32. cikke szerint, a kockázatokkal arányos technikai és szervezési intézkedésekkel védem:</p>
        <ul>
          <li>a weboldal és az űrlap titkosított (HTTPS) kapcsolaton keresztül működik;</li>
          <li>a foglalási táblázathoz és az e-mail fiókhoz csak én férek hozzá, kétlépcsős azonosítással védett fiókon keresztül;</li>
          <li>a telefonom és a számítógépem zárolt, jelszóval vagy biometrikus azonosítással védett;</li>
          <li>a megőrzési idő lejártával az adatokat törlöm a táblázatból, az e-mailek közül és a telefonról.</li>
        </ul>
        <p>
          Ha adatvédelmi incidens történik, azt a GDPR 33. cikke szerint, tudomásra jutásától számított 72 órán belül bejelentem
          a Nemzeti Adatvédelmi és Információszabadság Hatóságnak, kivéve, ha az incidens valószínűleg nem jár kockázattal. Ha az
          incidens Önre nézve magas kockázattal jár, Önt is késedelem nélkül tájékoztatom (GDPR 34. cikk).
        </p>

        <h2>6. Az Ön jogai</h2>
        <p>
          Az alábbi jogokat az 1. pontban megadott elérhetőségeken, díjmentesen gyakorolhatja. A kérelmére indokolatlan késedelem
          nélkül, de legkésőbb egy hónapon belül válaszolok. Ez a határidő a kérelmek összetettségére és számára tekintettel
          további két hónappal meghosszabbítható; erről az első hónapon belül tájékoztatom (GDPR 12. cikk (3) bekezdés). Ha
          kételyem merül fel a kérelmező személyazonosságát illetően, az azonosításhoz szükséges további információt kérhetek.
        </p>
        <Rows
          rows={[
            ['Hozzáférés (GDPR 15. cikk)', 'Tájékoztatást kérhet arról, hogy kezelem-e az adatait, és ha igen, másolatot kérhet róluk.'],
            ['Helyesbítés (GDPR 16. cikk)', 'Kérheti a pontatlan adatok kijavítását és a hiányos adatok kiegészítését.'],
            ['Törlés (GDPR 17. cikk)', 'Kérheti az adatai törlését, ha azokra már nincs szükség, vagy ha jogellenesen kezelem őket. A számlázási adatokat a törvényes megőrzési idő lejárta előtt nem törölhetem.'],
            ['Az adatkezelés korlátozása (GDPR 18. cikk)', 'Kérheti, hogy az adatait csak tároljam, de másra ne használjam, például amíg egy pontatlanságot kivizsgálok.'],
            ['Adathordozhatóság (GDPR 20. cikk)', 'Kérheti, hogy az Ön által megadott adatokat géppel olvasható formában kiadjam Önnek, vagy kérésére közvetlenül továbbítsam egy másik adatkezelőnek.'],
          ]}
        />
        <p>
          A helyesbítésről, törlésről és korlátozásról minden olyan címzettet értesítek, akivel az adatot közöltem, kivéve, ha ez
          lehetetlen vagy aránytalan erőfeszítést igényel (GDPR 19. cikk).
        </p>
        <p>
          Mivel az adatkezeléseim jogalapja a szerződés, illetve a jogi kötelezettség, a GDPR 21. cikke szerinti tiltakozási jog
          ezekre az adatkezelésekre nem vonatkozik.
        </p>

        <h2>7. Jogorvoslat</h2>
        <p>
          Ha úgy érzi, hogy az adatai kezelése nem felel meg a jogszabályoknak, kérem, először forduljon hozzám az 1. pontban
          megadott elérhetőségeken, hogy a problémát a lehető leggyorsabban orvosoljam. Ez azonban nem feltétele a hatósági vagy
          bírósági eljárásnak.
        </p>
        <h3>Panasz a felügyeleti hatóságnál (GDPR 77. cikk, Infotv. 52. §)</h3>
        <Rows
          rows={[
            ['Név', 'Nemzeti Adatvédelmi és Információszabadság Hatóság (NAIH)'],
            ['Székhely', '1055 Budapest, Falk Miksa utca 9–11.'],
            ['Postacím', '1363 Budapest, Pf. 9.'],
            ['Telefon', '+36 1 391 1400'],
            ['E-mail', 'ugyfelszolgalat@naih.hu'],
            ['Weboldal', <a key="naih" href="https://naih.hu" {...ext}>naih.hu</a>],
          ]}
        />
        <h3>Bírósági út (GDPR 79. cikk, Infotv. 23. §)</h3>
        <p>
          Jogai megsértése esetén bírósághoz is fordulhat. Az eljárás elbírálása a törvényszék hatáskörébe tartozik. A pert
          választása szerint a lakóhelye vagy a tartózkodási helye szerinti törvényszék előtt is megindíthatja. Az illetékes
          törvényszéket a <a href="https://birosag.hu/birosag-kereso" {...ext}>birosag.hu</a> bíróságkeresőjével találhatja meg.
        </p>

        <h2>8. A tájékoztató módosítása és hatálya</h2>
        <p>
          A tájékoztatót a jogszabályok vagy az adatkezelés változása esetén módosítom. A mindenkor hatályos változat a weboldalon
          olvasható, a korábbi változatokat kérésre megküldöm.
        </p>
        <p>Hatályos: {c.effective}-tól.</p>
      </main>
      <Footer />
      <CallButton />
    </div>
  );
}
