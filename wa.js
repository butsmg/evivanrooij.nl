/* Wiskunde A — havo 5, toets maandag 18 januari 2027 (toetsweek 2): H10 §10.1–10.3 en H11 §11.3–11.4.
   Eigen vragen en eigen contexten, met de begrippen en vuistregels van het formuleblad uit het boek (Getal & Ruimte).
   Getallen zijn willekeurig, dus elke vraag is steeds anders. */
subject({
  id: "wa", key: "wa-game-v1", name: "Wiskunde A", emoji: "📐",
  test: new Date(2027, 0, 18), testWord: "toets", testDay: "maandag 18 januari", stof: "H10 (§10.1–10.3) en H11 (§11.3 en §11.4)",
  modeName: "Toetsmodus", modeFrom: new Date(2027, 0, 16), modeTo: new Date(2027, 0, 19), modeFromText: "16 januari",
  levels: ["Starter", "Rekenaar", "Formulekenner", "Statisticus", "Data-expert", "Wiskundeprof"],
  fill: { vak: "wiskunde", skill: "boxplots vergelijken", top: "wiskundeprof" },
  note: "Oefenstof voor je toets op 18 januari: H10 en H11 (§11.3 en §11.4). Je kunt dit, Evi! 💪",
  chapters: [
    { id: "10.1", name: "Statistische diagrammen" },
    { id: "10.2", name: "Causaliteit en groepen vergelijken" },
    { id: "10.3", name: "Statistiek toepassen" },
    { id: "11.3", name: "Redeneren met formules" },
    { id: "11.4", name: "Formulevaardigheden" }
  ]
});

/* ---------- Hulpjes voor wiskunde ---------- */
const r1 = x => Math.round(x * 10) / 10;
const r3 = x => Math.round(x * 1000) / 1000;
const dec = (x, d) => x.toLocaleString("nl-NL", { minimumFractionDigits: d, maximumFractionDigits: d });
const sign = x => x < 0 ? "−" + nl(-x) : nl(x);
const GROOT = "groot", MIDDEL = "middelmatig", GERING = "gering";
const VERSCHIL = [GROOT, MIDDEL, GERING];
const verschilMC = (q, right, hint, explain) => mc(q, `het verschil is ${right}`, VERSCHIL.filter(v => v !== right).map(v => `het verschil is ${v}`), hint, explain, VERSCHIL.map(v => `het verschil is ${v}`));
const phiOordeel = f => Math.abs(f) > 0.4 ? GROOT : Math.abs(f) > 0.2 ? MIDDEL : GERING;
const eOordeel = e => e > 0.8 ? GROOT : e > 0.4 ? MIDDEL : GERING;
const vcpOordeel = v => v > 40 ? GROOT : v > 20 ? MIDDEL : GERING;
const tabel = (head, rows) => `<table class="qt"><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr>${rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<th>${c}</th>`).join("")}</tr>`).join("")}</table>`;

// Histogram als eigen tekening (SVG), voor vragen over de vorm van een verdeling.
function histSvg(h) {
  const w = 22, max = Math.max(...h), H = 90;
  const bars = h.map((v, i) => `<rect x="${8 + i * w}" y="${8 + H - v / max * H}" width="${w - 2}" height="${v / max * H}" rx="2" fill="var(--brand-2)"/>`).join("");
  return `<svg class="qsvg" viewBox="0 0 ${16 + h.length * w} ${H + 20}" role="img" aria-label="histogram">${bars}<line x1="6" y1="${H + 8}" x2="${10 + h.length * w}" y2="${H + 8}" stroke="var(--muted)"/></svg>`;
}
// Twee boxplots onder elkaar op één as.
function boxSvg(A, B, la, lb, unit) {
  const lo = Math.min(A[0], B[0]), hi = Math.max(A[4], B[4]), pad = (hi - lo) * 0.08;
  const x = v => 60 + (v - lo + pad) / (hi - lo + 2 * pad) * 250;
  const one = (b, y, col) => `<line x1="${x(b[0])}" x2="${x(b[1])}" y1="${y}" y2="${y}" stroke="var(--ink)"/><line x1="${x(b[3])}" x2="${x(b[4])}" y1="${y}" y2="${y}" stroke="var(--ink)"/>
    <line x1="${x(b[0])}" x2="${x(b[0])}" y1="${y - 7}" y2="${y + 7}" stroke="var(--ink)"/><line x1="${x(b[4])}" x2="${x(b[4])}" y1="${y - 7}" y2="${y + 7}" stroke="var(--ink)"/>
    <rect x="${x(b[1])}" y="${y - 13}" width="${x(b[3]) - x(b[1])}" height="26" fill="${col}" stroke="var(--ink)" rx="2"/><line x1="${x(b[2])}" x2="${x(b[2])}" y1="${y - 13}" y2="${y + 13}" stroke="var(--ink)" stroke-width="2.5"/>`;
  const step = Math.pow(10, Math.floor(Math.log10((hi - lo) / 4))) * (((hi - lo) / 4) / Math.pow(10, Math.floor(Math.log10((hi - lo) / 4))) > 2.5 ? 5 : ((hi - lo) / 4) / Math.pow(10, Math.floor(Math.log10((hi - lo) / 4))) > 1.2 ? 2 : 1);
  let ticks = ""; for (let v = Math.ceil((lo - pad) / step) * step; v <= hi + pad; v += step) ticks += `<line x1="${x(v)}" x2="${x(v)}" y1="96" y2="101" stroke="var(--muted)"/><text x="${x(v)}" y="114" font-size="10" text-anchor="middle" fill="var(--muted)">${nl(v)}</text>`;
  return `<svg class="qsvg" viewBox="0 0 330 ${unit ? 128 : 120}" role="img" aria-label="twee boxplots">
    <text x="52" y="34" font-size="11" text-anchor="end" fill="var(--ink)">${la}</text><text x="52" y="74" font-size="11" text-anchor="end" fill="var(--ink)">${lb}</text>
    ${one(A, 30, "color-mix(in srgb, var(--brand-2) 35%, transparent)")}${one(B, 70, "color-mix(in srgb, var(--gold) 45%, transparent)")}
    <line x1="56" x2="318" y1="96" y2="96" stroke="var(--muted)"/>${ticks}${unit ? `<text x="318" y="126" font-size="10" text-anchor="end" fill="var(--muted)">${unit}</text>` : ""}</svg>`;
}

