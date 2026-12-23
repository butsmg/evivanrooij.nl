/* Bedrijfseconomie — havo 5, SE donderdag 14 januari 2027 (toetsweek 2): H20–H22 en H3–H7.
   Eigen vragen, gebaseerd op de leerdoelen uit de studiewijzer en de termen uit het boek (Bedrijfseconomie in Balans).
   Getallen zijn willekeurig, dus elke vraag is steeds anders. */
subject({
  id: "be", key: "be-game-v1", name: "Bedrijfseconomie", emoji: "📊",
  test: new Date(2027, 0, 14), testWord: "SE", testDay: "donderdag 14 januari", stof: "H20 t/m H22 en H3 t/m H7",
  modeName: "SE-modus", modeFrom: new Date(2027, 0, 12), modeTo: new Date(2027, 0, 15), modeFromText: "12 januari",
  levels: ["Starter", "Leerling", "Boekhouder", "Controller", "Financieel expert", "CFO"],
  fill: { vak: "bedrijfseconomie", skill: "break-even berekenen", top: "CFO" },
  note: "Oefenstof voor je SE op 14 januari: H20 t/m H22 en H3 t/m H7. Je kunt dit, Evi! 💪",
  chapters: [
    { id: "H20", name: "Kostensoorten" },
    { id: "H21", name: "Break-evenanalyse" },
    { id: "H22", name: "Resultaten, belastingen en winstverdeling" },
    { id: "H3", name: "Verzekeren, studeren en lenen" },
    { id: "H4", name: "Sparen en beleggen" },
    { id: "H5", name: "Enkelvoudige en samengestelde interest" },
    { id: "H6", name: "Woning" },
    { id: "H7", name: "Familie" }
  ]
});
const PRODUCTS = ["koptelefoons", "sporttassen", "fietslampen", "rugzakken", "telefoonhoesjes", "lightsticks", "bordspellen"];

/* ===== H20 Kostensoorten ===== */
T("H20", "afschr", "Afschrijving per jaar", () => {
  const n = pick([4, 5, 6, 8, 10]), a = rnd(30, 250) * 100, R = rnd(0, 10) * 1000, A = a * n + R;
  return calc(`Een bedrijf koopt een machine voor ${euro(A)}. De machine gaat ${n} jaar mee en heeft daarna een restwaarde van ${euro(R)}. Er wordt elk jaar met een vast bedrag afgeschreven.<br>Bereken de afschrijving per jaar.`,
    a, 0, "€", "Afschrijving per jaar = (aanschafprijs − restwaarde) ÷ aantal jaren.",
    `(${euro(A)} − ${euro(R)}) ÷ ${n} = ${euro(a)} per jaar.`);
});
T("H20", "afschr-deel", "Afschrijving in een gedeeltelijk jaar", () => {
  const n = pick([4, 5, 8]), a = rnd(3, 20) * 1200, R = rnd(0, 8) * 1000, A = a * n + R;
  const [d, m] = pick([["1 maart", 10], ["1 april", 9], ["1 juli", 6], ["1 september", 4], ["1 oktober", 3]]), ans = a * m / 12;
  return calc(`Een bestelbus kost ${euro(A)}, gaat ${n} jaar mee en heeft een restwaarde van ${euro(R)}. De bus wordt op ${d} in gebruik genomen. Er wordt per jaar een vast bedrag afgeschreven.<br>Bereken de afschrijving in het eerste jaar (tot 31 december).`,
    ans, 0, "€", `Bereken eerst de afschrijving voor een heel jaar. In het eerste jaar wordt de bus maar ${m} maanden gebruikt.`,
    `Heel jaar: (${euro(A)} − ${euro(R)}) ÷ ${n} = ${euro(a)}. Vanaf ${d} zijn het ${m} maanden: ${m}/12 × ${euro(a)} = ${euro(ans)}.`);
});
T("H20", "boekwaarde", "Boekwaarde berekenen", () => {
  const n = pick([5, 6, 8, 10]), a = rnd(20, 150) * 100, R = rnd(0, 10) * 1000, A = a * n + R, k = rnd(2, n - 1), bw = A - k * a;
  return calc(`Een machine is gekocht voor ${euro(A)}. Levensduur: ${n} jaar. Restwaarde: ${euro(R)}. Er wordt jaarlijks een vast bedrag afgeschreven.<br>Bereken de boekwaarde na ${k} jaar.`,
    bw, 0, "€", "Boekwaarde = aanschafprijs − alle afschrijvingen tot nu toe.",
    `Per jaar: (${euro(A)} − ${euro(R)}) ÷ ${n} = ${euro(a)}. Na ${k} jaar: ${euro(A)} − ${k} × ${euro(a)} = ${euro(bw)}.`);
});
T("H20", "afschr-gebruik", "Afschrijving naar gebruik", () => {
  const n = pick([4, 5, 8, 10]), u = pick([800, 1000, 1200, 1500, 2000]), r = rnd(4, 30), R = rnd(0, 10) * 1000, A = r * n * u + R;
  const x = u + pick([-200, -100, 100, 200]), ans = r * x;
  return calc(`Een graafmachine kost ${euro(A)} en heeft een restwaarde van ${euro(R)}. De machine kan in totaal ${nl(n * u)} uur draaien. Er wordt afgeschreven naar gebruik.<br>Dit jaar draait de machine ${nl(x)} uur. Bereken de afschrijvingskosten van dit jaar.`,
    ans, 0, "€", "Bereken eerst de afschrijving per uur: (aanschafprijs − restwaarde) ÷ totaal aantal uren.",
    `Per uur: (${euro(A)} − ${euro(R)}) ÷ ${nl(n * u)} = ${euro(r)}. Dit jaar: ${nl(x)} × ${euro(r)} = ${euro(ans)}.`);
});
T("H20", "interest-gem", "Interestkosten (gemiddeld geïnvesteerd vermogen)", () => {
  const A = rnd(20, 150) * 2000, R = rnd(0, 10) * 2000, i = pick([4, 5, 6, 8]), g = (A + R) / 2, ans = g * i / 100;
  return calc(`Een machine kost ${euro(A)} en heeft aan het einde van de levensduur een restwaarde van ${euro(R)}. Het bedrijf rekent ${i}% interest over het gemiddeld geïnvesteerd vermogen.<br>Bereken de interestkosten per jaar.`,
    ans, 0, "€", "Gemiddeld geïnvesteerd vermogen = (aanschafprijs + restwaarde) ÷ 2. Neem daar het percentage van.",
    `(${euro(A)} + ${euro(R)}) ÷ 2 = ${euro(g)}. ${i}% × ${euro(g)} = ${euro(ans)}.`);
});
T("H20", "interest-mnd", "Interest over een deel van het jaar", () => {
  const B = rnd(5, 60) * 1200, i = pick([3, 4, 5, 6]), m = pick([2, 3, 4, 6, 9]), ans = B * i / 100 * m / 12;
  return calc(`Een klant betaalt een factuur van ${euro(B)} pas na ${m} maanden. Het bedrijf rekent daarvoor ${i}% interest per jaar.<br>Bereken de interest over deze ${m} maanden.`,
    ans, 0, "€", "Interest = bedrag × percentage × (aantal maanden ÷ 12).",
    `${euro(B)} × ${i}% × ${m}/12 = ${euro(ans)}.`);
});
T("H20", "arbeidsuur", "Arbeidsuurtarief", () => {
  const U = pick([1200, 1400, 1500, 1600]), t = rnd(35, 75), P = t * U;
  return calc(`Een installatiebedrijf heeft per monteur ${euro(P)} personeelskosten per jaar. Een monteur maakt ${nl(U)} productieve uren per jaar.<br>Bereken het arbeidsuurtarief.`,
    t, 2, "€", "Arbeidsuurtarief = personeelskosten ÷ productieve uren.", `${euro(P)} ÷ ${nl(U)} = ${euro(t)} per uur.`);
});
T("H20", "factuur", "Factuurtarief per uur", () => {
  const t = rnd(30, 60), o = rnd(4, 15), w = pick([10, 20, 25]), ans = r2((t + o) * (1 + w / 100));
  return calc(`Het arbeidsuurtarief van een schilder is ${euro(t)}. Daar komt een opslag van ${euro(o)} per uur bij voor kosten die niet apart op de factuur staan. Over het totaal rekent het bedrijf ${w}% winstopslag.<br>Bereken het factuurtarief per uur.`,
    ans, 2, "€", "Tel eerst de opslag bij het arbeidsuurtarief op. Doe daarna de winstopslag erover.",
    `(${euro(t)} + ${euro(o)}) × ${nl(1 + w / 100)} = ${euro(ans, 2)}.`);
});
T("H20", "index", "Index", () => {
  const X = rnd(20, 90) * 1000, idx = rnd(1020, 1400) / 10, Y = Math.round(X * idx / 100);
  return calc(`In 2025 was de omzet van een winkel ${euro(X)}. In 2026 was de omzet ${euro(Y)}.<br>Bereken de index van de omzet in 2026 (2025 = 100). Rond af op 1 decimaal.`,
    idx, 1, "", "Index = bedrag nieuw jaar ÷ bedrag basisjaar × 100.", `${euro(Y)} ÷ ${euro(X)} × 100 = ${nl(idx)}.`);
});
M("H20", "begrip", "Kostensoorten (begrippen)", [
  ["Welke kosten horen <b>niet</b> bij de personeelskosten van een werkgever?", "Afschrijving op de bedrijfsauto", ["Brutolonen", "Wettelijke sociale lasten", "Pensioenpremie (werkgeversdeel)"],
    "Personeelskosten zijn alle kosten die de werkgever voor zijn werknemers maakt.", "Afschrijving hoort bij de kosten van duurzame productiemiddelen, niet bij personeelskosten."],
  ["Op welk bezit wordt <b>niet</b> afgeschreven?", "Grond", ["Gebouw", "Machine", "Bestelauto"],
    "Welk bezit slijt niet door gebruik?", "Grond slijt niet en gaat niet kapot. Daarom wordt er niet op afgeschreven."],
  ["Welke kostensoort heeft een handelsonderneming wel, maar een dienstverlenend bedrijf meestal niet?", "Inkoopwaarde van de omzet", ["Personeelskosten", "Huisvestingskosten", "Afschrijvingskosten"],
    "Een handelsonderneming koopt goederen in en verkoopt ze weer.", "De inkoopwaarde van de omzet is wat de verkochte goederen bij inkoop kostten. Een dienstverlener verkoopt geen goederen."],
  ["Welke kosten zijn <b>diensten van derden</b>?", "De rekening van een extern schoonmaakbedrijf", ["Het salaris van de eigen receptionist", "De afschrijving op de computers", "De interest op een banklening"],
    "‘Derden’ zijn andere bedrijven die werk voor jou doen.", "Diensten van derden zijn diensten die andere bedrijven leveren, zoals schoonmaak, beveiliging of een accountant."],
  ["Wat is het <b>arbeidsuurtarief</b>?", "De personeelskosten per productief uur", ["Het nettoloon per uur", "Het bedrag dat de klant per uur betaalt", "Het brutoloon per gewerkt uur"],
    "Het gaat om de kosten voor de werkgever, verdeeld over de uren die je aan klanten kunt doorberekenen.", "Arbeidsuurtarief = personeelskosten ÷ productieve uren. Het factuurtarief (wat de klant betaalt) ligt hoger."]
]);

