/* Gemeinsamer Kern beider Entwürfe: Standorte, Speisekarte, Zeiten, Buchung, Karte.
   Quelle: gustaggio.de und Speisekarte-PDF 11/2026. */
(function () {
  'use strict';

  const LOC = {
    leonberg: {
      name: 'Leonberg', street: 'Eltinger Str. 56', city: '71229 Leonberg', tel: '07152 9064334',
      mail: 'leonberg@gustaggio.de', book: 'https://app.visito.me/r/gustaggio-leo',
      hint: 'In der Römergalerie, gegenüber vom Leo-Center', img: 'leonberg', img2: 'leonberg-2', lat: 48.80, lon: 9.013
    },
    sindelfingen: {
      name: 'Sindelfingen', street: 'Mercedes Str. 3', city: '71063 Sindelfingen', tel: '07031 7641910',
      mail: 'sindelfingen@gustaggio.de', book: 'https://app.visito.me/r/gustaggio-sifi',
      hint: 'Gegenüber vom Stern Center, klimatisiert', img: 'sindelfingen', img2: 'sindelfingen-2', lat: 48.708, lon: 9.003
    },
    herrenberg: {
      name: 'Herrenberg', street: 'Bahnhof Str. 2/1', city: '71083 Herrenberg', tel: '07032 9598532',
      mail: 'herrenberg@gustaggio.de', book: 'https://app.visito.me/r/at/1371',
      hint: 'Seit 2021 in der Bahnhofstraße', img: 'herrenberg', img2: 'herrenberg-2', lat: 48.595, lon: 8.868
    }
  };

  // [Name, Beschreibung, Preis, Merkmale, Foto]   o = ohne Fleisch & Fisch, s = scharf, m = Meer
  const MENU = [
    { id: 'antipasti', name: 'Antipasti', note: 'Italienischer Genuss vorweg', items: [
      ['Bruschetta', 'Geröstetes Landbrot mit marinierten Tomaten in Knoblauch-Olivenöl', '6', 'o'],
      ['Crostone', 'Geröstetes Landbrot mit marinierten Tomaten, Stracciatella und gerösteten Pistazien', '8', 'o'],
      ['Arancini Bosco', 'Knusprige italienische Reisbällchen mit Waldpilzen an Trüffelcreme', '9,5', 'o'],
      ['Melanzane Parmigiana', 'Auberginenauflauf mit Tomatensauce, Mozzarella und Parmesan, im Ofen überbacken', '11,5', 'o'],
      ['Vitello Tonnato', 'Feingeschnittenes Kalbfleisch mit cremiger Thunfischsauce, Kapern und Zitronenabrieb', '14,5', '', 'vitello'],
      ['Carpaccio Croccante', 'Hauchdünnes Rindercarpaccio mit Parmigiano-Creme, knusprigen Champignon-Chips und Rucola', '15,5', ''],
      ['Burrata e Bufala', 'Cremige Burrata und Büffelmozzarella auf marinierten Kirschtomaten', '18', 'o'],
      ['Antipasto della Casa', 'Bruschetta, Prosciutto Crudo, Vitello Tonnato, Burrata, Parmesan, Oliven und Grillgemüse. Große Platte für 4 Personen: 35', '21,5', '', 'antipasto'],
      ['Croccante Mare', 'Calamari, Garnelen und Miesmuscheln frittiert, dazu Fischrogen-Aioli-Dip', '17,5', 'm', 'croccante'],
      ['Cozze della Casa', 'Miesmuscheln in pikanter Tomatensauce oder Weißweinsud, dazu geröstetes Landbrot', '14,5', 'm'],
      ['Crema Napoletana', 'Tomatensuppe aus San-Marzano-Tomaten mit frischem Basilikum', '7', 'o'],
      ['Minestrone', 'Gemüsesuppe mit Kräutern und Croûtons', '8', 'o']] },
    { id: 'insalate', name: 'Insalate', note: 'Große Salate', items: [
      ['Insalata Fresca', 'Blattsalate mit Kirschtomaten und roten Zwiebeln, Olivenöl-Balsamico-Dressing', '7', 'o'],
      ['La Campagnola', 'Blattsalate mit mediterranem Grillgemüse, getrockneten Tomaten, Oliven und gehobeltem Grana Padano', '15', 'o', 'insalata'],
      ['Esotica', 'Blattsalate mit gegrilltem Hähnchenbrustfilet, Mango, Avocado an Zitronen-Honig-Senf-Dressing', '19', ''],
      ['Caesar alla Casa', 'Blattsalate, Croûtons, Grana Padano und Sardellenfilets mit gegrilltem Hähnchenbrustfilet', '18,5', '']] },
    { id: 'parmigiano', name: 'Aus dem Parmesanlaib', note: 'Unsere Spezialität', items: [
      ['Spaghettoni nel Parmigiano', 'Hausgemachte Spaghettoni, im Parmesanlaib geschwenkt. Mit schwarzem Trüffel: + 8', '16,5', 'o', 'laib-2'],
      ['Spaghettoni Carbonara nel Parmigiano', 'Hausgemachte Spaghettoni alla Carbonara, im Parmesanlaib geschwenkt', '19,5', ''],
      ['Spaghettoni Parmigiano & Manzo', 'Im Parmesanlaib geschwenkt, dazu gegrilltes Entrecôte Tagliata', '28', '']] },
    { id: 'pasta', name: 'Pasta fresca', note: 'Täglich frisch aus Hartweizengrieß und Ei', items: [
      ['San Marzano', 'San-Marzano-Tomatensauce, Kirschtomaten und Olivenöl', '13', 'o'],
      ['Rosso Piccante', 'San-Marzano-Tomatensauce, Kirschtomaten, Knoblauch und Peperoncino', '13,5', 'os'],
      ['Aglio e Olio', 'Knoblauch, Olivenöl, Peperoncino und frische Petersilie', '13,5', 'os'],
      ['Pesto di Basilico', 'Hausgemachtes Basilikumpesto, geröstete Pinienkerne und Grana Padano', '15', 'o'],
      ['Ragù Bolognese', 'Geschmortes Rinderragù nach original Bologneser Tradition', '16', ''],
      ['Stracciatella Piccante', 'San-Marzano-Tomatensauce, Knoblauch, Peperoncino und cremige Stracciatella', '16,5', 'os'],
      ['Carbonara Romana', 'Guanciale, Ei, Pecorino Romano und schwarzer Pfeffer', '16,5', ''],
      ['Pollo Amalfi', 'Hähnchenstreifen in cremiger Zitronen-Mascarpone-Sauce mit Peperoncino und Kräutern', '19', 's'],
      ['Manzo Arrabbiato', 'Rindfleisch mit Paprika und Peperoncino in pikanter Tomatensauce', '19,5', 's'],
      ['Scoglio Bianco', 'Venusmuscheln, Miesmuscheln und Garnelen in Weißwein, Olivenöl und Knoblauch', '20,5', 'm'],
      ['Gamberi al Pistacchio', 'Garnelen, Kirschtomaten und Pistazien in einer Weißwein-Kräutersauce', '20,5', 'm'],
      ['Pescatore', 'Meeresfrüchte, Garnelen, Calamari und Miesmuscheln in Tomatensauce', '20,5', 'm', 'pasta-mare']] },
    { id: 'specialita', name: 'Specialità', note: 'Tradition trifft Genuss', items: [
      ['Trilogia Romana', 'Cacio e Pepe, Carbonara und Amatriciana. Für 2 Personen', '34', ''],
      ['Spaghettoni all’Amatriciana', 'Guanciale in fruchtiger Tomatensauce und Pecorino', '16,5', ''],
      ['Spaghettoni Contadino', 'Mit Bolognesesauce und Spiegelei', '17', ''],
      ['Paccheri Calabrese', 'Breite Röhrennudeln an scharfer Nduja-Tomatensauce und cremiger Burrata', '18,5', 's'],
      ['Carbonara di Polpo', 'Frische Paccheri in Eigelb-Pecorinocreme mit knusprigem Oktopus', '21', 'm'],
      ['Lasagne alla Nonna', 'Rinderhackragù, Tomatensauce, Béchamel und Grana Padano, im Ofen überbacken', '16,5', ''],
      ['Rigatoni alla Campana', 'Rinderhack-Tomatensauce, Champignons, Béchamel und Fior di Latte, überbacken', '16,5', '']] },
    { id: 'pizza', name: 'Pizza', note: '48 Stunden Teigruhe, Steinofen, 38 cm', items: [
      ['Margherita', 'San-Marzano-Tomatensauce, Fior di Latte, frisches Basilikum', '13,5', 'o', 'forno'],
      ['Il Bosco', 'San-Marzano-Tomatensauce, Fior di Latte, frische Champignons', '14,5', 'o'],
      ['Salamino', 'San-Marzano-Tomatensauce, Fior di Latte, italienische Salami', '17', ''],
      ['Prosciutto Cotto', 'San-Marzano-Tomatensauce, Fior di Latte, gekochter Hinterschinken', '17', ''],
      ['Calabrese Piccante', 'San-Marzano-Tomatensauce, Fior di Latte, scharfe Peperoni-Salami, Kirschtomaten', '17', 's'],
      ['Tonno', 'San-Marzano-Tomatensauce, Fior di Latte, Thunfisch, rote Zwiebeln', '17,5', 'm'],
      ['Urban Veggies', 'Grillgemüse, rote Zwiebeln, Champignons, Kirschtomaten', '17,5', 'o'],
      ['Formaggi e Pepe Nero', 'Ricottacreme, Mozzarella, Gorgonzola, Parmigiano Reggiano und schwarzer Pfeffer', '18', 'o'],
      ['Salmone', 'San-Marzano-Tomatensauce, Fior di Latte, Lachs, Sauerrahm', '18', 'm'],
      ['Margherita Bufalina', 'Büffelmozzarella, frisches Basilikum, Grana Padano, Olivenöl', '18', 'o'],
      ['Parma', 'San-Marzano-Tomatensauce, Fior di Latte, Parmaschinken, Rucola, Grana Padano', '18', '', 'pizza-parma'],
      ['Burrata e Nduja', '’Nduja, Kirschtomaten, Burrata, Grana Padano, Chiliöl', '18,5', 's'],
      ['Frutti di Mare e Gambas', 'Meeresfrüchte, Garnelen, Knoblauchöl', '18,5', 'm'],
      ['Pistacchio di Mare', 'Büffelmozzarella, Garnelen, Pistaziencreme und Trüffelöl', '18,5', 'm'],
      ['Mortazza Bianca', 'Pistaziencreme, Mortadella, Burratina, Pistazien, Pecorino-Pesto', '18,5', ''],
      ['Pollo Affumicato', 'BBQ-Sauce, gegrillte Hähnchenstreifen, rote Zwiebeln', '18,5', ''],
      ['Calzone Salumi', 'Salami, Hinterschinken und Champignons', '18', ''],
      ['Calzone Nduja', 'Cremiger Mascarpone, scharfe ’Nduja und pikante Salami', '18', 's']] },
    { id: 'terramare', name: 'Terra & Mare', note: 'Aus Land und Meer', items: [
      ['Risotto ai Funghi', 'Cremiges Risotto mit Waldpilzen an Weißwein und Grana Padano', '16,5', 'o'],
      ['Tortellini Romano', 'Fleischfüllung, cremige Pecorinosauce und knuspriger Guanciale', '17', ''],
      ['Ravioli al Gorgonzola e Pistacchio', 'Ricotta-Spinat-Füllung an Gorgonzolasauce und gerösteten Pistazien', '18', 'o'],
      ['Fettuccine Salmone e Langustino', 'Lachsstücke und Langustino in cremiger Hummer-Sahne-Sauce', '21,5', 'm'],
      ['Saltimbocca alla Romana', 'Kalbsmedaillons mit Parmaschinken und Salbei, dazu Gemüse und Kartoffeln', '27', ''],
      ['Grigliata di Mare', 'Gegrillte Calamari, Oktopus und Garnelen an Zitronen-Kräuteröl', '29,5', 'm'],
      ['Entrecôte alla Griglia', 'Gegrilltes Entrecôte (250 g) mit Meersalz und Kräuteröl', '29,5', ''],
      ['Cotoletta alla Milanese', 'Kalbskotelett am Knochen in knuspriger Parmesanpanade', '31,5', '']] },
    { id: 'dolci', name: 'Dolci', note: 'Süße Momente', items: [
      ['Tiramisù Classico', 'Klassisches Tiramisù', '7,5', 'o'],
      ['Panna Cotta', 'Mit Himbeersauce und frischen Früchten', '7,5', ''],
      ['Dolce Rosso', 'Vanille-Mascarponecreme mit Himbeersauce, Nüssen und knusprigem Crumble', '8', 'o', 'dolce'],
      ['Semifreddo al Tartufo', 'Halbgefrorenes mit Haselnuss und Schoko-Kern, Vanillesauce', '8,5', 'o'],
      ['Tortino al Cioccolato', 'Warmes Schokotörtchen mit Vanilleeis und Waldbeeren', '10', 'o'],
      ['Duetto', 'Tiramisù und Panna Cotta mit Himbeersauce', '12,5', '']] }
  ].map(c => ({ ...c, items: c.items.map(([name, desc, price, tags = '', img]) => ({ name, desc, price, tags, img, cat: c.name })) }));

  const PDF = {
    karte: 'https://gustaggio.de/wp-content/uploads/2026/11/Gustaggio_FoodDrinkMenu_FINAL-DEUTSCH.pdf',
    wein: 'https://gustaggio.de/wp-content/uploads/2026/11/Gustaggio_Wine_Menu_FINAL-Deutsch.pdf'
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const euro = p => p + (p.includes(',') ? '0' : ',00') + ' €';
  const telHref = t => 'tel:+49' + t.replace(/\D/g, '').slice(1);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Uhrzeit immer in deutscher Zeit, egal wo der Gast gerade ist
  const now = () => new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Berlin' }));
  const late = d => d.getDay() === 5 || d.getDay() === 6;
  const hhmm = m => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');

  function openState() {
    const n = now(), m = n.getHours() * 60 + n.getMinutes(), end = late(n) ? 1410 : 1380;
    if (m >= 690 && m < end) return { open: true, text: 'Regulär geöffnet bis ' + hhmm(end) + ' Uhr' };
    return { open: false, text: (m < 690 ? 'Öffnet heute um 11:30 Uhr' : 'Öffnet morgen um 11:30 Uhr') };
  }

  function times(d) {
    const n = now(), same = d.toDateString() === n.toDateString();
    const from = same ? n.getHours() * 60 + n.getMinutes() + 30 : 0, last = late(d) ? 1320 : 1290, out = [];
    for (let t = 690; t <= last; t += 30) if (t >= from) out.push(hhmm(t));
    return out;
  }

  function days(count = 14) {
    const out = [], n = now();
    for (let i = 0; out.length < count; i++) {
      const d = new Date(n.getFullYear(), n.getMonth(), n.getDate() + i);
      if (!times(d).length) continue;
      const dm = d.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' });
      const wd = d.toLocaleDateString('de-DE', { weekday: 'short' }).replace('.', '');
      out.push({ d, key: d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(), wd: i === 0 ? 'Heute' : i === 1 ? 'Morgen' : wd, dm, label: (i === 0 ? 'heute' : i === 1 ? 'morgen' : wd) + ', ' + dm });
    }
    return out;
  }

  const DAYS = days();
  const state = { loc: 'leonberg', people: 2, day: DAYS[0].key, time: '', dishes: [] };
  const subs = [];
  const dayObj = () => DAYS.find(x => x.key === state.day) || DAYS[0];
  function fixTime() {
    const t = times(dayObj().d);
    if (!t.includes(state.time)) state.time = t.includes('19:00') ? '19:00' : t[0];
  }
  fixTime();
  function set(patch) { Object.assign(state, patch); fixTime(); subs.forEach(f => f(state)); }
  function on(f) { subs.push(f); f(state); }
  function toggleDish(name) {
    const has = state.dishes.includes(name);
    set({ dishes: has ? state.dishes.filter(x => x !== name) : [...state.dishes, name] });
    return !has;
  }
  const summary = () => `${state.people} ${state.people === 1 ? 'Person' : 'Personen'}, ${dayObj().label}, ${state.time} Uhr`;

  /* Buchungsfenster: Visito wird erst nach dem Klick geladen, der Gast bleibt auf der Seite. */
  let dlg;
  function book(loc) {
    if (loc) set({ loc });
    const L = LOC[state.loc];
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.className = 'g-sheet';
      dlg.setAttribute('aria-labelledby', 'g-sheet-t');
      document.body.append(dlg);
      dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('[data-x]')) dlg.close(); });
      dlg.addEventListener('close', () => { dlg.innerHTML = ''; document.documentElement.style.overflow = ''; });
    }
    dlg.innerHTML = `<div class="g-in">
      <header><div><h2 id="g-sheet-t">Tisch in ${L.name}</h2><p>${summary()}</p></div>
      <button type="button" data-x aria-label="Schließen">✕</button></header>
      ${state.dishes.length ? `<p class="g-dishes">Vorgemerkt: ${state.dishes.join(', ')}</p>` : ''}
      <p class="g-note">Wählen Sie unten Ihre Wunschzeit und bestätigen Sie. Erst dann ist der Tisch angefragt.</p>
      <div class="g-frame"><span>Buchung wird geladen …</span><iframe title="Reservierung Gustaggio ${L.name}" src="${L.book}"></iframe></div>
      <footer><a href="${telHref(L.tel)}">Lieber anrufen: ${L.tel}</a><a href="${L.book}" target="_blank" rel="noopener">In neuem Tab öffnen</a></footer></div>`;
    document.documentElement.style.overflow = 'hidden';
    dlg.showModal();
  }

  /* Karte erst nach Klick laden: vorher gehen keine Daten an Google. */
  const mapQuery = L => encodeURIComponent(`Gustaggio, ${L.street}, ${L.city}`);
  const routeHref = L => 'https://www.google.com/maps/dir/?api=1&destination=' + mapQuery(L);
  function loadMap(el, id) {
    const L = LOC[id];
    el.innerHTML = `<iframe title="Karte Gustaggio ${L.name}" loading="lazy" referrerpolicy="no-referrer" src="https://www.google.com/maps?q=${mapQuery(L)}&z=15&output=embed"></iframe>`;
  }

  /* Nächstes Gustaggio: Standort bleibt im Gerät des Gastes. */
  function nearest() {
    return new Promise((ok, no) => {
      if (!navigator.geolocation) return no(new Error('unsupported'));
      navigator.geolocation.getCurrentPosition(p => {
        const r = Math.PI / 180, a = p.coords;
        const list = Object.entries(LOC).map(([id, L]) => {
          const x = (L.lon - a.longitude) * r * Math.cos((L.lat + a.latitude) / 2 * r), y = (L.lat - a.latitude) * r;
          return { id, km: Math.sqrt(x * x + y * y) * 6371 };
        }).sort((m, n) => m.km - n.km);
        ok(list[0]);
      }, no, { timeout: 8000, maximumAge: 600000 });
    });
  }

  window.G = { LOC, MENU, PDF, DAYS, state, set, on, times, dayObj, openState, toggleDish, book, loadMap, routeHref, telHref, nearest, euro, summary, reduced, $, $$ };

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-book]');
    if (b) { e.preventDefault(); book(b.dataset.book || undefined); }
  });
})();