/* ===== 10.1 Statistische diagrammen ===== */
M("10.1", "diagram", "Geschikt diagram kiezen", [
  ["Je wilt laten zien hoe het aantal bezoekers van een zwembad zich per maand ontwikkelt over twee jaar. Welk diagram is het meest geschikt?", "lijndiagram", ["spreidingsdiagram", "cirkeldiagram", "dotplot"],
    "Gaat het om een verloop in de tijd?", "Bij een verloop in de tijd gebruik je een lijndiagram: je ziet meteen waar het stijgt en daalt."],
  ["Je wilt onderzoeken of er samenhang is tussen het aantal uren dat leerlingen gamen en hun cijfer voor wiskunde. Welk diagram is het meest geschikt?", "spreidingsdiagram", ["lijndiagram", "cirkeldiagram", "staafdiagram"],
    "Je hebt per leerling twee getallen.", "Bij samenhang tussen twee variabelen gebruik je een spreidingsdiagram: elke leerling is één punt."],
  ["Je hebt van 30 leerlingen het rapportcijfer (afgerond op gehelen) en wilt laten zien hoe die cijfers verdeeld zijn. Welk diagram is het meest geschikt?", "dotplot", ["lijndiagram", "spreidingsdiagram", "cirkeldiagram"],
    "Het gaat om de verdeling van één variabele met weinig verschillende waarden.", "Voor een verdeling van één variabele met weinig verschillende waarden is een dotplot handig: elke stip is één leerling."],
  ["Je wilt laten zien welk deel van alle leerlingen met de fiets, de bus of de auto naar school komt. Welk diagram is het meest geschikt?", "cirkeldiagram", ["lijndiagram", "spreidingsdiagram", "boxplot"],
    "Het gaat om delen van een geheel.", "Bij delen van een geheel (samen 100%) past een cirkeldiagram."],
  ["Je wilt de reistijden van leerlingen van twee scholen met elkaar vergelijken. Van beide scholen heb je meer dan 200 reistijden. Welk diagram is het meest geschikt?", "twee boxplots", ["lijndiagram", "cirkeldiagram", "spreidingsdiagram"],
    "Je vergelijkt twee groepen op één kwantitatieve variabele.", "Twee boxplots onder elkaar laten snel zien hoe de verdelingen van twee groepen verschillen. Met het formuleblad kun je dan ook zeggen of het verschil groot, middelmatig of gering is."]
]);
const MEETNIVEAU = ["nominaal", "ordinaal", "discreet", "continu"];
const VAR_HINT = "Zijn de waarden getallen die een hoeveelheid voorstellen? Zo nee: is er een logische ordening (ordinaal) of niet (nominaal)? Zo ja: zijn alle tussenliggende waarden mogelijk (continu) of niet (discreet)?";
const VAR_WHY = {
  nominaal: "Nominaal, want de waarden zijn geen hoeveelheden en hebben geen logische volgorde.",
  ordinaal: "Ordinaal, want de waarden zijn geen hoeveelheden, maar er is wel een logische volgorde.",
  discreet: "Discreet, want de waarden zijn hoeveelheden en niet alle tussenliggende waarden zijn mogelijk.",
  continu: "Continu, want de waarden zijn hoeveelheden en alle tussenliggende waarden zijn mogelijk."
};
T("10.1", "variabele", "Nominaal, ordinaal, discreet of continu", () => {
  const [v, right] = pick([
    ["lievelingsmuziekstijl", "nominaal"], ["postcode", "nominaal"], ["kleur van je fiets", "nominaal"], ["wel of geen bijbaan", "nominaal"], ["merk telefoon", "nominaal"],
    ["opleidingsniveau (vmbo, havo, vwo)", "ordinaal"], ["mening (helemaal oneens … helemaal eens)", "ordinaal"], ["maand van het jaar", "ordinaal"], ["kledingmaat (S, M, L, XL)", "ordinaal"], ["lengte: 'tot 1,70 m' of 'minstens 1,70 m'", "nominaal"],
    ["aantal broers en zussen", "discreet"], ["aantal gele kaarten in een wedstrijd", "discreet"], ["aantal volgers op sociale media", "discreet"],
    ["lengte in cm", "continu"], ["reistijd naar school", "continu"], ["gewicht van een pak koffie", "continu"]
  ]);
  const why = v.startsWith("lengte: ") ? "Nominaal: de waarden zijn geen getallen maar twee categorieën. (Je kunt hier ook ordinaal verdedigen, omdat er een volgorde is; het boek noemt zo'n indeling kwalitatief.)" : VAR_WHY[right];
  if (v.startsWith("lengte: ")) return mc(`Is de variabele <b>${v}</b> kwalitatief of kwantitatief?`, "kwalitatief", ["kwantitatief"], VAR_HINT,
    "Kwalitatief, want de waarden zijn geen getallen die een hoeveelheid voorstellen. Door lengte in te delen in categorieën is informatie verloren gegaan.", ["kwalitatief", "kwantitatief"]);
  return mc(`Is de variabele <b>${v}</b> nominaal, ordinaal, discreet of continu?`, right, MEETNIVEAU.filter(m => m !== right), VAR_HINT,
    `${why} (${right === "nominaal" || right === "ordinaal" ? "kwalitatief" : "kwantitatief"})`, MEETNIVEAU);
});
T("10.1", "centrum", "Mediaan, gemiddelde en modus", () => {
  const n = pick([7, 9, 11, 8, 10]), data = Array.from({ length: n }, () => rnd(2, 10)).sort((a, b) => a - b);
  const shown = shuffle(data).join(", ");
  const v = rnd(0, 2);
  if (v === 0) {
    const med = n % 2 ? data[(n - 1) / 2] : (data[n / 2 - 1] + data[n / 2]) / 2;
    return calc(`Van ${n} leerlingen is het aantal uren sport per week genoteerd:<br><b>${shown}</b><br>Bereken de mediaan.`, med, 1, "",
      "Zet de getallen eerst op volgorde. De mediaan is het middelste getal (of het gemiddelde van de middelste twee).",
      `Op volgorde: ${data.join(", ")}. ${n % 2 ? `Het middelste (${(n + 1) / 2}e) getal is ${nl(med)}.` : `De middelste twee zijn ${data[n / 2 - 1]} en ${data[n / 2]}, dus de mediaan is ${nl(med)}.`}`);
  }
  if (v === 1) {
    const sum = data.reduce((a, b) => a + b, 0), avg = r1(sum / n);
    return calc(`Van ${n} leerlingen is het aantal uren sport per week genoteerd:<br><b>${shown}</b><br>Bereken het gemiddelde. Rond af op één decimaal.`, avg, 1, "",
      "Tel alles op en deel door het aantal waarnemingen.", `Som = ${sum}. Gemiddelde = ${sum} ÷ ${n} = ${dec(sum / n, 3)} ≈ ${dec(avg, 1)}.`);
  }
  const range = data[n - 1] - data[0];
  return calc(`Van ${n} leerlingen is het aantal uren sport per week genoteerd:<br><b>${shown}</b><br>Bereken de spreidingsbreedte.`, range, 0, "",
    "Spreidingsbreedte = grootste waarneming − kleinste waarneming.", `Grootste ${data[n - 1]}, kleinste ${data[0]}: ${data[n - 1]} − ${data[0]} = ${range}.`);
});
T("10.1", "vorm", "Vorm van een verdeling", () => {
  const shapes = {
    "klokvormig": () => [1, 3, 6, 10, 13, 10, 6, 3, 1],
    "links-scheef": () => [1, 1, 2, 3, 4, 6, 9, 13, 10],
    "rechts-scheef": () => [10, 13, 9, 6, 4, 3, 2, 1, 1],
    "tweetoppig": () => [2, 7, 11, 7, 3, 6, 11, 8, 2]
  };
  const right = pick(Object.keys(shapes)), h = shapes[right]().map(v => Math.max(1, v + rnd(-1, 1)));
  return mc(`Hieronder zie je een histogram.${histSvg(h)}Welke vorm heeft deze verdeling?`, right, Object.keys(shapes).filter(k => k !== right),
    "Kijk waar de top ligt en aan welke kant de staart langer is.",
    { "klokvormig": "De top ligt in het midden en beide kanten lopen ongeveer even snel af: klokvormig (symmetrisch).",
      "links-scheef": "De top ligt rechts en de lange staart loopt naar links: links-scheef.",
      "rechts-scheef": "De top ligt links en de lange staart loopt naar rechts: rechts-scheef.",
      "tweetoppig": "Er zijn twee toppen: tweetoppig. Vaak zitten er dan twee groepen in de data." }[right], Object.keys(shapes));
});