/* ===== H21 Break-evenanalyse ===== */
T("H21", "db", "Dekkingsbijdrage per stuk", () => {
  const p = rnd(20, 120), v1 = rnd(5, Math.floor(p * .5)), v2 = rnd(1, 5), d = p - v1 - v2, prod = pick(PRODUCTS);
  return calc(`Een webshop verkoopt ${prod} voor ${euro(p)} per stuk. De inkoopprijs is ${euro(v1)} per stuk en de overige variabele kosten zijn ${euro(v2)} per stuk.<br>Bereken de dekkingsbijdrage per stuk.`,
    d, 2, "€", "Dekkingsbijdrage per stuk = verkoopprijs − variabele kosten per stuk.", `${euro(p)} − ${euro(v1)} − ${euro(v2)} = ${euro(d)}.`);
});
const beData = () => { const d = rnd(5, 60), q = rnd(20, 200) * 100, v = rnd(3, 40); return { d, q, v, p: d + v, CK: d * q, prod: pick(PRODUCTS) }; };
T("H21", "be-afzet", "Break-evenafzet berekenen", () => {
  const { d, q, v, p, CK, prod } = beData();
  return calc(`Een bedrijf verkoopt ${prod} voor ${euro(p)} per stuk. De variabele kosten zijn ${euro(v)} per stuk. De constante kosten zijn ${euro(CK)} per jaar.<br>Bereken de break-evenafzet.`,
    q, 0, "stuks", "Break-evenafzet = constante kosten ÷ dekkingsbijdrage per stuk.",
    `Dekkingsbijdrage: ${euro(p)} − ${euro(v)} = ${euro(d)}. Break-evenafzet: ${euro(CK)} ÷ ${euro(d)} = ${nl(q)} stuks.`);
});
T("H21", "be-omzet", "Break-evenomzet berekenen", () => {
  const { d, q, v, p, CK, prod } = beData();
  return calc(`Een bedrijf verkoopt ${prod} voor ${euro(p)} per stuk. De variabele kosten zijn ${euro(v)} per stuk. De constante kosten zijn ${euro(CK)} per jaar.<br>Bereken de break-evenomzet.`,
    q * p, 0, "€", "Bereken eerst de break-evenafzet (constante kosten ÷ dekkingsbijdrage per stuk). Vermenigvuldig dan met de verkoopprijs.",
    `Dekkingsbijdrage: ${euro(p)} − ${euro(v)} = ${euro(d)}. Break-evenafzet: ${euro(CK)} ÷ ${euro(d)} = ${nl(q)} stuks. Break-evenomzet: ${nl(q)} × ${euro(p)} = ${euro(q * p)}.`);
});
T("H21", "winst", "Afzet bij een gewenste winst", () => {
  const { d, q, v, p, CK, prod } = beData(), q2 = rnd(5, 100) * 100, W = d * q2;
  return calc(`Een bedrijf verkoopt ${prod} voor ${euro(p)} per stuk. De variabele kosten zijn ${euro(v)} per stuk en de constante kosten ${euro(CK)} per jaar. Het bedrijf wil ${euro(W)} winst maken.<br>Hoeveel stuks moet het bedrijf daarvoor verkopen?`,
    q + q2, 0, "stuks", "Afzet = (constante kosten + gewenste winst) ÷ dekkingsbijdrage per stuk.",
    `(${euro(CK)} + ${euro(W)}) ÷ (${euro(p)} − ${euro(v)}) = ${euro(CK + W)} ÷ ${euro(d)} = ${nl(q + q2)} stuks.`);
});
T("H21", "resultaat", "Verwacht resultaat berekenen", () => {
  const { d, q, v, p, CK, prod } = beData(), x = q + rnd(5, 100) * 100, ans = x * d - CK;
  return calc(`Een bedrijf verwacht ${nl(x)} ${prod} te verkopen voor ${euro(p)} per stuk. De variabele kosten zijn ${euro(v)} per stuk. De constante kosten zijn ${euro(CK)}.<br>Bereken het verwachte resultaat.`,
    ans, 0, "€", "Resultaat = afzet × dekkingsbijdrage per stuk − constante kosten.",
    `${nl(x)} × (${euro(p)} − ${euro(v)}) − ${euro(CK)} = ${euro(x * d)} − ${euro(CK)} = ${euro(ans)}.`);
});
const VARCONST = [
  ["De inkoopwaarde van de verkochte goederen", 0], ["De huur van het bedrijfspand", 1], ["Verpakkingskosten per verkocht product", 0],
  ["Het vaste salaris van de bedrijfsleider", 1], ["De afschrijving op het gebouw", 1], ["Provisie voor verkopers per verkocht product", 0],
  ["De premie van de brandverzekering", 1], ["Grondstoffen voor de productie", 0], ["Verzendkosten per pakketje", 0], ["Het abonnement op de boekhoudsoftware", 1]
];
T("H21", "var-const", "Variabele of constante kosten", () => {
  const [item, k] = pick(VARCONST), opts = ["Variabele kosten", "Constante kosten"];
  return mc(`Zijn dit variabele of constante kosten?<br><b>${item}</b>`, opts[k], [opts[1 - k]],
    "Variabele kosten veranderen mee met de afzet. Constante kosten blijven gelijk, hoeveel je ook verkoopt.",
    k ? "Deze kosten blijven gelijk, ook als je meer of minder verkoopt. Dus constante kosten." : "Deze kosten stijgen als je meer verkoopt. Dus variabele kosten.", false);
});
M("H21", "begrip", "Break-even: begrippen en grafiek", [
  ["Wat geldt bij de break-evenafzet?", "Totale opbrengsten = totale kosten", ["Dekkingsbijdrage = 0", "Variabele kosten = constante kosten", "De winst is zo hoog mogelijk"],
    "Break-even betekent: geen winst en geen verlies.", "Bij break-even zijn de opbrengsten precies gelijk aan de kosten: resultaat € 0. De totale dekkingsbijdrage is dan gelijk aan de constante kosten."],
  ["De verkoopprijs stijgt en de kosten blijven gelijk. Wat gebeurt er met de break-evenafzet?", "Die daalt", ["Die stijgt", "Die blijft gelijk"],
    "Wat gebeurt er met de dekkingsbijdrage per stuk?", "Een hogere prijs geeft een hogere dekkingsbijdrage per stuk. Je hebt dan minder stuks nodig om de constante kosten terug te verdienen."],
  ["De constante kosten stijgen. Wat gebeurt er met de break-evenafzet?", "Die stijgt", ["Die daalt", "Die blijft gelijk"],
    "Break-evenafzet = constante kosten ÷ dekkingsbijdrage per stuk.", "Meer constante kosten betekent dat je meer stuks moet verkopen om ze terug te verdienen."],
  ["In een grafiek staan de lijnen TO (totale opbrengst) en TK (totale kosten). Waar ligt het break-evenpunt?", "Waar TO en TK elkaar snijden", ["Waar TK de verticale as raakt", "Waar TO het hoogst is", "Waar TK horizontaal loopt"],
    "Bij break-even zijn opbrengsten en kosten gelijk.", "Op het snijpunt van TO en TK is het resultaat € 0. Rechts daarvan maak je winst, links verlies."],
  ["In de grafiek ligt links van het break-evenpunt de TK-lijn boven de TO-lijn. Wat betekent dat?", "Het bedrijf maakt verlies", ["Het bedrijf maakt winst", "Het bedrijf speelt quitte", "De variabele kosten zijn nul"],
    "Wat is groter: de kosten of de opbrengsten?", "Als de totale kosten hoger zijn dan de totale opbrengsten, is er verlies."],
  ["Waar begint de TK-lijn in een break-evengrafiek (bij afzet 0)?", "Bij de constante kosten", ["Bij € 0", "Bij de variabele kosten per stuk", "Bij de break-evenomzet"],
    "Welke kosten heb je ook als je niets verkoopt?", "Ook zonder verkoop heb je constante kosten. Daarom begint TK op de hoogte van de constante kosten. TO begint wel bij € 0."],
  ["In een grafiek staan de constante kosten en de totale dekkingsbijdrage. Waar ligt het break-evenpunt?", "Waar de dekkingsbijdrage-lijn de lijn van de constante kosten snijdt", ["Waar de dekkingsbijdrage nul is", "Waar de constante kosten nul zijn", "Helemaal rechts in de grafiek"],
    "Bij break-even moet de dekkingsbijdrage precies alle constante kosten betalen.", "Bij break-even geldt: totale dekkingsbijdrage = constante kosten. Dat is het snijpunt van die twee lijnen."]
]);

/* ===== H22 Resultaten, belastingen en winstverdeling ===== */
T("H22", "uurtarief", "Uurtarief van een machine", () => {
  const n = pick([5, 8, 10]), u = pick([300, 320, 400, 500]), r = rnd(8, 30), R = rnd(1, 8) * 1000, A = r * n * u + R, o = rnd(5, 20), t = r + o;
  return calc(`Een hoveniersbedrijf koopt een minigraver voor ${euro(A)}. Restwaarde ${euro(R)}, levensduur ${n} jaar, ${u} gebruiksuren per jaar. De overige kosten zijn ${euro(o)} per gebruiksuur.<br>Bereken het totale uurtarief van de minigraver.`,
    t, 2, "€", "Afschrijving per uur = (aanschafprijs − restwaarde) ÷ (jaren × uren per jaar). Tel daar de overige kosten per uur bij op.",
    `Afschrijving per uur: (${euro(A)} − ${euro(R)}) ÷ (${n} × ${u}) = ${euro(r)}. Uurtarief: ${euro(r)} + ${euro(o)} = ${euro(t)}.`);
});
T("H22", "offerte", "Offerte met winstopslag", () => {
  const h = rnd(10, 60), t = rnd(25, 45), w = pick([20, 25, 30]), ans = r2(h * t * (1 + w / 100));
  return calc(`Een klusbedrijf maakt een offerte. Er is ${h} uur werk nodig. De kosten zijn ${euro(t)} per uur. Het bedrijf rekent ${w}% winstopslag.<br>Welk bedrag komt in de offerte?`,
    ans, 2, "€", "Uren × kosten per uur, en dan × (1 + winstopslag).", `${h} × ${euro(t)} × ${nl(1 + w / 100)} = ${euro(ans, 2)}.`);
});
T("H22", "verschil", "Verschillenanalyse (begroot vs. werkelijk)", () => {
  const qb = rnd(10, 40) * 1000, qw = qb + pick([-4, -3, -2, -1, 1, 2, 3, 5, 8]) * 1000;
  const pb = rnd(150, 400) / 100, pw = r2(pb + pick([-20, -15, -10, -5, 5, 10, 15]) / 100);
  const ib = r2(Math.round(pb * 60) / 100), iw = r2(ib + pick([-8, -5, -3, 2, 4, 6, 10]) / 100);
  const intro = `Een groothandel begrootte ${nl(qb)} stuks te verkopen voor ${euro(pb, 2)} per stuk, met een inkoopprijs van ${euro(ib, 2)} per stuk.<br>In werkelijkheid verkocht hij ${nl(qw)} stuks voor ${euro(pw, 2)} per stuk, met een inkoopprijs van ${euro(iw, 2)}.<br>`;
  const hl = x => x > 0 ? "hoger" : "lager";
  const dq = Math.abs(qw - qb), meer = qw > qb;
  const v = rnd(0, 4);
  if (v === 0) { const a = r2(dq * pb);
    return calc(intro + `Er is ${meer ? "meer" : "minder"} verkocht dan begroot. Hoeveel is het brutoresultaat daardoor ${meer ? "hoger" : "lager"} door ${meer ? "extra" : "minder"} omzet?`, a, 2, "€",
      "Verschil in afzet × begrote verkoopprijs.",
      `${nl(dq)} × ${euro(pb, 2)} = ${euro(a, 2)} ${meer ? "extra" : "minder"} omzet. Dit is ${meer ? "voordelig" : "nadelig"}.`); }
  if (v === 1) { const a = r2(dq * ib);
    return calc(intro + `Er is ${meer ? "meer" : "minder"} verkocht, dus ook ${meer ? "meer" : "minder"} ingekocht. Hoeveel is het brutoresultaat daardoor ${meer ? "lager" : "hoger"} door ${meer ? "meer" : "minder"} inkoop?`, a, 2, "€",
      "Verschil in afzet × begrote inkoopprijs.",
      `${nl(dq)} × ${euro(ib, 2)} = ${euro(a, 2)}. Dit is ${meer ? "nadelig" : "voordelig"}: er is ${meer ? "meer" : "minder"} ingekocht.`); }
  if (v === 2) { const a = r2(Math.abs(pw - pb) * qw);
    return calc(intro + `De verkoopprijs was ${hl(pw - pb)} dan begroot. Hoeveel is het brutoresultaat daardoor ${hl(pw - pb)}?`, a, 2, "€",
      "Verschil in verkoopprijs × werkelijke afzet.",
      `${euro(Math.abs(pw - pb), 2)} × ${nl(qw)} = ${euro(a, 2)}. Dit is ${pw > pb ? "voordelig" : "nadelig"}.`); }
  if (v === 3) { const a = r2(Math.abs(iw - ib) * qw);
    return calc(intro + `De inkoopprijs was ${hl(iw - ib)} dan begroot. Hoeveel is het brutoresultaat daardoor ${hl(ib - iw)}?`, a, 2, "€",
      "Verschil in inkoopprijs × werkelijke afzet.",
      `${euro(Math.abs(iw - ib), 2)} × ${nl(qw)} = ${euro(a, 2)}. Dit is ${iw < ib ? "voordelig" : "nadelig"}: er is ${iw < ib ? "minder" : "meer"} per stuk betaald.`); }
  const vn = x => x > 0 ? "voordelig" : "nadelig";
  return mc(intro + "Is het verschil door de <b>afwijkende verkoopprijs</b> voordelig of nadelig voor het brutoresultaat?", vn(pw - pb), [vn(pb - pw)],
    "Was de werkelijke verkoopprijs hoger of lager dan begroot?", `De verkoopprijs was ${hl(pw - pb)} dan begroot, dus het verschil is ${vn(pw - pb)} voor het brutoresultaat.`, ["voordelig", "nadelig"]);
});
T("H22", "vpb", "Vennootschapsbelasting berekenen", () => {
  const rates = "Gebruik deze tarieven: 19% over de eerste € 200.000 winst en 25,8% over de winst daarboven.";
  if (Math.random() < .4) { const W = rnd(20, 200) * 1000, a = Math.round(.19 * W);
    return calc(`Een bv heeft een belastbare winst van ${euro(W)}. ${rates}<br>Bereken de vennootschapsbelasting.`, a, 0, "€",
      "Valt de winst helemaal in de eerste schijf?", `De winst is niet hoger dan € 200.000, dus alles tegen 19%: 19% × ${euro(W)} = ${euro(a)}.`); }
  const W = rnd(250, 900) * 1000, a = Math.round(38000 + .258 * (W - 200000));
  return calc(`Een bv heeft een belastbare winst van ${euro(W)}. ${rates}<br>Bereken de vennootschapsbelasting.`, a, 0, "€",
    "Reken in twee stukken: de eerste € 200.000 tegen 19% en de rest tegen 25,8%.",
    `19% × € 200.000 = € 38.000. 25,8% × (${euro(W)} − € 200.000) = ${euro(a - 38000)}. Samen: ${euro(a)}.`);
});
T("H22", "winstverdeling", "Dividend en winstreserve", () => {
  const N = rnd(10, 200) * 10000, d = pick([4, 5, 6, 8, 10]), div = N * d / 100, v = rnd(0, 2);
  if (v === 0) return calc(`Een nv heeft een geplaatst aandelenkapitaal van ${euro(N)} (nominale waarde). Het bedrijf keert ${d}% cashdividend uit.<br>Bereken het totale cashdividend.`,
    div, 0, "€", "Het dividendpercentage gaat over de nominale waarde van de geplaatste aandelen.", `${d}% × ${euro(N)} = ${euro(div)}.`);
  if (v === 1) { const WNB = div + rnd(5, 200) * 1000;
    return calc(`Een nv heeft een winst na belasting van ${euro(WNB)}. Het geplaatst aandelenkapitaal is ${euro(N)}. Het bedrijf keert ${d}% cashdividend uit en voegt de rest van de winst toe aan de winstreserve.<br>Bereken de toevoeging aan de winstreserve.`,
      WNB - div, 0, "€", "Bereken eerst het dividend. Wat over is, gaat naar de winstreserve.",
      `Dividend: ${d}% × ${euro(N)} = ${euro(div)}. Winstreserve: ${euro(WNB)} − ${euro(div)} = ${euro(WNB - div)}.`); }
  const x = rnd(1, 20) * 50, dpa = rnd(50, 300) / 100, bruto = r2(x * dpa), net = r2(bruto * .85);
  return calc(`Jij hebt ${x} aandelen. Het bedrijf keert ${euro(dpa, 2)} dividend per aandeel uit. Er wordt 15% dividendbelasting ingehouden.<br>Hoeveel dividend ontvang je netto?`,
    net, 2, "€", "Bereken eerst het brutodividend. Daarvan krijg je 85%.", `${x} × ${euro(dpa, 2)} = ${euro(bruto, 2)}. Netto: 85% × ${euro(bruto, 2)} = ${euro(net, 2)}.`);
});
M("H22", "fiscaal", "Belastingen en ondernemingsfaciliteiten", [
  ["Welke regeling geldt alleen voor een eenmanszaak (inkomstenbelasting) en <b>niet</b> voor een bv?", "Zelfstandigenaftrek", ["Kleinschaligheidsinvesteringsaftrek", "Energie-investeringsaftrek", "Milieu-investeringsaftrek"],
    "Het woord ‘zelfstandige’ zegt al veel.", "De zelfstandigenaftrek (en startersaftrek) is voor ondernemers in de inkomstenbelasting. De investeringsaftrekken gelden ook voor een bv."],
  ["Welke belasting betaalt een bv over haar winst?", "Vennootschapsbelasting", ["Inkomstenbelasting", "Dividendbelasting", "Omzetbelasting (btw)"],
    "Een bv is een ‘vennootschap’.", "Een bv of nv betaalt vennootschapsbelasting. Een eenmanszaak valt onder de inkomstenbelasting."],
  ["Een ondernemer schrijft in het eerste jaar extra veel af (willekeurige afschrijving). Wat is het gevolg als het belastingtarief gelijk blijft?", "Hij betaalt de belasting later, maar in totaal niet minder", ["Hij betaalt in totaal minder belasting", "Hij betaalt in totaal meer belasting", "Zijn winst over alle jaren samen wordt lager"],
    "De totale afschrijving over alle jaren blijft even groot.", "Willekeurige afschrijving schuift kosten naar voren. Eerst betaal je minder belasting, later meer. Het is uitstel van belasting."],
  ["Een bedrijf herwaardeert zijn gebouw: de balanswaarde stijgt. Kan het bedrijf daardoor meer cashdividend uitkeren?", "Nee, er komt geen geld binnen", ["Ja, de winst stijgt", "Ja, het eigen vermogen stijgt", "Ja, de liquide middelen stijgen"],
    "Komt er door een herwaardering echt geld op de bank?", "Een herwaardering verhoogt alleen de waarde op de balans. Er komen geen liquide middelen bij, dus daar kun je geen cashdividend van betalen."],
  ["Waarom kiest een ondernemer met risicovol werk vaak voor een bv?", "De aansprakelijkheid is beperkt", ["Een bv betaalt nooit belasting", "Een bv hoeft geen boekhouding bij te houden", "Een bv krijgt zelfstandigenaftrek"],
    "Wat gebeurt er met het privévermogen als het bedrijf schulden heeft?", "Bij een bv is de ondernemer in principe niet met zijn privévermogen aansprakelijk voor de schulden van het bedrijf."],
  ["Het werkelijke resultaat is lager dan het verwachte resultaat. Hoe heet zo'n verschil?", "Een nadelig verschil", ["Een voordelig verschil", "Een break-evenverschil", "Een dekkingsbijdrage"],
    "Is het goed of slecht voor de winst?", "Alles wat het resultaat lager maakt dan verwacht, is een nadelig verschil."]
]);