/* ===== 10.2 Causaliteit en groepen vergelijken ===== */
T("10.2", "phi", "Phi berekenen bij een kruistabel", () => {
  const ctx = pick([["jongens", "meisjes", "sport in een club", "sport niet in een club"], ["eerstejaars", "ouderejaars", "heeft een bijbaan", "heeft geen bijbaan"], ["stad", "platteland", "heeft een huisdier", "heeft geen huisdier"]]);
  let a, b, c, d, phi;
  do { a = rnd(10, 90); b = rnd(10, 90); c = rnd(10, 90); d = rnd(10, 90); phi = (a * d - b * c) / Math.sqrt((a + b) * (a + c) * (b + d) * (c + d)); } while (Math.abs(phi) < 0.05);
  const ans = r2(phi), t = tabel(["", ctx[2], ctx[3]], [[ctx[0], a, b], [ctx[1], c, d]]);
  if (Math.random() < .6) return calc(`In een onderzoek zijn deze aantallen gevonden:${t}Bereken phi. Rond af op twee decimalen.`, ans, 2, "",
    "phi = (ad − bc) ÷ √((a + b)(a + c)(b + d)(c + d)), met a, b, c en d de absolute aantallen.",
    `ad − bc = ${a} · ${d} − ${b} · ${c} = ${sign(a * d - b * c)}.<br>√(${a + b}·${a + c}·${b + d}·${c + d}) ≈ ${dec(Math.sqrt((a + b) * (a + c) * (b + d) * (c + d)), 1)}.<br>phi ≈ ${dec(ans, 2)}.`);
  return verschilMC(`In een onderzoek zijn deze aantallen gevonden:${t}Bereken phi en gebruik het formuleblad. Hoe groot is het verschil tussen ${ctx[0]} en ${ctx[1]}?`, phiOordeel(phi),
    "Bereken eerst phi. Groot: phi < −0,4 of phi > 0,4. Gering: −0,2 ≤ phi ≤ 0,2.",
    `phi ≈ ${dec(ans, 2)}. ${phiOordeel(phi) === GROOT ? "Dat is meer dan 0,4 van 0 af" : phiOordeel(phi) === MIDDEL ? "Dat ligt tussen 0,2 en 0,4 van 0 af" : "Dat ligt tussen −0,2 en 0,2"}, dus het verschil is ${phiOordeel(phi)}.`);
});
T("10.2", "phi-oordeel", "Vuistregel bij phi", () => {
  const f = pick([-0.55, -0.41, -0.4, -0.3, -0.21, -0.2, -0.12, 0.08, 0.15, 0.2, 0.25, 0.33, 0.4, 0.45, 0.62]);
  return verschilMC(`Bij een 2×2-kruistabel is phi = ${dec(f, 2)}. Wat zeg je dan volgens het formuleblad?`, phiOordeel(f),
    "Groot: phi < −0,4 of phi > 0,4. Middelmatig: −0,4 ≤ phi < −0,2 of 0,2 < phi ≤ 0,4. Gering: −0,2 ≤ phi ≤ 0,2.",
    `phi = ${dec(f, 2)}. ${Math.abs(f) === 0.4 || Math.abs(f) === 0.2 ? "Let op de grens: precies 0,4 of −0,4 is nog middelmatig, precies 0,2 of −0,2 is nog gering. " : ""}Dus het verschil is ${phiOordeel(f)}.`);
});
T("10.2", "effect", "Effectgrootte E", () => {
  const ctx = pick([["groep A", "groep B", "minuten"], ["jongens", "meisjes", "cm"], ["school 1", "school 2", "punten"]]);
  const x2 = rnd(400, 900) / 10, S1 = rnd(40, 160) / 10, S2 = rnd(40, 160) / 10, x1 = r1(x2 + (S1 + S2) / 2 * pick([0.15, 0.3, 0.5, 0.65, 0.9, 1.2]) + rnd(-3, 3) / 10);
  const E = (x1 - x2) / ((S1 + S2) / 2), ans = r2(E);
  const t = tabel(["", ctx[0], ctx[1]], [["X̄", nl(x1) + " " + ctx[2], nl(x2) + " " + ctx[2]], ["S", nl(S1) + " " + ctx[2], nl(S2) + " " + ctx[2]]]);
  if (Math.random() < .55) return calc(`Van twee groepen zijn het gemiddelde en de standaardafwijking bekend:${t}Bereken de effectgrootte E. Rond af op twee decimalen.`, ans, 2, "",
    "E = (X̄₁ − X̄₂) ÷ (½(S₁ + S₂)), met X̄₁ het grootste gemiddelde.",
    `E = (${nl(x1)} − ${nl(x2)}) ÷ (½ · (${nl(S1)} + ${nl(S2)})) = ${nl(r2(x1 - x2))} ÷ ${nl(r2((S1 + S2) / 2))} ≈ ${dec(ans, 2)}.`);
  return verschilMC(`Van twee groepen zijn het gemiddelde en de standaardafwijking bekend:${t}Bereken de effectgrootte en gebruik het formuleblad. Hoe groot is het verschil?`, eOordeel(E),
    "E > 0,8 groot · 0,4 < E ≤ 0,8 middelmatig · E ≤ 0,4 gering.",
    `E = ${nl(r2(x1 - x2))} ÷ ${nl(r2((S1 + S2) / 2))} ≈ ${dec(ans, 2)}, dus het verschil is ${eOordeel(E)}.`);
});
T("10.2", "vcp", "Maximaal verschil in cumulatief percentage", () => {
  const k = 5, cum = () => { const cuts = Array.from({ length: k - 1 }, () => rnd(3, 97)).sort((a, b) => a - b); return [...cuts, 100]; };
  let A, B, diffs, mx;
  do { A = cum(); B = cum(); diffs = A.map((a, i) => Math.abs(a - B[i])); mx = Math.max(...diffs); } while (new Set(A).size < k || new Set(B).size < k || diffs.filter(d => d === mx).length > 1);
  const cls = ["0–<10", "10–<20", "20–<30", "30–<40", "40–<50"];
  const t = tabel(["minuten", "cum. % groep 1", "cum. % groep 2"], cls.map((c, i) => [c, A[i] + "%", B[i] + "%"]));
  const intro = `Twee groepen (beide meer dan 100 personen) hebben bijgehouden hoeveel minuten ze per dag reizen. Hieronder staan de cumulatieve percentages.${t}`;
  if (Math.random() < .5) return calc(intro + "Bereken max V<sub>cp</sub>.", mx, 0, "",
    "Bereken per klasse het verschil tussen de cumulatieve percentages. Het grootste verschil is max V<sub>cp</sub>.",
    `Verschillen: ${diffs.join(", ")}. Het grootste verschil is ${mx}.`);
  return verschilMC(intro + "Gebruik max V<sub>cp</sub> en het formuleblad. Hoe groot is het verschil tussen de groepen?", vcpOordeel(mx),
    "max V<sub>cp</sub> > 40 groot · 20 < max V<sub>cp</sub> ≤ 40 middelmatig · max V<sub>cp</sub> ≤ 20 gering.",
    `Verschillen per klasse: ${diffs.join(", ")}. max V<sub>cp</sub> = ${mx}, dus het verschil is ${vcpOordeel(mx)}.`);
});
T("10.2", "boxplot", "Twee boxplots vergelijken", () => {
  const want = pick([GROOT, MIDDEL, GERING]);
  let A, B, got;
  const mk = (m, w) => { const q1 = m - rnd(3, w), q3 = m + rnd(3, w); return [q1 - rnd(4, 14), q1, m, q3, q3 + rnd(4, 14)]; };
  do {
    A = mk(rnd(40, 60), 9); B = mk(A[2] + (want === GROOT ? rnd(19, 30) : want === MIDDEL ? rnd(9, 16) : rnd(1, 5)) * pick([1, -1]), 9);
    const overlap = !(A[3] < B[1] || B[3] < A[1]);
    const medOut = A[2] < B[1] || A[2] > B[3] || B[2] < A[1] || B[2] > A[3];
    got = !overlap ? GROOT : medOut ? MIDDEL : GERING;
  } while (got !== want || [A[1], A[2], A[3]].some(v => [B[1], B[2], B[3]].includes(v)));
  const ctx = pick([["klas A", "klas B", "toetsscore"], ["2025", "2026", "aantal minuten"], ["jongens", "meisjes", "aantal berichten per dag"]]);
  return verschilMC(`Hieronder zie je boxplots van ${ctx[2]} voor ${ctx[0]} en ${ctx[1]}.${boxSvg(A, B, ctx[0], ctx[1], ctx[2])}Wat zeg je volgens het formuleblad over het verschil?`, want,
    "Overlappen de boxen (van Q1 tot en met Q3)? Ligt een mediaan buiten de box van de andere boxplot?",
    want === GROOT ? "De boxen overlappen elkaar niet, dus het verschil is groot."
      : want === MIDDEL ? "De boxen overlappen wel, maar een mediaan ligt buiten de box van de andere boxplot: het verschil is middelmatig."
        : "De boxen overlappen en geen van de medianen ligt buiten de box van de ander: het verschil is gering.");
});
const CAUSAAL_HINT = "Twee voorwaarden voor een causaal verband: 1) de oorzaak gaat vooraf aan het gevolg, 2) er is geen andere variabele die de samenhang verklaart.";
M("10.2", "causaal", "Samenhang of causaal verband", [
  ["Uit onderzoek blijkt: leerlingen die vaker ontbijten, halen gemiddeld hogere cijfers. Mag je concluderen dat ontbijten de oorzaak is van hogere cijfers?", "Nee, want een andere variabele (bijvoorbeeld hoe regelmatig iemand leeft) kan de samenhang verklaren", ["Ja, want er is een duidelijke samenhang", "Ja, als de steekproef groot genoeg is"],
    CAUSAAL_HINT, "Er is een samenhang, maar voorwaarde 2 is niet uitgesloten: een andere variabele, zoals een regelmatig leven, kan zowel ontbijten als goede cijfers verklaren. Eén verklarende variabele is genoeg om te zeggen dat er geen causaal verband is aangetoond."],
  ["In de zomer worden meer ijsjes verkocht én zijn er meer verdrinkingen. Welke variabele verklaart deze samenhang?", "de temperatuur (warm weer)", ["het aantal ijssalons", "het aantal verdrinkingen"],
    CAUSAAL_HINT, "Warm weer zorgt voor meer ijsjes én meer zwemmers. De temperatuur verklaart de samenhang, dus ijsjes eten is niet de oorzaak van verdrinkingen."],
  ["Je wilt onderzoeken of een nieuwe lesmethode de oorzaak is van betere resultaten. Welke onderzoeksopzet is het best?", "Leerlingen aselect (door toeval) indelen in twee groepen, waarvan één groep de nieuwe methode krijgt", ["Leerlingen zelf laten kiezen welke methode ze willen", "De jongens de nieuwe methode geven en de meisjes de oude"],
    "Hoe zorg je dat andere variabelen (zoals inzet) in beide groepen ongeveer gelijk zijn?", "Bij aselect indelen zijn andere variabelen, zoals inzet, in beide groepen ongeveer gelijk verdeeld. Dan is het onwaarschijnlijk dat die het verschil verklaren. Bij zelf kiezen of jongens tegenover meisjes kunnen de groepen al vooraf verschillen."],
  ["Mensen die een muts dragen, zijn in de winter vaker verkouden. Is het dragen van een muts een oorzaak van verkoudheid?", "Nee, want het seizoen (kou) kan de samenhang verklaren", ["Ja, want de muts komt eerst en dan de verkoudheid", "Ja, als het verschil groot is volgens het formuleblad"],
    CAUSAAL_HINT, "Voorwaarde 1 klopt misschien wel, maar voorwaarde 2 niet: in de koude periode draag je vaker een muts én ben je vaker verkouden."],
  ["Welke voorwaarde hoort bij een causaal verband?", "De oorzaak moet voorafgaan aan het gevolg", ["Het verschil moet groot zijn volgens het formuleblad", "De steekproef moet minstens 100 personen hebben"],
    CAUSAAL_HINT, "De twee voorwaarden zijn: de oorzaak gaat vooraf aan het gevolg, en er mag geen andere variabele zijn die de samenhang verklaart."]
]);