/* ===== H3 Verzekeren, studeren en lenen ===== */
T("H3", "premie", "Premie met assurantiebelasting", () => {
  const S = rnd(10, 80) * 10000, p = pick([1, 1.5, 2, 2.5]), k = pick([7.5, 10, 12.5, 15]), prem = S * p / 1000, ans = r2((prem + k) * 1.21);
  return calc(`Je sluit een inboedelverzekering af. De verzekerde som is ${euro(S)}. De premie is ${nl(p)}‰ (promille) van de verzekerde som. Daarnaast betaal je ${euro(k, 2)} poliskosten. Over het totaal komt 21% assurantiebelasting.<br>Bereken het bedrag dat je betaalt.`,
    ans, 2, "€", "‰ betekent ‘per duizend’. Premie = verzekerde som × " + nl(p) + " ÷ 1000. Tel de poliskosten erbij en doe dan × 1,21.",
    `Premie: ${euro(S)} × ${nl(p)} ÷ 1000 = ${euro(prem)}. Plus poliskosten: ${euro(prem + k, 2)}. × 1,21 = ${euro(ans, 2)}.`);
});
T("H3", "bonusmalus", "Bonus-malus: premie met korting", () => {
  const B = rnd(40, 120) * 10, k = pick([30, 40, 45, 55, 60, 65, 70, 75]), ans = r2(B * (1 - k / 100) * 1.21);
  return calc(`Je autoverzekering heeft een basispremie van ${euro(B)} per jaar (zonder assurantiebelasting). Door je schadevrije jaren krijg je ${k}% korting. Daarna komt er 21% assurantiebelasting bij.<br>Bereken de premie die je dit jaar betaalt.`,
    ans, 2, "€", `Met ${k}% korting betaal je ${100 - k}% van de basispremie. Doe daarna × 1,21.`,
    `${100 - k}% × ${euro(B)} × 1,21 = ${euro(ans, 2)}.`);
});
T("H3", "eigenrisico", "Eigen risico", () => {
  const e = pick([100, 150, 250, 350, 500]), s = e + rnd(2, 60) * 50;
  return calc(`Je hebt ${euro(s)} schade aan je auto. Je verzekering vergoedt de schade, maar heeft een eigen risico van ${euro(e)}.<br>Hoeveel keert de verzekeraar uit?`,
    s - e, 0, "€", "Het eigen risico betaal je zelf.", `${euro(s)} − ${euro(e)} = ${euro(s - e)}.`);
});
T("H3", "krediet", "Doorlopend krediet: rente en aflossing", () => {
  const L = rnd(5, 30) * 1000, m = pick([0.5, 0.6, 0.65, 0.75, 0.8]), T0 = Math.ceil(L * m / 100 / 50) * 50 + pick([100, 150, 200]), second = Math.random() < .5;
  const ren1 = r2(L * m / 100), a1 = r2(T0 - ren1), ren2 = r2((L - a1) * m / 100), a2 = r2(T0 - ren2);
  return calc(`Je hebt een doorlopend krediet van ${euro(L)}. De rente is ${nl(m)}% per maand over het openstaande saldo. Je betaalt elke maand een vast bedrag van ${euro(T0)} (rente + aflossing).<br>Bereken de aflossing in de ${second ? "tweede" : "eerste"} maand.`,
    second ? a2 : a1, 2, "€", "Aflossing = maandbedrag − rente. De rente bereken je over wat je nog schuldig bent." + (second ? " In maand 2 is de schuld al lager door de aflossing van maand 1." : ""),
    `Maand 1: rente ${nl(m)}% × ${euro(L)} = ${euro(ren1, 2)}, aflossing ${euro(T0)} − ${euro(ren1, 2)} = ${euro(a1, 2)}.` +
    (second ? ` Maand 2: rente ${nl(m)}% × ${euro(r2(L - a1), 2)} = ${euro(ren2, 2)}, aflossing ${euro(T0)} − ${euro(ren2, 2)} = ${euro(a2, 2)}.` : ""));
});
M("H3", "verzekeren", "Soorten verzekeringen", [
  ["Welke verzekering is een <b>levensverzekering</b>?", "Overlijdensrisicoverzekering", ["Inboedelverzekering", "Aansprakelijkheidsverzekering", "Autoverzekering"],
    "Een levensverzekering keert uit bij overlijden of als je een bepaalde leeftijd haalt.", "Bij een levensverzekering hangt de uitkering af van leven of overlijden. De andere drie zijn schadeverzekeringen: die vergoeden schade."],
  ["Je stoot bij een vriendin per ongeluk haar laptop van tafel. Welke verzekering vergoedt dit?", "Aansprakelijkheidsverzekering", ["Inboedelverzekering", "Opstalverzekering", "Reisverzekering"],
    "Het gaat om schade aan spullen van iemand anders.", "Een aansprakelijkheidsverzekering betaalt schade die jij bij anderen veroorzaakt. Je eigen spullen vallen daar niet onder."],
  ["Waarom hebben veel verzekeringen een eigen risico (behalve om minder uit te keren)?", "Mensen zijn dan voorzichtiger", ["Dan hoef je geen premie te betalen", "Dan keert de verzekeraar sneller uit", "Dat is wettelijk verplicht"],
    "Wat doe jij als je een deel van de schade zelf moet betalen?", "Als je zelf een deel moet betalen, ben je voorzichtiger. Daardoor is er minder schade."],
  ["Welke verzekering is een <b>schadeverzekering</b>?", "Opstalverzekering", ["Overlijdensrisicoverzekering", "Lijfrenteverzekering", "Uitvaartverzekering"],
    "Een schadeverzekering vergoedt schade aan iets dat je bezit.", "Een opstalverzekering vergoedt schade aan het huis zelf (bijvoorbeeld door brand). Dat is een schadeverzekering."]
]);
M("H3", "lenen", "Vormen van lenen", [
  ["Wat is het kenmerk van een <b>doorlopend krediet</b>?", "Wat je hebt afgelost, kun je opnieuw opnemen", ["Je wordt pas eigenaar na de laatste termijn", "De rente staat de hele looptijd vast", "Er is een huis als onderpand"],
    "Denk aan de naam: het krediet ‘loopt door’.", "Bij een doorlopend krediet heb je een kredietlimiet. Afgeloste bedragen kun je weer opnemen."],
  ["Wat is het verschil tussen <b>huurkoop</b> en <b>koop op afbetaling</b>?", "Bij huurkoop word je pas eigenaar na de laatste termijn", ["Bij huurkoop word je meteen eigenaar", "Bij koop op afbetaling betaal je geen rente", "Bij koop op afbetaling word je nooit eigenaar"],
    "Wanneer is het product echt van jou?", "Bij koop op afbetaling ben je meteen eigenaar. Bij huurkoop pas als alles is betaald."],
  ["Waarom is de rente op een hypothecaire lening meestal lager dan op een consumptief krediet?", "De bank heeft het huis als onderpand", ["Een huis is goedkoper dan een auto", "De lening is korter", "De overheid betaalt een deel van de rente"],
    "Wat kan de bank doen als je niet meer betaalt?", "Bij een hypotheek mag de bank het huis laten verkopen als je niet betaalt. Het risico voor de bank is kleiner, dus de rente is lager."],
  ["Wat is <b>private lease</b>?", "Je betaalt een vast bedrag per maand voor een auto en wordt nooit eigenaar", ["Je koopt een auto in termijnen", "Je leent geld van een vriend", "Je huurt een huis van een particulier"],
    "Lease lijkt op huren.", "Bij private lease betaal je een vast maandbedrag voor het gebruik van een auto. De auto blijft van de leasemaatschappij."],
  ["Wat is een nadeel van lenen voor iets wat je wilt kopen?", "Het wordt duurder door de rente", ["Je kunt het product eerder gebruiken", "Je hoeft niet te sparen", "Je krijgt korting"],
    "Wat betaal je bovenop het geleende bedrag?", "Door de rente betaal je in totaal meer dan de prijs. Ook zit je jaren vast aan aflossingen. Een voordeel is dat je het product meteen hebt."]
]);
M("H3", "opleiding", "Opleiding als investering", [
  ["Waarom kun je een opleiding zien als een <b>investering</b>?", "Je maakt nu kosten om later meer te verdienen", ["Je krijgt studiefinanciering", "Een opleiding kost geen geld", "Je betaalt geen belasting tijdens je studie"],
    "Denk aan nu (kosten) en later (opbrengsten).", "Investeren is nu geld en tijd uitgeven om er later meer voor terug te krijgen. Met een diploma verdien je gemiddeld meer."],
  ["Hoe heet een investering in kennis en vaardigheden van mensen?", "Investering in menselijk kapitaal", ["Investering in vaste activa", "Consumptief krediet", "Vlottende activa"],
    "Het Engelse woord is ‘human capital’.", "Een opleiding is een investering in menselijk kapitaal (human capital)."],
  ["Waarom is een opleiding ook goed voor de samenleving?", "Hoger opgeleiden werken productiever en betalen meer belasting", ["Studenten betalen collegegeld", "Scholen maken winst", "Er zijn dan minder banen nodig"],
    "Wat levert het het land op als mensen beter zijn opgeleid?", "Goed opgeleide mensen werken productiever, verdienen meer (en betalen dus meer belasting) en zijn minder vaak werkloos."]
]);

/* ===== H4 Sparen en beleggen ===== */
T("H4", "divrend", "Dividendrendement", () => {
  const K = rnd(10, 120), d = rnd(20, 400) / 100, ans = r2(d / K * 100);
  return calc(`Een aandeel heeft een koers van ${euro(K)}. Het bedrijf keert ${euro(d, 2)} dividend per aandeel uit.<br>Bereken het dividendrendement in procenten (2 decimalen).`,
    ans, 2, "%", "Dividendrendement = dividend ÷ koers × 100%.", `${euro(d, 2)} ÷ ${euro(K)} × 100% = ${nl(ans)}%.`);
});
T("H4", "koersrend", "Koersrendement", () => {
  const K0 = rnd(10, 100), K1 = r2(K0 * (1 + rnd(2, 30) / 100)), ans = r2((K1 - K0) / K0 * 100);
  return calc(`Je koopt een aandeel voor ${euro(K0)}. Een jaar later is de koers ${euro(K1, 2)}.<br>Bereken het koersrendement in procenten (2 decimalen).`,
    ans, 2, "%", "Koersrendement = (nieuwe koers − oude koers) ÷ oude koers × 100%.", `(${euro(K1, 2)} − ${euro(K0)}) ÷ ${euro(K0)} × 100% = ${nl(ans)}%.`);
});
T("H4", "totaalrend", "Totaal rendement op een aandeel", () => {
  const K0 = rnd(20, 80), K1 = K0 + rnd(1, 10), d = rnd(50, 300) / 100, ans = r2((d + K1 - K0) / K0 * 100);
  return calc(`Je koopt een aandeel voor ${euro(K0)}. Je ontvangt ${euro(d, 2)} dividend en aan het eind van het jaar is de koers ${euro(K1)}.<br>Bereken het totale rendement in procenten (2 decimalen).`,
    ans, 2, "%", "Totaal rendement = (dividend + koerswinst) ÷ aankoopkoers × 100%.",
    `Koerswinst: ${euro(K1)} − ${euro(K0)} = ${euro(K1 - K0)}. (${euro(d, 2)} + ${euro(K1 - K0)}) ÷ ${euro(K0)} × 100% = ${nl(ans)}%.`);
});
T("H4", "coupon", "Couponrendement van een obligatie", () => {
  const c = pick([2, 2.5, 3, 3.5, 4, 5]), k = rnd(90, 110), ans = r2(c / k * 100);
  return calc(`Een obligatie heeft een nominale waarde van € 1.000 en een couponrente van ${nl(c)}%. Je koopt de obligatie tegen een koers van ${k}% (dus voor ${euro(k * 10)}).<br>Bereken het couponrendement in procenten (2 decimalen).`,
    ans, 2, "%", "Interest per jaar = couponrente × nominale waarde. Deel dat door wat je betaald hebt.",
    `Interest: ${nl(c)}% × € 1.000 = ${euro(c * 10)}. ${euro(c * 10)} ÷ ${euro(k * 10)} × 100% = ${nl(ans)}%.`);
});
T("H4", "portefeuille", "Gewogen rendement van een portefeuille", () => {
  const w = pick([20, 30, 40, 60, 70]), ro = rnd(5, 40) / 10, ra = rnd(10, 120) / 10, ans = r2(w / 100 * ro + (1 - w / 100) * ra);
  return calc(`Een belegger heeft ${w}% van zijn geld in obligaties en ${100 - w}% in aandelen. Het verwachte rendement is ${nl(ro)}% op de obligaties en ${nl(ra)}% op de aandelen.<br>Bereken het verwachte rendement van de hele portefeuille (2 decimalen).`,
    ans, 2, "%", "Gewogen gemiddelde: deel × rendement, voor elk deel, en tel op.",
    `${nl(w / 100)} × ${nl(ro)}% + ${nl(1 - w / 100)} × ${nl(ra)}% = ${nl(ans)}%.`);
});
M("H4", "beleggen", "Aandelen en obligaties", [
  ["De marktrente daalt. Wat gebeurt er met de koers van bestaande obligaties?", "Die stijgt", ["Die daalt", "Die blijft gelijk"],
    "Een oude obligatie met een vaste, hogere couponrente wordt dan…?", "Nieuwe obligaties geven minder rente. Bestaande obligaties met een hogere vaste rente worden aantrekkelijker, dus hun koers stijgt."],
  ["Wat is een belegger die obligaties van een bedrijf heeft?", "Een schuldeiser van het bedrijf", ["Een mede-eigenaar van het bedrijf", "Een schuldenaar van het bedrijf", "Een werknemer van het bedrijf"],
    "Met een obligatie leen je geld uit.", "Een obligatie is een stukje van een lening. De obligatiehouder heeft het bedrijf geld geleend en is dus schuldeiser."],
  ["Wat ben je als je aandelen van een bedrijf hebt?", "Mede-eigenaar", ["Schuldeiser", "Klant", "Leverancier"],
    "Een aandeel is een deel van het eigen vermogen.", "Met een aandeel ben je voor een klein stukje eigenaar van het bedrijf. Je krijgt dividend als er winst is."],
  ["Waarom is beleggen in obligaties minder risicovol dan in aandelen?", "Obligaties hebben een vaste rente en worden afgelost", ["Obligaties hebben altijd een hogere opbrengst", "Aandelen worden altijd afgelost", "Dividend is altijd hoger dan rente"],
    "Wat staat vast bij een obligatie?", "Een obligatie geeft een vaste interest en wordt aan het eind afgelost. Bij een faillissement gaan obligatiehouders voor aandeelhouders. Dividend en koers van aandelen schommelen meer."],
  ["Over welk bedrag wordt de couponrente van een obligatie berekend?", "De nominale waarde", ["De beurskoers", "De aankoopprijs", "De emissiekoers"],
    "Het bedrag dat op de obligatie staat.", "De couponrente is altijd een percentage van de nominale waarde, wat de koers ook is."],
  ["Op welke twee manieren kun je rendement halen op een aandeel?", "Dividend en koerswinst", ["Rente en aflossing", "Premie en uitkering", "Coupon en aflossing"],
    "Wat krijg je uitbetaald, en wat gebeurt er met de waarde?", "Op een aandeel verdien je via dividend en via een stijgende koers (koersrendement)."],
  ["Waarom is spreiden van je beleggingen slim?", "Een verlies op één belegging weegt dan minder zwaar", ["Dan betaal je geen belasting", "Dan is je rendement altijd hoger", "Dan heb je geen kosten"],
    "Denk aan: niet alle eieren in één mandje.", "Door te spreiden over verschillende aandelen en obligaties is het risico kleiner: als één belegging tegenvalt, vangen de andere dat op."],
  ["Noem een reden om via een beleggingsfonds te beleggen in plaats van zelf.", "Het fonds kan het risico beter spreiden", ["Een fonds heeft geen risico", "Je krijgt altijd rente", "Een fonds heeft geen kosten"],
    "Een fonds belegt het geld van heel veel mensen samen.", "Een fonds heeft meer kennis, lagere kosten per belegde euro en kan het geld over veel verschillende beleggingen spreiden."]
]);
M("H4", "sparen", "Sparen", [
  ["Welke spaarvorm geeft meestal de hoogste rente?", "Een deposito dat 5 jaar vaststaat", ["Een vrij opneembare spaarrekening", "Geld op je betaalrekening", "Contant geld thuis"],
    "Wat krijg je ervoor terug als je je geld lang niet kunt gebruiken?", "Bij een niet-vrij opneembare spaarvorm kan de bank langer met jouw geld werken. Daarom krijg je een hogere rente."],
  ["Welke regeling zorgt ervoor dat je spaargeld tot € 100.000 per bank veilig is?", "Het depositogarantiestelsel", ["De zorgverzekering", "De bonus-malusregeling", "Het eigenwoningforfait"],
    "Het gaat om ‘deposito's’ en ‘garantie’.", "Als een bank failliet gaat, krijg je via het depositogarantiestelsel je spaargeld terug tot € 100.000 per persoon per bank."],
  ["Je zet geld 5 jaar vast tegen een vaste rente. Welk risico loop je?", "De marktrente stijgt en jij zit vast aan de lagere rente", ["De bank mag je geld houden", "Je krijgt helemaal geen rente", "De marktrente daalt en jij krijgt minder"],
    "Wat gebeurt er als de rente bij andere spaarvormen hoger wordt?", "Je rente staat vast. Als de marktrente stijgt, kun je daar niet van profiteren, want je kunt je geld niet zomaar opnemen."],
  ["Wat is een nadeel van een vrij opneembare spaarrekening?", "De rente is meestal lager", ["Je kunt er niet bij", "Je betaalt een boete bij opnemen", "Het geld is niet veilig"],
    "Wat betaal je voor het gemak dat je altijd bij je geld kunt?", "Omdat je altijd bij je geld kunt, krijg je een lagere rente dan bij een deposito."]
]);

/* ===== H5 Enkelvoudige en samengestelde interest ===== */
T("H5", "enkelvoudig", "Enkelvoudige interest", () => {
  const K = rnd(1, 20) * 1000, i = pick([2, 3, 4, 5]), n = rnd(2, 8), ans = K * i / 100 * n;
  return calc(`Je zet ${euro(K)} op een rekening met ${i}% <b>enkelvoudige</b> interest per jaar. De interest wordt niet bij het saldo opgeteld.<br>Hoeveel interest ontvang je in totaal in ${n} jaar?`,
    ans, 0, "€", "Bij enkelvoudige interest krijg je elk jaar hetzelfde bedrag: kapitaal × percentage.",
    `Per jaar: ${i}% × ${euro(K)} = ${euro(K * i / 100)}. In ${n} jaar: ${n} × ${euro(K * i / 100)} = ${euro(ans)}.`);
});
T("H5", "eindwaarde", "Eindwaarde (samengestelde interest)", () => {
  const PER = [["jaar", "jaar", 1], ["halfjaar", "halve jaren", 2], ["kwartaal", "kwartalen", 4]];
  if (Math.random() < .35) {
    const K = rnd(4, 40) * 500, i1 = pick([2, 2.5, 3, 3.5]), n1 = rnd(2, 6), n2 = rnd(2, 6), mid = r2(K * (1 + i1 / 100) ** n1);
    if (Math.random() < .5) { const i2 = r2(i1 + pick([-0.5, -0.3, 0.2, 0.4, 0.5])), ans = r2(mid * (1 + i2 / 100) ** n2);
      return calc(`Je zet ${euro(K)} op een spaarrekening tegen ${nl(i1)}% samengestelde interest per jaar. Na ${n1} jaar verandert de interest in ${nl(i2)}% per jaar. Het geld staat daarna nog ${n2} jaar uit.<br>Bereken de eindwaarde.`,
        ans, 2, "€", `Bereken eerst E${n1} = ${euro(K)} × ${f4(1 + i1 / 100)}^${n1}. Laat dat bedrag daarna nog ${n2} jaar groeien tegen ${nl(i2)}%.`,
        `E${n1} = ${euro(K)} × ${f4(1 + i1 / 100)}^${n1} = ${euro(mid, 2)}. Daarna: ${euro(mid, 2)} × ${f4(1 + i2 / 100)}^${n2} = ${euro(ans, 2)}.<br>Of in één keer: ${euro(K)} × ${f4(1 + i1 / 100)}^${n1} × ${f4(1 + i2 / 100)}^${n2}.`); }
    const W = Math.min(rnd(1, 6) * 500, Math.floor(mid / 1000) * 500), rest = r2(mid - W), ans = r2(rest * (1 + i1 / 100) ** n2);
    return calc(`Je zet ${euro(K)} op een spaarrekening tegen ${nl(i1)}% samengestelde interest per jaar. Na ${n1} jaar neem je ${euro(W)} op. De rest staat nog ${n2} jaar uit.<br>Bereken de eindwaarde.`,
      ans, 2, "€", `Bereken eerst E${n1}. Trek de opname eraf en laat de rest nog ${n2} jaar groeien.`,
      `E${n1} = ${euro(K)} × ${f4(1 + i1 / 100)}^${n1} = ${euro(mid, 2)}. Na de opname: ${euro(mid, 2)} − ${euro(W)} = ${euro(rest, 2)}. E${n2} = ${euro(rest, 2)} × ${f4(1 + i1 / 100)}^${n2} = ${euro(ans, 2)}.`);
  }
  const [per, pers] = pick(PER), K = rnd(2, 40) * 500;
  const i = per === "jaar" ? pick([1.5, 2, 2.5, 3, 3.5, 4]) : per === "halfjaar" ? pick([1, 1.25, 1.5, 1.75, 2]) : pick([0.5, 0.75, 0.8, 1, 1.25]);
  const n = rnd(3, 12), ans = r2(K * (1 + i / 100) ** n);
  return calc(`Je zet ${euro(K)} op een spaarrekening met ${nl(i)}% samengestelde interest per ${per}.<br>Bereken de eindwaarde na ${n} ${pers}.`,
    ans, 2, "€", `Eₙ = K × (1 + i)ⁿ, dus ${euro(K)} × ${f4(1 + i / 100)}^${n}. Let op: i en n in dezelfde periode.`,
    `E${n} = ${euro(K)} × ${f4(1 + i / 100)}^${n} = ${euro(ans, 2)}.`);
});
T("H5", "contant", "Contante waarde", () => {
  const E = rnd(5, 50) * 1000, hj = Math.random() < .3, i = hj ? pick([1, 1.25, 1.5, 1.75]) : pick([2, 2.5, 3, 4, 5]), y = rnd(3, 10), n = hj ? 2 * y : y, ans = r2(E * (1 + i / 100) ** -n);
  return calc(`Je wilt over ${y} jaar ${euro(E)} hebben. De bank geeft ${nl(i)}% samengestelde interest per ${hj ? "halfjaar" : "jaar"}.<br>Hoeveel moet je nu in één keer storten? (contante waarde)`,
    ans, 2, "€", `Cₙ = E × (1 + i)⁻ⁿ${hj ? `. Reken in halve jaren: n = ${n}.` : "."}`, `C${n} = ${euro(E)} × ${f4(1 + i / 100)}^−${n} = ${euro(ans, 2)}.`);
});
T("H5", "omrekenen", "Gelijkwaardig interestpercentage (andere periode)", () => {
  const P = [["maand", 12], ["kwartaal", 4], ["halfjaar", 2], ["jaar", 1]];
  let from, to; do { from = pick(P); to = pick(P); } while (from === to);
  const ip = { maand: [0.2, 0.3, 0.4, 0.5, 0.6, 0.75], kwartaal: [0.5, 0.8, 1, 1.25, 1.5], halfjaar: [1, 1.5, 1.75, 2, 2.5], jaar: [2, 3, 3.6, 4, 5, 6, 8] }[from[0]];
  const i = pick(ip), e = from[1] / to[1], fac = (1 + i / 100) ** e, ans = r2((fac - 1) * 100);
  const es = Number.isInteger(e) ? `${e}` : Number.isInteger(Math.round(1e6 / e) / 1e6) ? `(1/${Math.round(1 / e)})` : `(${from[1]}/${to[1]})`;
  return calc(`Een bank rekent ${nl(i)}% samengestelde interest per ${from[0]}.<br>Bereken het gelijkwaardige interestpercentage per ${to[0]} (2 decimalen).`,
    ans, 2, "%", `Bij samengestelde interest is ${f4(1 + i / 100)} per ${from[0]} gelijkwaardig aan ${f4(1 + i / 100)}^${es} per ${to[0]}.`,
    `${f4(1 + i / 100)}^${es} = ${f4(fac)}. Het gevraagde interestpercentage is ${nl(ans)}%.`);
});
T("H5", "schuldrest", "Schuldrest en interest na aflossing", () => {
  const n = pick([5, 8, 10, 20]), a = rnd(1, 20) * 1000, L = a * n, k = rnd(1, n - 1), rest = L - k * a, i = pick([4, 5, 6, 7.5]);
  if (Math.random() < .5) return calc(`Je leent ${euro(L)} en lost dat in ${n} jaar af met gelijke bedragen per jaar (lineair).<br>Wat is de schuldrest na ${k} jaar?`,
    rest, 0, "€", "Aflossing per jaar = lening ÷ aantal jaren. Schuldrest = lening − wat je al hebt afgelost.",
    `Aflossing: ${euro(L)} ÷ ${n} = ${euro(a)} per jaar. Na ${k} jaar: ${euro(L)} − ${k} × ${euro(a)} = ${euro(rest)}.`);
  if (Math.random() < .5) {
    const kw = Math.random() < .4, perJ = kw ? 4 : 12, nt = kw ? pick([8, 12, 16, 20]) : pick([24, 36, 48, 60]), at = kw ? rnd(4, 20) * 250 : rnd(2, 30) * 25, Lt = at * nt;
    const kt = rnd(1, nt - 1), rt = Lt - kt * at, jp = pick([6, 7.2, 8, 9, 9.6, 12]), it = r2(rt * jp / 100 / perJ), t = r2(it + at);
    const pr = kw ? "kwartaal" : "maand", prs = kw ? "kwartalen" : "maanden", elk = kw ? "elk" : "elke", hv = kw ? "het volgende" : "de volgende", jd = String(jp / 100).replace(".", ",");
    return calc(`${kw ? "Je sluit een lening af van" : "Je koopt op afbetaling en leent"} ${euro(Lt)}. Je lost dat af in ${nt} ${prs}, ${elk} ${pr} hetzelfde bedrag. De interest is ${nl(jp)}% per jaar en wordt ${elk} ${pr} berekend over de schuldrest.<br>Er zijn al ${kt} aflossingen betaald. Hoeveel betaal je ${hv} ${pr} in totaal (interest + aflossing)?`,
      t, 2, "€", `Aflossing per ${pr} = ${euro(Lt)} ÷ ${nt}. Schuldrest = lening − ${kt} × aflossing. Interest = schuldrest × (${nl(jp)}% ÷ ${perJ}).`,
      `Aflossing: ${euro(Lt)} ÷ ${nt} = ${euro(at)}. Schuldrest: ${euro(Lt)} − ${kt} × ${euro(at)} = ${euro(rt)}.<br>Interest: ${euro(rt)} × (${jd}/${perJ}) = ${euro(it, 2)}. Aflossing ${euro(at)}. Samen ${euro(t, 2)}.`);
  }
  const ans = r2(rest * i / 100);
  return calc(`Je leent ${euro(L)} tegen ${nl(i)}% interest per jaar en lost lineair af in ${n} jaar. De interest betaal je aan het eind van elk jaar over de schuld aan het begin van dat jaar.<br>Hoeveel interest betaal je in jaar ${k + 1}?`,
    ans, 2, "€", `Bereken eerst de schuldrest na ${k} jaar. Daarover betaal je in jaar ${k + 1} de interest.`,
    `Aflossing: ${euro(L)} ÷ ${n} = ${euro(a)}. Schuldrest na ${k} jaar: ${euro(rest)}. Interest: ${nl(i)}% × ${euro(rest)} = ${euro(ans, 2)}.`);
});
M("H5", "begrip", "Enkelvoudig of samengesteld", [
  ["Wat is het verschil tussen enkelvoudige en samengestelde interest?", "Bij samengestelde interest krijg je ook interest over de interest", ["Bij enkelvoudige interest krijg je meer", "Bij samengestelde interest is het percentage altijd hoger", "Er is geen verschil"],
    "Wat gebeurt er met de interest van vorig jaar?", "Bij samengestelde interest wordt de interest bij het saldo opgeteld. Het jaar erna krijg je daar ook interest over: interest op interest."],
  ["Je leent geld. Wat is voor jou gunstiger: 0,5% samengestelde interest per maand of 6% per jaar?", "6% per jaar", ["0,5% per maand", "Allebei precies even duur"],
    "Reken 1,005^12 uit.", "1,005^12 = 1,0617. Dus 0,5% per maand is 6,17% per jaar. Als lener betaal je liever 6%."],
  ["Wat bereken je met de <b>contante waarde</b>?", "Hoeveel een bedrag in de toekomst nu waard is", ["Hoeveel je spaargeld later waard is", "Hoeveel contant geld je in huis hebt", "Hoeveel rente je per maand krijgt"],
    "Contant = nu.", "De contante waarde is het bedrag dat je nu moet sparen om later een bepaald bedrag te hebben: Cₙ = E × (1 + i)⁻ⁿ."],
  ["Wat is gelijkwaardig aan 2,4% <b>enkelvoudige</b> interest per jaar?", "0,2% enkelvoudige interest per maand", ["0,2% samengestelde interest per maand", "2,4% samengestelde interest per jaar", "0,24% enkelvoudige interest per maand"],
    "Bij enkelvoudige interest mag je gewoon delen.", "Bij enkelvoudige interest is er geen interest over interest. Dan is 2,4% per jaar hetzelfde als 2,4% ÷ 12 = 0,2% per maand. Bij samengestelde interest werkt dat niet."],
  ["Wat bereken je met de <b>eindwaarde</b>?", "Hoeveel een bedrag van nu later waard is, inclusief interest", ["Hoeveel je nu moet storten", "Hoeveel je per maand aflost", "Wat het laatste aflossingsbedrag is"],
    "Eind = later.", "De eindwaarde is wat je spaargeld na een aantal perioden waard is: Eₙ = K × (1 + i)ⁿ."]
]);