/* ===== 10.3 Statistiek toepassen ===== */
T("10.3", "bi-prop", "95%-betrouwbaarheidsinterval (proportie)", () => {
  const n = pick([150, 200, 250, 300, 400, 500, 600, 800, 1000, 1200]), pct = rnd(15, 85), p = pct / 100;
  const m = 2 * Math.sqrt(p * (1 - p) / n), lo = r1((p - m) * 100), hi = r1((p + m) * 100), mp = r1(m * 100);
  const ctx = pick(["vindt dat de school later moet beginnen", "heeft een bijbaan", "gebruikt dagelijks sociale media voor nieuws", "reist met de fiets naar school"]);
  const v = rnd(0, 2), intro = `In een aselecte steekproef van ${n} leerlingen geldt: ${pct}% ${ctx}.<br>`;
  const expl = `p̂ = ${dec(p, 2)}, n = ${n}. σ = √(${dec(p, 2)} · ${dec(1 - p, 2)} ÷ ${n}) = ${dec(m / 2, 4)}..., dus 2σ ≈ ${dec(m, 4)}. Het interval is ${dec(pct, 1)}% ± ${dec(mp, 1)}% of [${dec(lo, 1)}%; ${dec(hi, 1)}%].`;
  if (v === 0) return calc(intro + "Bereken de ondergrens van het 95%-betrouwbaarheidsinterval voor het percentage in de populatie. Rond af op één decimaal.", lo, 1, "%",
    "p̂ ± 2 · √(p̂(1 − p̂) ÷ n), met p̂ de steekproefproportie als kommagetal.", expl);
  if (v === 1) return calc(intro + "Bereken de bovengrens van het 95%-betrouwbaarheidsinterval voor het percentage in de populatie. Rond af op één decimaal.", hi, 1, "%",
    "p̂ ± 2 · √(p̂(1 − p̂) ÷ n), met p̂ de steekproefproportie als kommagetal.", expl);
  return calc(intro + "Het 95%-betrouwbaarheidsinterval is " + pct + "% ± …%. Bereken wat op de puntjes komt. Rond af op één decimaal.", mp, 1, "%",
    "Bereken 2 · √(p̂(1 − p̂) ÷ n) en schrijf het als percentage.", expl);
});
T("10.3", "bi-gem", "95%-betrouwbaarheidsinterval (gemiddelde)", () => {
  const n = pick([36, 49, 64, 81, 100, 121, 144, 225, 400]), X = rnd(200, 900) / 10, S = rnd(30, 150) / 10;
  const m = 2 * S / Math.sqrt(n), lo = r2(X - m), hi = r2(X + m);
  const lower = Math.random() < .5;
  return calc(`Bij een aselecte steekproef van ${n} pakken koffie is het gemiddelde gewicht ${nl(X)} gram met een standaardafwijking van ${nl(S)} gram.<br>Bereken de ${lower ? "ondergrens" : "bovengrens"} van het 95%-betrouwbaarheidsinterval voor het gemiddelde gewicht in de populatie. Rond af op twee decimalen.`,
    lower ? lo : hi, 2, "",
    "X̄ ± 2 · S ÷ √n.", `2 · ${nl(S)} ÷ √${n} = 2 · ${nl(S)} ÷ ${Math.sqrt(n)} = ${dec(m, 3)}. Interval: [${dec(lo, 2)}; ${dec(hi, 2)}] gram.`);
});
T("10.3", "bi-n", "Steekproefomvang terugrekenen", () => {
  let n, pct, lo, hi, back;
  do {
    n = rnd(10, 90) * 10; pct = rnd(20, 80); const p = pct / 100, m = 2 * Math.sqrt(p * (1 - p) / n);
    lo = r1((p - m) * 100); hi = r1((p + m) * 100);
    const pp = (lo + hi) / 200, mm = (hi - lo) / 200; back = 4 * pp * (1 - pp) / (mm * mm);
  } while (Math.round(back / 10) * 10 !== n);
  return calc(`Bij een onderzoek is het 95%-betrouwbaarheidsinterval voor het percentage voorstanders [${dec(lo, 1)}%; ${dec(hi, 1)}%].<br>Bereken hoe groot de steekproef was. Rond af op tientallen.`, n, 0, "",
    "Het midden van het interval is p̂, de halve breedte is 2 · √(p̂(1 − p̂) ÷ n). Los n op (of probeer waarden met de GR).",
    `p̂ = ${dec((lo + hi) / 200, 3)} en de halve breedte is ${dec((hi - lo) / 200, 3)}. Uit 2 · √(p̂(1 − p̂) ÷ n) = ${dec((hi - lo) / 200, 3)} volgt n ≈ ${nl(r1(back))}, dus ongeveer ${n}.`);
});
M("10.3", "opzet", "Onderzoeksopzet beoordelen", [
  ["Een tijdschrift houdt een enquête onder de eigen lezers en concludeert iets over álle studenten. Wat is het belangrijkste probleem?", "De steekproef is niet aselect: lezers van het tijdschrift zijn misschien geen goede afspiegeling van alle studenten", ["De steekproef is te groot", "Een enquête mag nooit gebruikt worden"],
    "Wie heeft er meegedaan, en lijkt die groep op alle studenten?", "Alleen lezers van het tijdschrift deden mee. Dat is geen aselecte steekproef uit alle studenten, dus de conclusie geldt niet zomaar voor iedereen."],
  ["Een sportschool vraagt alleen aan leden die 's ochtends komen of ze tevreden zijn over de openingstijden. Waarom is dat geen goede steekproef?", "Ochtendbezoekers zijn geen goede afspiegeling van alle leden", ["Omdat er dan te veel mensen meedoen", "Omdat tevredenheid niet te meten is"],
    "Mist er een groep?", "Wie 's avonds komt, wordt niet gevraagd. Juist zij hebben misschien andere wensen over de openingstijden."],
  ["Bij een onderzoek doen 38 universitaire studenten mee. Waarom is het betrouwbaarheidsinterval voor die groep zo breed?", "De steekproef is klein, dus de onzekerheid is groot", ["Omdat universitaire studenten het vaak oneens zijn", "Omdat 38 een oneven getal is"],
    "Wat gebeurt er met 2 · √(p(1 − p) ÷ n) als n klein is?", "Hoe kleiner n, hoe groter 2 · √(p(1 − p) ÷ n), dus hoe breder het interval."],
  ["Hoe verandert het 95%-betrouwbaarheidsinterval als je de steekproef 4 keer zo groot maakt (en p blijft gelijk)?", "Het interval wordt 2 keer zo smal", ["Het interval wordt 4 keer zo smal", "Het interval blijft even breed"],
    "In de formule staat n onder een wortel.", "√4 = 2. De halve breedte 2 · √(p(1 − p) ÷ n) wordt daardoor 2 keer zo klein."]
]);