/* ===== H6 Woning ===== */
const hyp = () => { const k = rnd(50, 170), L = k * 3000, a = k * 100, i = pick([3, 3.5, 4, 4.5]); return { L, a, i }; };
T("H6", "lineair", "Lineaire hypotheek berekenen", () => {
  const { L, a, i } = hyp(), j = rnd(2, 15), rest = L - (j - 1) * a, rente = r2(rest * i / 100), v = rnd(0, 2);
  if (v === 0) return calc(`Je sluit een lineaire hypotheek af van ${euro(L)} met een looptijd van 30 jaar.<br>Hoeveel los je per jaar af?`,
    a, 0, "€", "Bij lineair los je elk jaar hetzelfde bedrag af: lening ÷ looptijd.", `${euro(L)} ÷ 30 = ${euro(a)} per jaar.`);
  const base = `Je hebt een lineaire hypotheek van ${euro(L)}, looptijd 30 jaar, ${nl(i)}% interest per jaar. Interest wordt betaald over de schuld aan het begin van het jaar.<br>`;
  if (v === 1) return calc(base + `Bereken de interest in jaar ${j}.`, rente, 2, "€",
    `Aflossing per jaar: ${euro(L)} ÷ 30. Aan het begin van jaar ${j} heb je al ${j - 1} keer afgelost.`,
    `Aflossing: ${euro(a)}. Schuld begin jaar ${j}: ${euro(L)} − ${j - 1} × ${euro(a)} = ${euro(rest)}. Interest: ${nl(i)}% × ${euro(rest)} = ${euro(rente, 2)}.`);
  return calc(base + `Bereken de bruto hypotheeklasten (interest + aflossing) in jaar ${j}.`, r2(rente + a), 2, "€",
    "Bereken de aflossing per jaar en de interest over de schuld aan het begin van dat jaar. Tel ze op.",
    `Aflossing: ${euro(a)}. Schuld begin jaar ${j}: ${euro(rest)}. Interest: ${euro(rente, 2)}. Samen: ${euro(r2(rente + a), 2)}.`);
});
T("H6", "annuiteit", "Annuïteitenhypotheek: rente- en aflossingsdeel", () => {
  const L = rnd(150, 500) * 1000, i = pick([3, 3.5, 4, 4.5]), A = r2(L * (i / 100) / (1 - (1 + i / 100) ** -30));
  const int1 = r2(L * i / 100), afl1 = r2(A - int1), int2 = r2((L - afl1) * i / 100);
  const base = `Je hebt een annuïteitenhypotheek van ${euro(L)}, looptijd 30 jaar, ${nl(i)}% interest. De annuïteit is ${euro(A, 2)} per jaar.<br>`;
  if (Math.random() < .5) return calc(base + "Bereken de aflossing in het eerste jaar.", afl1, 2, "€",
    "Annuïteit = interest + aflossing. Bereken eerst de interest in jaar 1.", `Interest jaar 1: ${nl(i)}% × ${euro(L)} = ${euro(int1, 2)}. Aflossing: ${euro(A, 2)} − ${euro(int1, 2)} = ${euro(afl1, 2)}.`);
  return calc(base + "Bereken de interest in het tweede jaar.", int2, 2, "€",
    "Bereken eerst hoeveel je in jaar 1 aflost (annuïteit − interest). De schuld wordt dan lager.",
    `Jaar 1: interest ${euro(int1, 2)}, aflossing ${euro(afl1, 2)}. Schuld begin jaar 2: ${euro(r2(L - afl1), 2)}. Interest jaar 2: ${nl(i)}% × ${euro(r2(L - afl1), 2)} = ${euro(int2, 2)}.`);
});
T("H6", "fiscaal", "Belastingvoordeel en netto lasten", () => {
  const { L, a, i } = hyp(), t = pick([36, 37, 38]), int1 = r2(L * i / 100);
  if (Math.random() < .5) { const W = rnd(250, 600) * 1000, f = r2(W * 0.0035), ans = r2(t / 100 * (int1 - f));
    return calc(`Je betaalt dit jaar ${euro(int1, 2)} hypotheekrente. De WOZ-waarde van je huis is ${euro(W)} en het eigenwoningforfait is 0,35% daarvan. Je belastingtarief is ${t}%.<br>Bereken je belastingvoordeel.`,
      ans, 2, "€", "Aftrekbaar = hypotheekrente − eigenwoningforfait. Het voordeel is je belastingtarief daarover.",
      `Forfait: 0,35% × ${euro(W)} = ${euro(f, 2)}. Aftrekbaar: ${euro(int1, 2)} − ${euro(f, 2)} = ${euro(r2(int1 - f), 2)}. Voordeel: ${t}% × ${euro(r2(int1 - f), 2)} = ${euro(ans, 2)}.`); }
  const ans = r2((int1 * (1 - t / 100) + a) / 12);
  return calc(`Je hebt een lineaire hypotheek van ${euro(L)}, looptijd 30 jaar, ${nl(i)}% interest. Over de interest krijg je ${t}% belastingvoordeel (reken voor het gemak zonder eigenwoningforfait).<br>Bereken je netto maandlasten in het eerste jaar.`,
    ans, 2, "€", `Netto interest = interest × ${100 - t}%. Tel de aflossing erbij op en deel door 12.`,
    `Interest: ${euro(int1, 2)}, netto ${100 - t}% = ${euro(r2(int1 * (1 - t / 100)), 2)}. Aflossing: ${euro(a)}. (${euro(r2(int1 * (1 - t / 100)), 2)} + ${euro(a)}) ÷ 12 = ${euro(ans, 2)}.`);
});
T("H6", "kostenkoper", "Overdrachtsbelasting", () => {
  const K = rnd(250, 700) * 1000, ans = K * 0.02;
  return calc(`Je koopt een bestaand huis voor ${euro(K)}. Je betaalt 2% overdrachtsbelasting.<br>Hoeveel overdrachtsbelasting betaal je?`,
    ans, 0, "€", "2% van de koopsom.", `2% × ${euro(K)} = ${euro(ans)}.`);
});
M("H6", "hypotheek", "Hypotheek: begrippen", [
  ["Wie is bij een hypotheek de <b>hypotheekgever</b>?", "De koper die geld leent", ["De bank", "De notaris", "De makelaar"],
    "De hypotheekgever ‘geeft’ de bank een recht op het huis.", "De koper (geldlener) geeft de bank het recht van hypotheek: het recht om het huis te laten verkopen als hij niet betaalt. De bank is hypotheeknemer."],
  ["Wie regelt de eigendomsakte en de inschrijving in het kadaster?", "De notaris", ["De makelaar", "De bank", "De gemeente"],
    "Wie maakt officiële aktes op?", "De notaris maakt de eigendomsakte en de hypotheekakte op en schrijft ze in bij het kadaster."],
  ["Hoe verlopen de bruto lasten bij een <b>lineaire</b> hypotheek?", "Ze dalen elk jaar", ["Ze blijven gelijk", "Ze stijgen elk jaar"],
    "De aflossing is elk jaar gelijk. Wat gebeurt er met de rente?", "Je lost elk jaar hetzelfde af. De schuld wordt kleiner, dus de rente daalt. Daardoor dalen de lasten."],
  ["Hoe verlopen de bruto lasten bij een <b>annuïteitenhypotheek</b>?", "Ze blijven elk jaar gelijk", ["Ze dalen elk jaar", "Ze stijgen elk jaar"],
    "Annuïteit = rente + aflossing samen.", "De annuïteit blijft gelijk. Het interestdeel daalt en het aflossingsdeel stijgt. Netto (na belastingvoordeel) stijgen de lasten wel."],
  ["Waarom stijgen de netto lasten van een annuïteitenhypotheek elk jaar?", "Het interestdeel daalt, dus het belastingvoordeel ook", ["De rente stijgt elk jaar", "De aflossing wordt kleiner", "Het eigenwoningforfait daalt"],
    "Alleen de rente is aftrekbaar.", "Alleen het interestdeel is aftrekbaar. Dat wordt elk jaar kleiner, dus het belastingvoordeel daalt en je netto lasten stijgen."],
  ["Voor wie is een annuïteitenhypotheek vooral geschikt?", "Iemand van wie het inkomen nog gaat stijgen", ["Iemand van wie het inkomen gaat dalen", "Iemand die geen belasting betaalt", "Iemand die het huis snel weer verkoopt"],
    "Zijn de lasten in het begin hoger of lager dan bij lineair?", "De lasten zijn in het begin lager dan bij lineair. Dat past bij iemand die nu nog weinig verdient en later meer."],
  ["Wat betekent het als een huis ‘onder water staat’?", "De hypotheekschuld is hoger dan de waarde van het huis", ["Het huis heeft waterschade", "De rente is hoger dan de aflossing", "Het huis staat in een overstromingsgebied"],
    "Vergelijk de schuld met de waarde.", "Als de woningwaarde lager is dan de openstaande schuld, blijft er bij verkoop een restschuld over."],
  ["Waarom is een hypotheek met NHG (Nationale Hypotheek Garantie) gunstig?", "Het risico voor de bank is kleiner, dus de rente is lager", ["Je hoeft niet af te lossen", "Je krijgt huurtoeslag", "De notaris is gratis"],
    "NHG staat garant als je niet meer kunt betalen.", "Bij NHG is er een garantie als je de hypotheek niet meer kunt betalen. De bank loopt minder risico en vraagt daarom een lagere rente."]
]);
M("H6", "huren", "Huren of kopen", [
  ["Het dak van een huurhuis lekt en moet worden gerepareerd. Wie betaalt?", "De verhuurder", ["De huurder", "De gemeente", "De inboedelverzekering van de huurder"],
    "Is dit klein of groot onderhoud?", "Groot onderhoud (zoals het dak) is voor de verhuurder. Klein onderhoud (zoals een kraanleertje) is voor de huurder."],
  ["Wat is een voordeel van huren ten opzichte van kopen?", "Je kunt makkelijker verhuizen", ["Je bouwt vermogen op", "Je krijgt hypotheekrenteaftrek", "Je mag alles verbouwen"],
    "Wat is lastig als je een eigen huis hebt en snel weg wilt?", "Een huurhuis kun je opzeggen. Een koophuis moet je eerst verkopen. Huren past dus als je snel gaat verhuizen of geen eigen geld hebt."],
  ["Wat is een voordeel van kopen ten opzichte van huren?", "Je bouwt vermogen op", ["Je betaalt geen onderhoud", "Je hoeft geen opstalverzekering", "Je betaalt geen OZB"],
    "Van wie is de waardestijging van het huis?", "Als eigenaar bouw je vermogen op, en de waardestijging is voor jou. Wel betaal je zelf onderhoud, opstalverzekering en OZB."],
  ["Wie betaalt de onroerendezaakbelasting (OZB) voor een woning?", "De eigenaar", ["De huurder", "De bank", "De makelaar"],
    "De belasting gaat over het bezit van het huis.", "De gemeente stuurt de OZB-aanslag naar de eigenaar. Die hangt af van de WOZ-waarde."]
]);

/* ===== H7 Familie ===== */
T("H7", "behoefte", "Behoefte partneralimentatie", () => {
  const X = rnd(25, 70) * 100, b = rnd(5, Math.floor(.55 * X / 100)) * 100, ans = .6 * X - b;
  return calc(`Tijdens het huwelijk was het netto-gezinsinkomen ${euro(X)} per maand. Na de scheiding verdient Sanne zelf ${euro(b)} netto per maand.<br>Bereken haar behoefte aan partneralimentatie per maand. Gebruik de vuistregel van 60% van het netto-gezinsinkomen.`,
    Math.round(ans), 0, "€", "Behoefte = 60% van het netto-gezinsinkomen − wat ze zelf verdient.",
    `60% × ${euro(X)} = ${euro(.6 * X)}. Min eigen inkomen: ${euro(.6 * X)} − ${euro(b)} = ${euro(ans)}.`);
});
T("H7", "pensioen", "Pensioenverdeling bij scheiding", () => {
  const V = rnd(0, 40) * 100, P = rnd(20, 150) * 100, T0 = V + P;
  if (!V || Math.random() < .4) return calc(`Tijdens het huwelijk heeft Daan ${euro(P)} ouderdomspensioen per jaar opgebouwd. Ze scheiden.<br>Op hoeveel pensioen per jaar heeft zijn ex-partner recht?`,
    P / 2, 0, "€", "De ex-partner krijgt de helft van het pensioen dat tijdens het huwelijk is opgebouwd.", `50% × ${euro(P)} = ${euro(P / 2)}.`);
  return calc(`Daan heeft in totaal ${euro(T0)} ouderdomspensioen per jaar opgebouwd. Daarvan bouwde hij ${euro(V)} op vóór het huwelijk. Ze scheiden.<br>Op hoeveel pensioen per jaar heeft zijn ex-partner recht?`,
    P / 2, 0, "€", "Alleen het pensioen dat tijdens het huwelijk is opgebouwd, wordt gedeeld.",
    `Tijdens het huwelijk: ${euro(T0)} − ${euro(V)} = ${euro(P)}. De helft: ${euro(P / 2)}.`);
});
T("H7", "kinder", "Kinderalimentatie naar draagkracht", () => {
  const k = rnd(30, 90) * 10, a = rnd(30, 120) * 10, b = rnd(20, 100) * 10, ans = r2(k * a / (a + b));
  return calc(`De kosten van de kinderen zijn ${euro(k)} per maand. De ouders betalen naar verhouding van hun draagkracht: vader ${euro(a)} en moeder ${euro(b)}.<br>Bereken het deel van de vader.`,
    ans, 2, "€", "Deel vader = kosten × draagkracht vader ÷ (draagkracht vader + draagkracht moeder).",
    `${euro(k)} × ${euro(a)} ÷ (${euro(a)} + ${euro(b)}) = ${euro(ans, 2)}.`);
});
T("H7", "duur", "Duur van partneralimentatie", () => {
  const Y = pick([2, 4, 6, 8, 12, 15]), ans = Math.min(Y / 2, 5);
  return calc(`Mila en Ruben waren ${Y} jaar getrouwd en hebben geen kinderen. Mila is nog lang niet met pensioen.<br>Hoeveel jaar moet Ruben maximaal partneralimentatie betalen? Gebruik de hoofdregel.`,
    ans, 1, "jaar", "Hoofdregel: de helft van de duur van het huwelijk, met een maximum.",
    `Hoofdregel: de helft van de huwelijksduur, maar maximaal 5 jaar. De helft van ${Y} is ${nl(Y / 2)}${Y / 2 > 5 ? ", dus het maximum van 5 jaar geldt" : ""}. Antwoord: ${nl(ans)} jaar.`);
});
M("H7", "huwelijk", "Huwelijk en vermogen", [
  ["Welk stelsel geldt automatisch als je na 1 januari 2018 trouwt zonder huwelijkse voorwaarden?", "Beperkte gemeenschap van goederen", ["Algehele gemeenschap van goederen", "Koude uitsluiting", "Geregistreerd partnerschap"],
    "Sinds 2018 is de gemeenschap kleiner dan vroeger.", "Sinds 2018 geldt de beperkte gemeenschap van goederen: alleen wat je tijdens het huwelijk samen opbouwt is gezamenlijk. Wat je vóór het huwelijk had, en erfenissen en schenkingen, blijven privé."],
  ["Femke erft tijdens haar huwelijk (beperkte gemeenschap) € 50.000 van haar oma. Van wie is dat geld?", "Van Femke alleen (privévermogen)", ["Van Femke en haar partner samen", "Van haar partner", "Van de staat"],
    "Hoe worden erfenissen behandeld bij de beperkte gemeenschap?", "Erfenissen en schenkingen blijven bij de beperkte gemeenschap van goederen privévermogen."],
  ["Hoe leg je huwelijkse voorwaarden vast?", "In een akte bij de notaris", ["In een brief aan de gemeente", "Mondeling bij de bruiloft", "Bij de bank"],
    "Welke jurist maakt officiële aktes op?", "Huwelijkse voorwaarden worden bij de notaris vastgelegd en ingeschreven in het huwelijksgoederenregister."],
  ["Waarom worden huwelijkse voorwaarden ingeschreven in het huwelijksgoederenregister?", "Zodat anderen, zoals schuldeisers, ze kunnen inzien", ["Zodat je minder belasting betaalt", "Zodat de bruiloft goedkoper is", "Zodat de kinderen erven"],
    "Voor wie is het belangrijk om te weten welk vermogen van wie is?", "Door de inschrijving kunnen schuldeisers en anderen nagaan welke bezittingen van wie zijn."],
  ["Voor welke handeling heb je toestemming van je echtgenoot nodig?", "Het verkopen van de echtelijke woning", ["Het kopen van boodschappen", "Het openen van een eigen spaarrekening", "Het betalen van je telefoonrekening"],
    "Het gaat om iets met grote gevolgen voor jullie samen.", "Voor handelingen met grote gevolgen voor het gezin, zoals het verkopen of verhuren van de echtelijke woning of koop op afbetaling, is toestemming van de partner nodig."],
  ["Hoe kunnen samenwonende partners (niet getrouwd) afspraken over geld vastleggen?", "Met een samenlevingscontract", ["Met huwelijkse voorwaarden", "Met een echtscheidingsconvenant", "Met een hypotheekakte"],
    "Er is geen huwelijk, dus ook geen huwelijkse voorwaarden.", "In een samenlevingscontract (vaak bij de notaris) leggen samenwoners afspraken vast over kosten, bezittingen en wat er gebeurt als ze uit elkaar gaan."]
]);
M("H7", "scheiden", "Scheiden en alimentatie", [
  ["Wie kan een verzoek tot echtscheiding indienen bij de rechter?", "Alleen een advocaat", ["De gemeente", "Elk van de partners zelf", "De notaris"],
    "Wie mag procederen bij de rechtbank?", "Een echtscheidingsverzoek moet altijd via een advocaat bij de rechtbank worden ingediend."],
  ["Wat is de wettelijke grond voor echtscheiding?", "Duurzame ontwrichting van het huwelijk", ["Een ruzie", "Verhuizing naar het buitenland", "Een nieuwe baan"],
    "Het huwelijk is blijvend kapot.", "De enige grond voor echtscheiding is duurzame ontwrichting: samenleven is ondraaglijk geworden en herstel is niet te verwachten."],
  ["Wat wordt bij alimentatie verstaan onder <b>draagkracht</b>?", "Wat iemand kan betalen: inkomen min eigen lasten", ["Hoeveel iemand nodig heeft om te leven", "Het inkomen van de kinderen", "De waarde van het huis"],
    "Hoeveel kan iemand ‘dragen’?", "Draagkracht = de financiële middelen van iemand (inkomen, vermogen) min zijn eigen lasten. Behoefte is wat de ander nodig heeft."],
  ["Wat wordt bij partneralimentatie verstaan onder <b>behoefte</b>?", "Wat de ex-partner nodig heeft om ongeveer zo te leven als tijdens het huwelijk", ["Wat de betaler kan missen", "Het inkomen van de kinderen", "Het pensioen van beide partners"],
    "Het gaat om de welstand waaraan iemand gewend was.", "De behoefte gaat uit van de welstand tijdens het huwelijk. Een vuistregel is 60% van het netto-gezinsinkomen, min het eigen inkomen."],
  ["Hoe heet de schriftelijke afspraak die partners maken over de gevolgen van hun scheiding?", "Echtscheidingsconvenant", ["Samenlevingscontract", "Huwelijkse voorwaarden", "Hypotheekakte"],
    "Het woord ‘convenant’ betekent afspraak.", "In een echtscheidingsconvenant leggen ze afspraken vast over bijvoorbeeld het huis, alimentatie en pensioen."],
  ["Een echtpaar met een kind van 4 jaar scheidt. Tot wanneer duurt de partneralimentatie dan maximaal?", "Tot het jongste kind 12 jaar is", ["Altijd maximaal 5 jaar", "Tot het kind 18 jaar is", "Voor altijd"],
    "Er is een uitzondering op de hoofdregel voor jonge kinderen.", "Met kinderen onder de 12 jaar duurt de partneralimentatie tot het jongste kind 12 is."]
]);


/* ---------- Spiekbriefjes: kaartjes per hoofdstuk, gekoppeld aan de onderwerpen van de vragen ---------- */
C("H20", ["afschr", "boekwaarde"], "Afschrijving per jaar", "(aanschafprijs − restwaarde) ÷ levensduur");
C("H20", "afschr-deel", "Afschrijving in een deel van het jaar", "aantal maanden ÷ 12 × afschrijving per jaar");
C("H20", "boekwaarde", "Boekwaarde", "aanschafprijs − alle afschrijvingen tot nu toe");
C("H20", "afschr-gebruik", "Afschrijvingskosten per gebruiksuur", "(aanschafprijs − restwaarde) ÷ totaal aantal uren");
C("H20", "interest-gem", "Gemiddeld geïnvesteerd vermogen", "(aanschafprijs + restwaarde) ÷ 2");
C("H20", "interest-mnd", "Interest over een deel van het jaar", "bedrag × percentage × aantal maanden ÷ 12");
C("H20", "arbeidsuur", "Arbeidsuurtarief", "personeelskosten ÷ productieve uren");
C("H20", "factuur", "Factuurtarief per uur", "(arbeidsuurtarief + opslag overige kosten) × (1 + winstopslag)", "(arbeidsuurtarief + …) × (1 + …)");
C("H20", "index", "Index", "bedrag nieuw jaar ÷ bedrag basisjaar × 100", "… ÷ bedrag basisjaar × 100");
C("H20", "begrip", "Personeelskosten", "brutolonen + sociale lasten werkgever + pensioenpremie werkgever");
C("H20", "begrip", "Afschrijven op grond?", "nee: grond slijt niet", "nee: grond …");
C("H20", "begrip", "Diensten van derden", "werk dat andere bedrijven voor je doen (schoonmaak, accountant)", "werk dat … voor je doen");