T("10.3", "normaal", "Vuistregels normale verdeling", () => {
  const mu = rnd(40, 120) * 5, s = rnd(2, 12) * (mu > 300 ? 5 : 1), N = pick([2000, 4000, 5000, 8000, 10000]);
  const ctx = pick([["pakken rijst", "gram"], ["flessen sap", "ml"], ["zakken chips", "gram"]]);
  const cases = [
    [`meer dan ${mu + 2 * s}`, 2.5, `boven μ + 2σ ligt 2,5%`],
    [`minder dan ${mu - 2 * s}`, 2.5, `onder μ − 2σ ligt 2,5%`],
    [`tussen ${mu - s} en ${mu + s}`, 68, `tussen μ − σ en μ + σ ligt 68%`],
    [`tussen ${mu - 2 * s} en ${mu + 2 * s}`, 95, `tussen μ − 2σ en μ + 2σ ligt 95%`],
    [`meer dan ${mu + s}`, 16, `boven μ + σ ligt 13,5% + 2,5% = 16%`],
    [`tussen ${mu} en ${mu + 2 * s}`, 47.5, `tussen μ en μ + 2σ ligt 34% + 13,5% = 47,5%`]
  ];
  const [txt, pct, why] = pick(cases), ans = pct / 100 * N;
  const wat = ctx[1] === "ml" ? "inhoud" : "gewicht";
  return calc(`${wat === "inhoud" ? "De" : "Het"} ${wat} van ${N} ${ctx[0]} is normaal verdeeld met μ = ${mu} ${ctx[1]} en σ = ${s} ${ctx[1]}.<br>Hoeveel ${ctx[0]} hebben naar verwachting een ${wat} van ${txt} ${ctx[1]}?`, ans, 0, "",
    "Vuistregels: 68% tussen μ − σ en μ + σ, 95% tussen μ − 2σ en μ + 2σ. Per stuk: 34% | 13,5% | 2,5% aan elke kant.",
    `${why[0].toUpperCase() + why.slice(1)}. ${dec(pct / 100, 3).replace(/0+$/, "").replace(/,$/, "")} · ${N} = ${nl(ans)}.`);
});
T("10.3", "bi-breedte", "Minimale steekproefomvang", () => {
  const B = pick([0.02, 0.03, 0.04, 0.05, 0.06, 0.08, 0.1]), p = pick([0.5, 0.5, 0.3, 0.4, 0.2]);
  const exact = 16 * p * (1 - p) / (B * B), n = Math.ceil(exact - 1e-9);
  return calc(`Een onderzoeksbureau wil een 95%-betrouwbaarheidsinterval voor een populatieproportie met een breedte van maximaal ${dec(B, 2)}. Neem p̂ = ${dec(p, 1)}.<br>Bereken hoe groot de steekproef minimaal moet zijn.`, n, 0, "",
    "Breedte = 4 · √(p̂(1 − p̂) ÷ n). Stel dit gelijk aan de gegeven breedte en los n op (GR: optie oplossen).",
    `4 · √(${dec(p, 1)} · ${dec(1 - p, 1)} ÷ n) = ${dec(B, 2)} geeft n = ${Number.isInteger(exact) ? nl(exact) : dec(exact, 1)}. De steekproefomvang moet dus minstens ${nl(n)} zijn.`);
});