C("H21", "db", "Dekkingsbijdrage per stuk", "verkoopprijs − variabele kosten per stuk");
C("H21", "be-afzet", "Break-evenafzet", "constante kosten ÷ dekkingsbijdrage per stuk");
C("H21", "be-omzet", "Break-evenomzet", "break-evenafzet × verkoopprijs");
C("H21", "winst", "Afzet bij gewenste winst", "(constante kosten + gewenste winst) ÷ dekkingsbijdrage per stuk");
C("H21", "resultaat", "Resultaat", "afzet × dekkingsbijdrage per stuk − constante kosten");
C("H21", "var-const", "Variabele kosten", "veranderen mee met de afzet (inkoop, verpakking, provisie)", "veranderen … de afzet");
C("H21", "var-const", "Constante kosten", "blijven gelijk, hoeveel je ook verkoopt (huur, vast salaris, afschrijving)", "blijven …, hoeveel je ook verkoopt");
C("H21", "begrip", "Break-evenpunt", "TO = TK: geen winst en geen verlies", "TO = …: geen winst en geen verlies");
C("H21", "begrip", "In de grafiek begint TK bij…", "de constante kosten (TO begint bij € 0)", "de … (TO begint bij € 0)");

C("H22", "uurtarief", "Uurtarief machine", "(aanschafprijs − restwaarde) ÷ (jaren × uren per jaar) + overige kosten per uur");
C("H22", "offerte", "Offertebedrag", "uren × kosten per uur × (1 + winstopslag)", "uren × … × (1 + …)");
C("H22", "verschil", "Verschil door andere verkoopprijs", "verschil in verkoopprijs × werkelijke afzet");
C("H22", "verschil", "Verschil door andere inkoopprijs", "verschil in inkoopprijs × werkelijke afzet");
C("H22", "verschil", "Verschil in omzet door andere afzet", "verschil in afzet × begrote verkoopprijs");
C("H22", "verschil", "Verschil in inkoop door andere afzet", "verschil in afzet × begrote inkoopprijs");
C("H22", "verschil", "Voordelig of nadelig?", "voordelig: resultaat hoger dan verwacht · nadelig: lager", "voordelig: resultaat … dan verwacht · nadelig: …");
C("H22", "vpb", "Vennootschapsbelasting (in deze vragen)", "19% over de eerste € 200.000 + 25,8% over de rest", "…% over de eerste € 200.000 + …% over de rest");
C("H22", "winstverdeling", "Cashdividend", "dividendpercentage × nominaal geplaatst aandelenkapitaal");
C("H22", "winstverdeling", "Toevoeging winstreserve", "winst na belasting − dividend");
C("H22", "winstverdeling", "Netto dividend", "brutodividend × 85% (15% dividendbelasting)", "brutodividend × …");
C("H22", "fiscaal", "Belasting over de winst", "bv/nv: vennootschapsbelasting · eenmanszaak: inkomstenbelasting", "bv/nv: … · eenmanszaak: …");
C("H22", "fiscaal", "Willekeurige afschrijving", "uitstel van belasting, niet minder belasting", "… van belasting, niet minder belasting");
C("H22", "fiscaal", "Zelfstandigenaftrek", "alleen voor ondernemers in de inkomstenbelasting, niet voor een bv", "alleen voor ondernemers in de …");

C("H3", "premie", "Premie met promille", "(verzekerde som × promille ÷ 1000 + kosten) × 1,21", "(verzekerde som × promille ÷ … + kosten) × …");
C("H3", "bonusmalus", "Premie met schadevrije korting", "basispremie × (100% − korting) × 1,21", "basispremie × (…) × 1,21");
C("H3", "eigenrisico", "Uitkering verzekering", "schade − eigen risico");
C("H3", "krediet", "Doorlopend krediet per maand", "rente = % × openstaand saldo · aflossing = maandbedrag − rente", "rente = % × … · aflossing = … − rente");
C("H3", "verzekeren", "Schadeverzekering", "vergoedt schade (inboedel, opstal, auto, aansprakelijkheid)", "vergoedt … (inboedel, opstal, auto)");
C("H3", "verzekeren", "Levensverzekering", "keert uit bij overlijden of als je een bepaalde leeftijd haalt", "keert uit bij … of als je een bepaalde leeftijd haalt");
C("H3", "verzekeren", "Aansprakelijkheidsverzekering", "betaalt schade die jij bij anderen veroorzaakt", "betaalt schade die jij bij … veroorzaakt");
C("H3", "lenen", "Doorlopend krediet", "afgeloste bedragen kun je opnieuw opnemen", "afgeloste bedragen kun je …");
C("H3", "lenen", "Huurkoop of koop op afbetaling", "huurkoop: eigenaar na de laatste termijn · afbetaling: meteen eigenaar", "huurkoop: eigenaar … · afbetaling: …");
C("H3", "lenen", "Waarom is een hypotheek goedkoper?", "het huis is onderpand, dus minder risico voor de bank", "het huis is …, dus minder risico voor de bank");
C("H3", "opleiding", "Opleiding als investering", "nu kosten, later meer inkomen (menselijk kapitaal)", "nu …, later … (menselijk kapitaal)");

C("H4", "divrend", "Dividendrendement", "dividend ÷ koers × 100%", "… ÷ koers × 100%");
C("H4", "koersrend", "Koersrendement", "(nieuwe koers − oude koers) ÷ oude koers × 100%", "(… − oude koers) ÷ … × 100%");
C("H4", "totaalrend", "Totaal rendement", "(dividend + koerswinst) ÷ aankoopkoers × 100%", "(dividend + …) ÷ … × 100%");
C("H4", "coupon", "Couponrendement", "couponrente × nominale waarde ÷ aankoopprijs × 100%", "couponrente × … ÷ aankoopprijs × 100%");
C("H4", "portefeuille", "Gewogen rendement", "deel 1 × rendement 1 + deel 2 × rendement 2", "deel 1 × … + deel 2 × …");
C("H4", "beleggen", "Marktrente daalt", "koers van bestaande obligaties stijgt", "koers van bestaande obligaties …");
C("H4", "beleggen", "Obligatiehouder", "schuldeiser: vaste rente over de nominale waarde, wordt afgelost", "…: vaste rente over de nominale waarde, wordt afgelost");
C("H4", "beleggen", "Aandeelhouder", "mede-eigenaar: dividend + koerswinst", "…: dividend + koerswinst");
C("H4", "sparen", "Niet-vrij opneembaar sparen", "hogere rente, maar je kunt er niet zomaar bij", "… rente, maar je kunt er niet zomaar bij");
C("H4", "sparen", "Depositogarantiestelsel", "spaargeld veilig tot € 100.000 per persoon per bank", "spaargeld veilig tot € … per persoon per bank");

C("H5", "enkelvoudig", "Enkelvoudige interest", "kapitaal × percentage × aantal jaren");
C("H5", "eindwaarde", "Eindwaarde", "Eₙ = K × (1 + i)ⁿ · i en n in dezelfde periode", "Eₙ = K × (… + i)^… · i en n in dezelfde …");
C("H5", "contant", "Contante waarde", "Cₙ = E × (1 + i)⁻ⁿ", "Cₙ = E × (1 + i)^…");
C("H5", "omrekenen", "Gelijkwaardig percentage (kleiner → groter)", "bijv. maand → jaar: (1 + i)^12 − 1 · halfjaar → jaar: (1 + i)^2 − 1", "bijv. maand → jaar: (1 + i)^… − 1 · halfjaar → jaar: (1 + i)^… − 1");
C("H5", "omrekenen", "Gelijkwaardig percentage (groter → kleiner)", "bijv. jaar → kwartaal: (1 + i)^(1/4) − 1 · jaar → maand: (1 + i)^(1/12) − 1", "bijv. jaar → kwartaal: (1 + i)^… − 1 · jaar → maand: (1 + i)^… − 1");
C("H5", "begrip", "Enkelvoudig: andere periode", "gewoon delen: 2,4% per jaar = 0,2% per maand", "gewoon …: 2,4% per jaar = …% per maand");
C("H5", "schuldrest", "Schuldrest bij lineair aflossen", "lening − aantal jaren × aflossing per jaar");
C("H5", "schuldrest", "Interest na aflossing", "percentage × schuldrest aan het begin van het jaar", "percentage × …");
C("H5", "schuldrest", "Termijn per maand (koop op afbetaling)", "schuldrest × (jaarpercentage ÷ 12) + aflossing", "schuldrest × (… ÷ 12) + …");
C("H5", "begrip", "Samengestelde interest", "ook interest over de interest", "ook interest over …");

C("H6", "lineair", "Lineaire hypotheek: aflossing", "lening ÷ looptijd (elk jaar gelijk)", "… ÷ … (elk jaar gelijk)");
C("H6", "lineair", "Interest in een jaar", "percentage × schuld aan het begin van dat jaar", "percentage × …");
C("H6", "lineair", "Bruto hypotheeklasten", "aflossing + interest");
C("H6", "annuiteit", "Annuïteit", "interest + aflossing, elk jaar even groot · aflossing = annuïteit − interest", "interest + aflossing, elk jaar … · aflossing = … − interest");
C("H6", "fiscaal", "Eigenwoningforfait", "0,35% × WOZ-waarde", "…% × WOZ-waarde");
C("H6", "fiscaal", "Belastingvoordeel", "belastingtarief × (hypotheekrente − eigenwoningforfait)");
C("H6", "kostenkoper", "Overdrachtsbelasting", "2% van de koopsom (bestaande woning)", "…% van de koopsom (bestaande woning)");
C("H6", "hypotheek", "Hypotheekgever en hypotheeknemer", "gever: de koper die leent · nemer: de bank", "gever: … · nemer: …");
C("H6", "hypotheek", "Lineair of annuïteit", "lineair: lasten dalen · annuïteit: bruto gelijk, netto stijgend", "lineair: lasten … · annuïteit: bruto …, netto …");
C("H6", "hypotheek", "Notaris", "eigendomsakte en hypotheekakte, inschrijving in het kadaster", "eigendomsakte en …, inschrijving in het …");
C("H6", "huren", "Onderhoud huurhuis", "groot onderhoud: verhuurder · klein onderhoud: huurder", "groot onderhoud: … · klein onderhoud: …");
C("H6", "huren", "Huren of kopen", "huren: flexibel · kopen: vermogen opbouwen, maar zelf onderhoud en OZB", "huren: … · kopen: …, maar zelf onderhoud en OZB");

C("H7", "behoefte", "Behoefte partneralimentatie", "60% × netto-gezinsinkomen − eigen inkomen", "…% × netto-gezinsinkomen − …");
C("H7", "pensioen", "Pensioenverdeling", "50% van het pensioen dat tijdens het huwelijk is opgebouwd", "…% van het pensioen dat … is opgebouwd");
C("H7", "kinder", "Kinderalimentatie per ouder", "kosten kinderen × eigen draagkracht ÷ totale draagkracht");
C("H7", ["duur", "scheiden"], "Duur partneralimentatie", "helft van de huwelijksduur, max. 5 jaar · kinderen onder 12: tot het jongste kind 12 is", "helft van de huwelijksduur, max. … jaar · kinderen onder 12: tot …");
C("H7", "huwelijk", "Standaard sinds 2018", "beperkte gemeenschap van goederen: erfenis en wat je vóór het huwelijk had blijft privé", "beperkte gemeenschap van goederen: … blijft privé");
C("H7", "huwelijk", "Huwelijkse voorwaarden", "akte bij de notaris + inschrijving in het huwelijksgoederenregister", "akte bij de … + inschrijving in het …");
C("H7", "scheiden", "Echtscheiding", "altijd via een advocaat · grond: duurzame ontwrichting", "altijd via een … · grond: …");
C("H7", "scheiden", "Draagkracht of behoefte", "draagkracht: wat iemand kan betalen · behoefte: wat de ander nodig heeft", "draagkracht: … · behoefte: …");