/* ===== 11.3 Redeneren met formules ===== */
// Een redenering zoals in het boek: "Als x toeneemt, dan neemt … toe, dus dan neemt … af, … Dus y neemt toe."
T("11.3", "toe-af", "Toenemen of afnemen beredeneren", () => {
  const a = rnd(2, 9), b = rnd(2, 9), c = rnd(10, 40), B = rnd(2, 9) * 10, g = pick([0.5, 0.6, 0.8, 0.9]), d = rnd(5, 9), e = rnd(1, 4), G = dec(g, 1);
  const forms = [
    { f: `y = ${a} + ${B}/x`, y: "y", steps: [[`${B}/x`, -1]], end: -1 },
    { f: `y = ${c} − ${b}√x`, y: "y", steps: [["√x", 1], [`${b}√x`, 1]], end: -1 },
    { f: `A = ${c}/(${b} + √x)`, y: "A", steps: [["√x", 1], [`${b} + √x`, 1]], end: -1 },
    { f: `y = ${c}/(${a} + ${G}<sup>x</sup>)`, y: "y", steps: [[`${G}<sup>x</sup>`, -1], [`${a} + ${G}<sup>x</sup>`, -1]], end: 1 },
    { f: `y = ${a}(${c} − ${B}/x)`, y: "y", steps: [[`${B}/x`, -1], [`${c} − ${B}/x`, 1]], end: 1 },
    { f: `y = ${c} − ${a}/(x + ${b})`, y: "y", steps: [[`x + ${b}`, 1], [`${a}/(x + ${b})`, -1]], end: 1 },
    { f: `N = ${c * 3}/(${d} − ${e} · ${G}<sup>x</sup>)`, y: "N", steps: [[`${G}<sup>x</sup>`, -1], [`${e} · ${G}<sup>x</sup>`, -1], [`${d} − ${e} · ${G}<sup>x</sup>`, 1]], end: -1 }
  ];
  const F = pick(forms), up = Math.random() < .5, s = up ? 1 : -1, w = k => k * s > 0 ? "toe" : "af";
  const why = `Als x ${up ? "toeneemt" : "afneemt"}, dan ` + F.steps.map(([t, k], i) => `${i ? "dus dan " : ""}neemt ${t} ${w(k)}`).join(", ") + `. Dus ${F.y} neemt ${w(F.end)}.`;
  return mc(`Gegeven is de formule <b>${F.f}</b> met x > 0.<br>Beredeneer of ${F.y} toeneemt of afneemt als x ${up ? "toeneemt" : "afneemt"}.`, `${F.y} neemt ${w(F.end)}`, [`${F.y} neemt ${w(-F.end)}`],
    "Begin met \"Als x toeneemt, dan …\" en werk stap voor stap van binnen naar buiten. Een groter getal in de noemer maakt de breuk kleiner. Getallenvoorbeelden horen niet bij de redenering.", why, [`${F.y} neemt toe`, `${F.y} neemt af`]);
});
T("11.3", "grens", "Grenswaarde beredeneren", () => {
  const a = rnd(2, 9), e = rnd(2, 6), c = a * rnd(e + 3, 25), f = rnd(10, 60), g = pick([0.2, 0.5, 0.8, 0.85]), b = rnd(10, 90), d = rnd(3, 8), k = rnd(1, d - 1), G = dec(g, g === 0.85 ? 2 : 1);
  const forms = [
    { f: `y = ${c}/(${a} + ${G}<sup>x</sup>) − √(${e * e} − ${f}/x)`, ans: c / a - e,
      why: `Als x heel groot wordt, dan nadert ${G}<sup>x</sup> tot 0 en ${f}/x ook. Dus dan wordt ${a} + ${G}<sup>x</sup> ≈ ${a} en √(${e * e} − ${f}/x) ≈ √${e * e} = ${e}. Dus y ≈ ${c}/${a} − ${e} = ${c / a - e}. De grenswaarde is ${c / a - e}.` },
    { f: `N = ${b} + ${c} · ${G}<sup>t</sup>`, ans: b,
      why: `Als t heel groot wordt, dan nadert ${G}<sup>t</sup> tot 0, dus dan wordt ${c} · ${G}<sup>t</sup> ≈ 0. Dus N ≈ ${b}. De grenswaarde is ${b}.` },
    { f: `y = ${b} − ${c}/x`, ans: b,
      why: `Als x heel groot wordt, dan nadert ${c}/x tot 0. Dus y ≈ ${b}. De grenswaarde is ${b}.` },
    { f: `P = ${c}/(${a} + ${b} · ${G}<sup>t</sup>)`, ans: c / a,
      why: `Als t heel groot wordt, dan nadert ${G}<sup>t</sup> tot 0, dus dan wordt ${b} · ${G}<sup>t</sup> ≈ 0 en ${a} + ${b} · ${G}<sup>t</sup> ≈ ${a}. Dus P ≈ ${c}/${a} = ${c / a}. De grenswaarde is ${c / a}.` },
    { f: `N = ${d * a * 5}/(${d} − ${k} · ${G}<sup>t</sup>)`, ans: a * 5,
      why: `Als t heel groot wordt, dan nadert ${G}<sup>t</sup> tot 0, dus dan wordt ${k} · ${G}<sup>t</sup> ≈ 0 en ${d} − ${k} · ${G}<sup>t</sup> ≈ ${d}. Dus N ≈ ${d * a * 5}/${d} = ${a * 5}. De grenswaarde is ${a * 5}.` }
  ];
  const F = pick(forms);
  return calc(`Gegeven is de formule <b>${F.f}</b>.<br>Beredeneer wat de grenswaarde is.`, F.ans, 1, "",
    "Begin met \"Als t (of x) heel groot wordt, dan …\". g<sup>t</sup> met 0 < g < 1 nadert tot 0, en een getal gedeeld door x ook.", F.why);
});

/* ===== 11.4 Formulevaardigheden ===== */
const kosten = () => ({ P: pick([2, 4, 5, 8, 10, 20, 25]), k: pick([4, 5, 8, 10, 20, 25, 50]) });
const KOSTEN_INTRO = "Voor de dagelijkse energiekosten E (in euro) van een koelinstallatie geldt <b>E = 0,3P · (u + (24 − u)/k)</b>. Hierin is u het aantal uur per dag dat de installatie volop draait, P het vermogen in kilowatt en k hoeveel keer zo klein het vermogen is in de spaarstand.<br>";
T("11.4", "oplossen", "Invullen en oplossen", () => {
  let P, k, u, E;
  do { ({ P, k } = kosten()); u = rnd(30, 22 * 60) / 60; E = r2(0.3 * P * (u + (24 - u) / k)); } while (E < 1);
  const uu = (E / (0.3 * P) - 24 / k) / (1 - 1 / k), min = Math.round(uu * 60);
  return calc(KOSTEN_INTRO + `Op een dag zijn de kosten ${euro(E, 2)} bij P = ${P} en k = ${k}.<br>Bereken in minuten nauwkeurig hoe lang de installatie die dag volop draaide.`, min, 0, "minuten",
    "Vul E, P en k in. Los u op (GR: voer beide kanten in en gebruik de optie snijpunt, of herleid) en reken om naar minuten.",
    `Voer in y1 = ${nl(r2(0.3 * P))} · (x + (24 − x)/${k}) en y2 = ${nl(E)}. De optie snijpunt geeft x = ${dec(uu, 3)}... uur. Dat is ${dec(uu, 3)} · 60 ≈ ${min} minuten (${Math.floor(min / 60)} uur en ${min % 60} minuten).`);
});
T("11.4", "vorm", "Formule schrijven in de vorm E = au + b", () => {
  const { P, k } = kosten(), a = 0.3 * P * (1 - 1 / k), b = 0.3 * P * 24 / k;
  const askA = Math.random() < .5;
  return calc(KOSTEN_INTRO + `Schrijf voor P = ${P} en k = ${k} de formule in de vorm E = au + b. Bereken ${askA ? "a" : "b"}. Rond af op twee decimalen.`, r2(askA ? a : b), 2, "",
    "Vul P en k in, werk de haakjes weg en neem de termen met u samen.",
    `E = ${nl(r2(0.3 * P))} · (u + (24 − u)/${k}) = ${nl(r2(0.3 * P))}u + ${dec(0.3 * P * 24 / k, 3)} − ${dec(0.3 * P / k, 3)}u ≈ ${dec(a, 2)}u + ${dec(b, 2)}.`);
});
T("11.4", "machten", "Herleiden van machten en wortels", () => {
  const v = rnd(0, 2);
  if (v === 0) {
    const sq = pick([2, 3, 4, 5, 6]), p = pick([2, 3, 5]), m = pick([2, 3]), r = p * m, q = sq * sq * m;
    return calc(`Schrijf de formule <b>N = √(${p}x) · √(${q}xy) / √(${r}y)</b> in de vorm N = ax (x en y positief). Bereken a.`, sq, 0, "",
      "√a · √b = √(ab) en √a / √b = √(a/b). Zet alles onder één wortel.",
      `N = √(${p}x · ${q}xy / (${r}y)) = √(${p * q / r}x²) = ${sq}x. Dus a = ${sq}.`);
  }
  if (v === 1) {
    const c = rnd(2, 4), m = rnd(2, 4), k = rnd(2, 3), d = pick([2, 4, 8]), n = rnd(1, m * k - 1);
    const bExp = m * k - n;
    return calc(`Schrijf <b>y = (${c}x<sup>${m}</sup>)<sup>${k}</sup> / (${d}x<sup>${n}</sup>)</b> in de vorm y = a · x<sup>b</sup>. Bereken b.`, bExp, 0, "",
      "(a<sup>p</sup>)<sup>q</sup> = a<sup>pq</sup>, (ab)<sup>p</sup> = a<sup>p</sup>b<sup>p</sup> en a<sup>p</sup> / a<sup>q</sup> = a<sup>p − q</sup>.",
      `(${c}x<sup>${m}</sup>)<sup>${k}</sup> = ${c ** k}x<sup>${m * k}</sup>. Delen door ${d}x<sup>${n}</sup> geeft ${nl(c ** k / d)} · x<sup>${bExp}</sup>, dus b = ${bExp}.`);
  }
  const c = rnd(2, 5), d = pick([2, 4, 5]), n = rnd(2, 4);
  return calc(`Schrijf <b>y = ${c}/(${d}x<sup>${n}</sup>)</b> in de vorm y = a · x<sup>b</sup>. Bereken b.`, -n, 0, "",
    "a<sup>−p</sup> = 1/a<sup>p</sup>.", `${c}/(${d}x<sup>${n}</sup>) = ${nl(c / d)} · 1/x<sup>${n}</sup> = ${nl(c / d)} · x<sup>−${n}</sup>, dus b = −${n}.`);
});
T("11.4", "expo", "Herleiden naar N = b · g^t", () => {
  if (Math.random() < .5) {
    const g = pick([0.8, 0.75, 0.9, 0.95, 1.25, 1.1]), c = rnd(2, 9) * 10, d = pick([2, 4, 5]);
    const G = r3(1 / g);
    return calc(`Schrijf <b>N = ${c}/(${d} · ${dec(g, 2).replace(/0$/, "")}<sup>t</sup>)</b> in de vorm N = b · g<sup>t</sup>. Bereken g. Rond af op drie decimalen.`, G, 3, "",
      "1/a<sup>t</sup> = a<sup>−t</sup> = (a<sup>−1</sup>)<sup>t</sup>.",
      `N = (${c}/${d}) · 1/${nl(g)}<sup>t</sup> = ${nl(c / d)} · ${nl(g)}<sup>−t</sup> = ${nl(c / d)} · (${nl(g)}<sup>−1</sup>)<sup>t</sup> ≈ ${nl(c / d)} · ${dec(G, 3)}<sup>t</sup>. Dus g ≈ ${dec(G, 3)}.`);
  }
  const q = pick([1.01, 1.02, 1.005, 0.99, 0.98]), b = rnd(2, 20) * 50, G = r3(q ** 12);
  return calc(`Voor een hoeveelheid geldt <b>N = ${b} · ${String(q).replace(".", ",")}<sup>m</sup></b>, met m de tijd in maanden. Schrijf de formule in de vorm N = ${b} · g<sup>t</sup>, met t de tijd in jaren. Bereken g. Rond af op drie decimalen.`, G, 3, "",
    "Een jaar is 12 maanden, dus m = 12t. Gebruik a<sup>pq</sup> = (a<sup>p</sup>)<sup>q</sup>.",
    `m = 12t geeft N = ${b} · ${String(q).replace(".", ",")}<sup>12t</sup> = ${b} · (${String(q).replace(".", ",")}<sup>12</sup>)<sup>t</sup> ≈ ${b} · ${dec(G, 3)}<sup>t</sup>. Dus g ≈ ${dec(G, 3)}.`);
});
T("11.4", "subst", "Substitueren en combineren", () => {
  const a = rnd(2, 6), b = rnd(1, 9), c = rnd(2, 5), d = rnd(1, 8);
  if (Math.random() < .5) {
    const askA = Math.random() < .5, A = a * c, Bc = a * d + b;
    return calc(`Gegeven zijn de formules <b>K = ${a}q + ${b}</b> en <b>q = ${c}p + ${d}</b>.<br>Combineer de formules tot de vorm K = ap + b. Bereken ${askA ? "a" : "b"}.`, askA ? A : Bc, 0, "",
      "Vervang q door de formule voor q (substitueren, met haakjes) en herleid.",
      `K = ${a}(${c}p + ${d}) + ${b} = ${A}p + ${a * d} + ${b} = ${A}p + ${Bc}.`);
  }
  // Eerst vrijmaken, dan substitueren (zoals in het boek: K uitdrukken in q).
  const m = pick([2, 4, 5]), s = rnd(1, 6) * m, kp = rnd(2, 6), kq = rnd(1, 4);
  const A = r2(kp / m + kq), Bc = -kp * s / m;
  const askA = Math.random() < .5;
  return calc(`Gegeven zijn de formules <b>K = ${kp}p + ${kq}q</b> en <b>q = ${m}p + ${s}</b>.<br>Druk K uit in q, in de vorm K = aq + b. Bereken ${askA ? "a" : "b"}. Rond zo nodig af op twee decimalen.`, askA ? A : Bc, 2, "",
    "Maak eerst p vrij uit q = … en vervang daarna p in de formule voor K.",
    `q = ${m}p + ${s} geeft p = ${nl(1 / m)}q − ${nl(s / m)}. Dan K = ${kp}(${nl(1 / m)}q − ${nl(s / m)}) + ${kq}q = ${nl(A)}q − ${nl(-Bc)}.`);
});
T("11.4", "breuken", "Herleiden van breuken", () => {
  const a = rnd(2, 9), b = rnd(2, 20), c = rnd(2, 5);
  const v = rnd(0, 3);
  if (v === 0) return mc(`Welke formule is gelijk aan <b>y = (${a}x + ${b})/x</b>?`, `y = ${a} + ${b}/x`, [`y = ${a} + ${b}`, `y = ${a}x + ${b}/x`, `y = ${a + b}`],
    "Splits de breuk: (p + q)/x = p/x + q/x.", `(${a}x + ${b})/x = ${a}x/x + ${b}/x = ${a} + ${b}/x.`);
  if (v === 1) return mc(`Welke formule is gelijk aan <b>y = ${b * c}/(${c}x)</b>?`, `y = ${b}/x`, [`y = ${b * c + c}/x`, `y = ${b}x`, `y = ${b * c}/x − ${c}`],
    "Deel teller en noemer door hetzelfde getal.", `${b * c}/(${c}x): teller en noemer delen door ${c} geeft ${b}/x.`);
  if (v === 2) return mc(`Schrijf als één breuk: <b>${a}/x : y/${c}</b>`, `${a * c}/(xy)`, [`${a}y/(${c}x)`, `${a * c}xy`, `${a}/(${c}xy)`],
    "Delen door een breuk is vermenigvuldigen met het omgekeerde.", `${a}/x : y/${c} = ${a}/x · ${c}/y = ${a * c}/(xy).`, false);
  return mc(`Schrijf als één breuk: <b>${a}/(${c}q) + 1/p</b>`, `(${a}p + ${c}q)/(${c}pq)`, [`(${a} + 1)/(${c}q + p)`, `${a + 1}/(${c}pq)`, `(${a}p + q)/(${c}pq)`],
    "Maak de breuken eerst gelijknamig: noemer ${c}pq.".replace("${c}", c), `${a}/(${c}q) = ${a}p/(${c}pq) en 1/p = ${c}q/(${c}pq). Samen: (${a}p + ${c}q)/(${c}pq).`, false);
});

/* ---------- Spiekbriefjes ---------- */
C("10.1", "diagram", "Welk diagram?", "verloop in de tijd: lijndiagram · samenhang: spreidingsdiagram · verdeling: dotplot, histogram of boxplot · delen van een geheel: cirkeldiagram", "verloop in de tijd: … · samenhang: … · verdeling: dotplot, … of … · delen van een geheel: …");
C("10.1", "variabele", "Soorten variabelen", "hoeveelheid? nee → kwalitatief: logische ordening? nee → nominaal, ja → ordinaal · ja → kwantitatief: alle tussenliggende waarden mogelijk? nee → discreet, ja → continu", "hoeveelheid? nee → kwalitatief: logische ordening? nee → …, ja → … · ja → kwantitatief: alle tussenliggende waarden mogelijk? nee → …, ja → …");
C("10.1", "centrum", "Mediaan", "het middelste getal als de waarnemingen op volgorde staan (bij een even aantal: gemiddelde van de middelste twee)", "het middelste getal als de waarnemingen …");
C("10.1", "centrum", "Spreidingsbreedte", "grootste waarneming − kleinste waarneming", "grootste waarneming − …");
C("10.1", "vorm", "Vormen van verdelingen", "klokvormig · links-scheef (staart naar links) · rechts-scheef (staart naar rechts) · tweetoppig", "klokvormig · links-scheef (staart naar …) · rechts-scheef (staart naar …) · …");
C("10.2", ["phi", "phi-oordeel"], "phi", "(ad − bc) ÷ √((a + b)(a + c)(b + d)(c + d))", "(ad − bc) ÷ √(…)");
C("10.2", ["phi", "phi-oordeel"], "Vuistregel phi", "groot: phi < −0,4 of phi > 0,4 · middelmatig: tussen 0,2 en 0,4 (of −0,4 en −0,2) · gering: −0,2 ≤ phi ≤ 0,2", "groot: phi < … of phi > … · middelmatig: tussen … en … · gering: … ≤ phi ≤ …");
C("10.2", "effect", "Effectgrootte", "E = (X̄₁ − X̄₂) ÷ (½(S₁ + S₂)) · groot: E > 0,8 · middelmatig: 0,4 < E ≤ 0,8 · gering: E ≤ 0,4", "E = (X̄₁ − X̄₂) ÷ (…) · groot: E > … · middelmatig: … · gering: E ≤ …");
C("10.2", "vcp", "max V<sub>cp</sub>", "grootste verschil tussen de cumulatieve percentages (n > 100) · groot: > 40 · middelmatig: 20 < … ≤ 40 · gering: ≤ 20", "grootste verschil tussen de … · groot: > … · middelmatig: … · gering: ≤ …");
C("10.2", "boxplot", "Twee boxplots", "boxen overlappen niet: groot · overlap, maar een mediaan buiten de andere box: middelmatig · anders: gering", "boxen overlappen niet: … · overlap, maar een mediaan buiten de andere box: … · anders: …");
C("10.2", "causaal", "Causaal verband", "1) oorzaak gaat vooraf aan het gevolg · 2) geen andere variabele die de samenhang verklaart · onderzoeksopzet: aselect indelen in groepen", "1) oorzaak gaat … aan het gevolg · 2) geen andere … die de samenhang verklaart · onderzoeksopzet: … indelen in groepen");
C("10.3", ["bi-prop", "bi-n"], "95%-BI proportie", "p̂ ± 2 · √(p̂(1 − p̂) ÷ n)", "p̂ ± 2 · √(… ÷ n)");
C("10.3", "bi-breedte", "Breedte van een 95%-BI", "proportie: 4 · √(p̂(1 − p̂) ÷ n) · gemiddelde: 4 · S ÷ √n · minimale n: breedte gelijkstellen, GR optie oplossen", "proportie: 4 · √(…) · gemiddelde: 4 · … · minimale n: breedte gelijkstellen, GR optie …");
C("10.3", "normaal", "Normale verdeling", "68% tussen μ − σ en μ + σ · 95% tussen μ − 2σ en μ + 2σ · per stuk 34% | 13,5% | 2,5%", "…% tussen μ − σ en μ + σ · …% tussen μ − 2σ en μ + 2σ · per stuk …% | …% | …%");
C("10.3", "bi-gem", "95%-BI gemiddelde", "X̄ ± 2 · S ÷ √n", "X̄ ± 2 · … ÷ …");
C("10.3", "opzet", "Goede steekproef", "aselect en een goede afspiegeling van de populatie · groter n: smaller interval", "aselect en een goede … van de populatie · groter n: … interval");
C("11.3", "toe-af", "Toenemen of afnemen", "\"Als x toeneemt, dan neemt … toe, dus dan neemt … af, …\" · noemer groter → breuk kleiner · geen getallenvoorbeelden", "\"Als x toeneemt, dan …\" · noemer groter → breuk … · geen …");
C("11.3", "grens", "Grenswaarde", "\"Als t heel groot wordt, dan …\" · g<sup>t</sup> met 0 < g < 1 nadert tot 0 · c/x nadert tot 0", "\"Als t heel groot wordt, dan …\" · g<sup>t</sup> met 0 < g < 1 nadert tot … · c/x nadert tot …");
C("11.4", "oplossen", "Invullen en oplossen", "vul de bekende waarden in, los de onbekende op (GR of herleiden), let op de eenheid (uur → minuten: × 60)", "vul de bekende waarden in, los de onbekende op, let op de … (uur → minuten: …)");
C("11.4", "vorm", "Vorm y = ax + b", "getallen invullen, haakjes wegwerken, termen met x samennemen", "getallen invullen, … wegwerken, termen met x …");
C("11.4", "machten", "Rekenregels machten", "a<sup>p</sup> · a<sup>q</sup> = a<sup>p+q</sup> · a<sup>p</sup>/a<sup>q</sup> = a<sup>p−q</sup> · (a<sup>p</sup>)<sup>q</sup> = a<sup>pq</sup> · (ab)<sup>p</sup> = a<sup>p</sup>b<sup>p</sup> · a<sup>−p</sup> = 1/a<sup>p</sup>", "a<sup>p</sup> · a<sup>q</sup> = … · a<sup>p</sup>/a<sup>q</sup> = … · (a<sup>p</sup>)<sup>q</sup> = … · (ab)<sup>p</sup> = … · a<sup>−p</sup> = …");
C("11.4", "expo", "Herleiden naar b · g<sup>t</sup>", "1/g<sup>t</sup> = (g<sup>−1</sup>)<sup>t</sup> · andere tijdseenheid: m = 12t, dan g<sup>12t</sup> = (g<sup>12</sup>)<sup>t</sup> · g op drie decimalen", "1/g<sup>t</sup> = (…)<sup>t</sup> · andere tijdseenheid: m = 12t, dan g<sup>12t</sup> = (…)<sup>t</sup>");
C("11.4", "subst", "Substitueren en vrijmaken", "vervang de variabele door de formule ervoor (met haakjes) en herleid · K in q uitdrukken: eerst p vrijmaken", "vervang de variabele door … (met …) en herleid · K in q uitdrukken: eerst p …");
C("11.4", "breuken", "Breuken herleiden", "(p + q)/x = p/x + q/x · delen door een breuk = vermenigvuldigen met het omgekeerde · optellen: eerst gelijknamig maken", "(p + q)/x = … · delen door een breuk = … · optellen: eerst …");
