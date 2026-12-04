'use strict';
// Textdetektiven – advanced English reading for åk 7–9. The content is in texts.js, the engine in core.js.
// Here: a task engine shared by all stations (levels Nivå 1 → Kluring, hints in three steps, an extra star
// without hints, missed tasks coming back, mastery after four in a row) and one renderer per station.

const LV = [null, ['Nivå 1', 'åk 7–8'], ['Nivå 2', 'åk 9'], ['Kluring', 'gymnasiet']];
const ATT = { '-3': 'mycket negativ', '-2': 'negativ', '-1': 'lite negativ', 0: 'neutral', 1: 'lite positiv', 2: 'positiv', 3: 'mycket positiv' };
const FAKN = { F: 'Fakta', Å: 'Åsikt', B: 'Blandat' };
const FAKD = { F: 'det går att kontrollera – räkna, mäta eller slå upp.', Å: 'det är en värdering – någon annan kan tycka annorlunda.', B: 'kärnan går att kontrollera, men värdeorden runt den är en åsikt.' };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const q = (s) => `"${esc(s)}"`;

const STATIONS = {
  led: { title: 'Ledtrådar', n: 5,
    rule: 'En slutsats = <b>ledtråd i texten</b> + det du vet om världen. En bra detektiv <b>bevisar</b> sin slutsats.',
    example: '<blockquote>Sara\'s umbrella was dripping in the hall, and her shoes left wet prints on the floor.</blockquote><p><b>Slutsats:</b> It is raining outside.<br><b>Bevis:</b> "dripping", "wet prints". Det står aldrig att det regnar – det är du som drar slutsatsen.</p>',
    method: 'pröva varje svar. Vilken mening i texten stöder det? Lita på vad personerna <i>gör</i> mer än på vad de <i>säger</i>.',
    can: 'Det här kan du nu: dra slutsatser i en engelsk text och belägga dem med detaljer ur texten (EN.7-9.2.5).',
    disc: 'Diskutera: när är en slutsats "säker nog"? Räcker en ledtråd, eller behövs flera?' },
  ton: { title: 'Tonläget', n: 5, labFirst: true,
    rule: 'Samma fakta kan låta positivt eller negativt. <b>Ordvalet</b> avslöjar skribentens <b>attityd</b>.',
    example: '<blockquote>Our tiny flat has a lovely view of the motorway.</blockquote><p><b>Ton:</b> sarcastic. "Lovely" och "motorway" passar inte ihop – och "tiny" drar nedåt. Attityden är negativ, fast ett positivt ord används.</p>',
    method: 'stryk allt som är rena fakta. Det som blir kvar – laddade adjektiv, verb med känsla, ironiska vändningar – visar attityden. Läs extra noga i sista meningen.',
    can: 'Det här kan du nu: höra skribentens attityd i ordvalet – ord med olika stilvärden (EN.7-9.2.7).',
    disc: 'Diskutera: skriv en mening om din skola som låter positiv – och skriv sedan om den så att den låter negativ. Vilka ord bytte du?' },
  iro: { title: 'Ironi', n: 5,
    rule: 'Ironi = det som sägs eller händer går <b>emot</b> det man väntar sig. <b>Situationen</b> avgör – inte orden.',
    example: '<blockquote>Your phone dies at 1 % just as you need the map. You say: "Oh good. Wonderful timing."</blockquote><p><b>Verbal ironi:</b> "wonderful" betyder här "terrible". Samma ord när bussen kommer precis i tid är bokstavliga.</p>',
    method: '',
    can: 'Det här kan du nu: skilja bokstavligt från ironi, och verbal ironi från underdrift, överdrift, situationsironi och dramatisk ironi (EN.7-9.2.3, EN.7-9.2.7).',
    disc: 'Diskutera: varför missförstås ironi så ofta i sms och kommentarsfält – och hur märks den när man pratar?' },
  ber: { title: 'Berättaren', n: 5,
    rule: 'En jag-berättare kan ha fel, ljuga eller inte förstå. Lita på <b>detaljerna</b>, inte på <b>påståendena</b>.',
    example: '<blockquote>I\'m not scared of the dark. I just like to sleep with three lamps on. And the TV.</blockquote><p>Påståendet säger en sak, detaljerna en annan. Tro på detaljerna – berättaren <i>är</i> mörkrädd.</p>',
    method: 'en opålitlig berättare avslöjar sig genom ursäkter, överdrifter, motsägelser och hur <i>andra</i> reagerar. Jämför varje mening med berättarens påstående.',
    can: 'Det här kan du nu: genomskåda en opålitlig jag-berättare med hjälp av detaljer i texten (EN.7-9.2.3).',
    disc: 'Diskutera: varför väljer en författare en berättare som inte går att lita på? Vad vinner berättelsen på det?' },
  fak: { title: 'Fakta eller åsikt', n: 5,
    rule: '<b>Fakta</b> går att kontrollera (det betyder inte att det är sant). <b>Åsikter</b> värderar. <b>Syftet</b> är vad texten vill att du ska göra.',
    example: '<blockquote>The school has 600 pupils. → <b>Fakta</b><br>It is the best school in town. → <b>Åsikt</b><br>A whopping 600 pupils crowd its tiny corridors. → <b>Blandat</b></blockquote><p>Den sista går att kontrollera (600 elever), men "whopping", "crowd" och "tiny" värderar.</p>',
    method: 'Fakta = går att kontrollera. Åsikt = en värdering. Blandat = kontrollerbar kärna med värdeord runt (lucky, shocking, so-called). Syftet: vill texten att du ska veta, köpa, tycka eller ge?',
    can: 'Det här kan du nu: skilja fakta, åsikt och vinklade fakta, och avgöra vad en text vill (EN.7-9.2.2, EN.7-9.2.6).',
    disc: 'Diskutera: kan en text bestå av bara sanna fakta och ändå vara vinklad? Ge ett exempel från nyheter du sett.' },
  slut: { title: 'Slutfallet', n: 8,
    rule: 'Blandade texter från alla stationer. Välj själv vilket verktyg du behöver.',
    example: '<ul class="tools"><li><b>Ledtrådar:</b> handlingar säger mer än ord.</li><li><b>Ton:</b> laddade ord och sista meningen.</li><li><b>Ironi:</b> stämmer orden med situationen?</li><li><b>Berättaren:</b> tro på detaljerna.</li><li><b>Syfte:</b> vad vill texten att du gör?</li></ul>',
    method: '',
    can: 'Det här kan du nu: använda detektivens alla verktyg på blandade engelska texter och anpassa läsningen efter textens form och syfte (EN.7-9.2.5).',
    disc: 'Diskutera: vilken sorts text var svårast att genomskåda – och varför?' },
};

const G = game({ id: 'textdetektiven', stations: Object.keys(STATIONS).map((id) => ({ id, max: STATIONS[id].n * 2, start: () => intro(id) })) });
const { feedback, finish, choices, store, go } = G;
const reach = store.get('reach', {});
const mastered = store.get('mastered', {});
function showReach() {
  for (const id of Object.keys(STATIONS)) {
    const el = $('reach-' + id); if (!el) continue;
    el.textContent = [reach[id] ? `Högsta: ${LV[reach[id]][0]}` : '', mastered[id] ? '✔ Klar' : ''].filter(Boolean).join(' · ');
  }
}
showReach();
$('to-info').addEventListener('click', () => go('info'));
let big = store.get('big', false);
const showBig = () => { document.body.classList.toggle('klass', big); $('big').setAttribute('aria-pressed', String(big)); $('big').textContent = big ? 'Vanlig textstorlek' : 'Visa för klassen'; };
$('big').addEventListener('click', () => { big = !big; store.set('big', big); showBig(); }); showBig();

// ---------- the shared task engine ----------
function shell(id) {
  const s = $(id); const cfg = STATIONS[id];
  s.innerHTML = `<h2>${cfg.title} <span class="count"></span></h2><div class="meta"><span class="badge"></span><span class="mastery"></span></div><div class="body"></div>`;
  return { s, count: s.querySelector('.count'), badge: s.querySelector('.badge'), mastery: s.querySelector('.mastery'), body: s.querySelector('.body') };
}

function intro(id) {
  const cfg = STATIONS[id]; const ui = shell(id);
  ui.badge.textContent = 'Så funkar det'; ui.badge.classList.remove('kluring');
  const start = Math.max(1, Math.min(3, reach[id] || 1));
  const rule = `<div class="card rule"><p class="kicker">Regeln</p><p class="ruletext">${cfg.rule}</p></div><div class="card example"><p class="kicker">Löst exempel</p>${cfg.example}</div>`;
  ui.body.innerHTML = `${cfg.labFirst ? '<div class="lab-slot"></div>' : rule}
    <div class="card"><p class="kicker">Börja på</p><div class="levels">${[1, 2, 3].map((l) => `<button type="button" class="lvbtn${l === start ? ' sel' : ''}${l === 3 ? ' klu' : ''}" data-l="${l}"><b>${LV[l][0]}</b><small>${LV[l][1]}</small></button>`).join('')}</div>
    <p class="fine">${cfg.n} uppgifter. Två rätt i rad på första försöket – då klättrar du en nivå. Två missar i rad – ett steg ner. Utan ledtråd får du en extra stjärna. Fyra rätt i rad: stationen är klar.</p></div>`;
  if (cfg.labFirst) { const slot = ui.body.querySelector('.lab-slot'); lab(slot, rule); }
  ui.body.querySelectorAll('.lvbtn').forEach((b) => b.addEventListener('click', () => round(id, ui, +b.dataset.l)));
}

function round(id, ui, startLv) {
  const cfg = STATIONS[id]; const R = RENDER[id]; const bank = R.bank();
  const st = { lv: startLv, top: startLv, scored: 0, got: 0, clean: 0, miss: 0, inRow: 0, used: new Set(), again: [] };
  const setBadge = (l) => { ui.badge.textContent = `${LV[l][0]} · ${LV[l][1]}`; ui.badge.classList.toggle('kluring', l === 3); };
  const drawRow = () => {
    if (mastered[id] && st.inRow >= 4) { ui.mastery.textContent = '✔ Klar – fyra i rad'; ui.mastery.setAttribute('aria-label', 'Stationen är klar'); return; }
    const k = Math.min(st.inRow, 4); ui.mastery.textContent = `I rad: ${'●'.repeat(k)}${'○'.repeat(4 - k)}`; ui.mastery.setAttribute('aria-label', `${k} av 4 rätt i rad`);
  };
  const pick = (lv) => {
    let pool = bank.filter((it) => it.lv === lv && !st.used.has(it));
    if (!pool.length) pool = bank.filter((it) => !st.used.has(it) && Math.abs(it.lv - lv) <= 1);
    if (!pool.length) pool = bank.filter((it) => !st.used.has(it));
    const it = shuffle(pool)[0]; st.used.add(it); return it;
  };
  const next = () => {
    if (st.scored < cfg.n) return show(pick(st.lv), false);
    if (st.again.length) return show(st.again.shift(), true);
    end();
  };
  function show(item, repeat) {
    setBadge(item.lv); drawRow(); window.scrollTo(0, 0);
    ui.count.textContent = repeat ? '↻' : `${st.scored + 1}/${cfg.n}`;
    ui.body.innerHTML = `<p class="kicker">${repeat ? '↻ Tillbaka: den här missade du nyss (räknas inte)' : `Uppgift ${st.scored + 1} av ${cfg.n}`}${item.lv === 3 ? ' · <span class="klu">Kluring</span>' : ''}${R.tag ? R.tag(item) : ''}</p>
      <div class="task"></div>
      <p class="feedback" aria-live="polite"></p><div class="after"></div>
      <div class="hints"><button class="hintbtn" type="button">💡 Ledtråd 1 av 3</button><ol class="hintlist"></ol></div>`;
    const fb = ui.body.querySelector('.feedback'); const after = ui.body.querySelector('.after');
    const hb = ui.body.querySelector('.hintbtn'); const hl = ui.body.querySelector('.hintlist');
    const hs = R.hints(item); let hinted = 0; let missed = false; let solved = false;
    hb.addEventListener('click', () => {
      if (hinted >= 3 || solved) return;
      const li = document.createElement('li'); li.innerHTML = `<b>${['Knuff', 'Metod', 'Ett steg på vägen'][hinted]}:</b> ${hs[hinted]}`; hl.append(li);
      hinted++; sk('hint'); hb.textContent = hinted < 3 ? `💡 Ledtråd ${hinted + 1} av 3` : 'Inga fler ledtrådar'; hb.disabled = hinted >= 3;
    });
    const api = {
      say(ok, html) { feedback(fb, ok, `${ok ? '✔' : '✘'} ${html}`); if (!ok) missed = true; },
      note(html) { fb.className = 'feedback'; fb.innerHTML = html; },
      solved(first) {
        if (solved) return; solved = true; hb.disabled = true;
        const clean = first && !missed; let msg = '';
        if (!repeat) {
          st.scored++;
          if (clean) {
            st.got += hinted ? 1 : 2; st.clean++; st.miss = 0; st.inRow++;
            if (st.inRow >= 4 && !mastered[id]) { mastered[id] = true; store.set('mastered', mastered); msg += '<p class="up">✔ Fyra rätt i rad – stationen är klar! Fortsätt gärna.</p>'; }
            if (st.clean >= 2 && st.lv < 3) { st.lv++; st.clean = 0; st.top = Math.max(st.top, st.lv); msg += `<p class="up">⬆ Nivå upp: ${LV[st.lv][0]} (${LV[st.lv][1]}).</p>`; }
          } else {
            st.miss++; st.clean = 0; st.inRow = 0; st.again.push(item);
            msg += '<p class="fine">Den här kommer tillbaka i slutet av omgången.</p>';
            if (st.miss >= 2 && st.lv > 1) { st.lv--; st.miss = 0; msg += `<p class="down">Vi tar ett steg ner till ${LV[st.lv][0]} – du klättrar snart igen.</p>`; }
          }
        }
        drawRow();
        const stars = repeat ? '' : clean ? (hinted ? '⭐ +1 (med ledtråd)' : '⭐⭐ +2 – utan ledtråd!') : '';
        after.innerHTML = `<div class="why"><b>Därför:</b> ${item.why}</div>${stars ? `<p class="gain">${stars}</p>` : ''}${msg}<button class="primary nextbtn" type="button">${st.scored < cfg.n || st.again.length ? 'Nästa' : 'Se resultatet'}</button>`;
        after.querySelector('.nextbtn').addEventListener('click', next);
        after.querySelector('.nextbtn').scrollIntoView?.({ block: 'nearest', behavior: 'smooth' });
      },
    };
    R.render(ui.body.querySelector('.task'), item, api);
  }
  function end() {
    ui.count.textContent = ''; ui.badge.textContent = `Högsta nivå: ${LV[st.top][0]}`; ui.badge.classList.toggle('kluring', st.top === 3);
    if (st.top > (reach[id] || 0)) { reach[id] = st.top; store.set('reach', reach); } showReach();
    ui.body.innerHTML = '<div class="result"></div>';
    const el = ui.body.querySelector('.result'); const max = cfg.n * 2;
    finish(id, st.got, max, el, `stjärnor. Högsta nivå: <b>${LV[st.top][0]}</b> (${LV[st.top][1]}).${st.got === max ? ' Allt utan ledtråd – full pott! 🏆' : ''}`);
    const extra = document.createElement('div');
    extra.innerHTML = `<p class="can">${cfg.can}</p><p class="disc">💬 ${cfg.disc}</p>`;
    el.append(extra);
  }
  next();
}

// ---------- shared pieces ----------
function sentences(box, list, cls = '') {
  box.innerHTML = `<div class="passage ${cls}">${list.map((s, i) => `<button type="button" class="sent" data-i="${i}" disabled>${esc(s)}</button>`).join('')}</div>`;
  return [...box.querySelectorAll('.sent')];
}
function mc(box, answers, onRight, onWrong) {
  choices(box, answers.map(esc), onRight, (/* wrong */) => onWrong());
  // remember which answer was pressed for the explanation of that mistake
  box.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => { box.dataset.last = b.textContent; }, true));
}
function markWords(text, words) {
  let html = esc(text);
  for (const w of words) { const e = esc(w); const i = html.indexOf(e); if (i >= 0) html = html.slice(0, i) + `<mark>${e}</mark>` + html.slice(i + e.length); }
  return html;
}

// ---------- the renderers ----------
const RENDER = {
  led: {
    bank: () => LED,
    hints: (it) => [it.h[0], STATIONS.led.method, it.h[1]],
    render(box, it, api) {
      box.innerHTML = '<div class="p"></div><p class="question"></p><div class="choices"></div>';
      const sents = sentences(box.querySelector('.p'), it.t); box.querySelector('.question').textContent = it.q;
      let first = true;
      mc(box.querySelector('.choices'), it.a, (f) => {
        first = f; api.say(true, 'Rätt slutsats! Bevisa den nu: <b>tryck på en mening</b> i texten som stöder den.');
        box.querySelector('.choices').classList.add('locked');
        let wrongTap = false;
        sents.forEach((b) => { b.disabled = false; b.classList.add('tappable'); b.onclick = () => {
          const i = +b.dataset.i;
          if (it.ev.includes(i)) {
            b.classList.add('proof'); sents.forEach((x) => { x.disabled = true; if (it.ev.includes(+x.dataset.i) && x !== b) x.classList.add('alsoproof'); });
            api.say(true, `Bevisat! ${it.ev.length > 1 ? 'De streckade meningarna är också bevis.' : ''}`); api.solved(first && !wrongTap);
          } else { wrongTap = true; b.classList.add('weak'); b.disabled = true; api.say(false, `${it.no?.[i] || 'Meningen stämmer – men bevisar inte slutsatsen.'} Prova en annan.`); }
        }; });
      }, () => api.say(false, `${q(box.querySelector('.choices').dataset.last || '')} – vilken mening i texten skulle stödja det? Hittar du ingen, prova ett annat svar.`));
    },
    quiz: (it) => ({ lv: it.lv, html: `<blockquote>${it.t.map(esc).join(' ')}</blockquote>${esc(it.q)}`, a: it.a, why: it.why, h: it.h, method: STATIONS.led.method, miss: 'vilken mening i texten skulle stödja det?' }),
  },
  ton: {
    bank: () => TON,
    hints: (it) => [`Läs texten och fråga: vad tycker skribenten om <i>${esc(it.about)}</i>? Leta efter ord med en känsla i.`, STATIONS.ton.method,
      it.w.length ? `Laddade ord: ${it.w.map(q).join(', ')}.` : 'Här finns inga laddade ord alls – bara fakta och siffror.'],
    render(box, it, api) {
      box.innerHTML = `<div class="passage"><p class="ptext">${esc(it.x)}</p></div>
        <p class="question">Hur ser skribenten på <i>${esc(it.about)}</i>? Ställ in reglaget.</p>
        <div class="scale"><input type="range" min="-3" max="3" step="1" value="0" aria-label="Skribentens attityd, från mycket negativ till mycket positiv">
          <div class="scale-labels" aria-hidden="true"><span>− negativ</span><span>neutral</span><span>positiv +</span></div><p class="scale-out">neutral</p></div>
        <button class="primary check" type="button">Kolla attityden</button><div class="step2"></div>`;
      const r = box.querySelector('input'); const out = box.querySelector('.scale-out');
      // the slider starts somewhere that is not already the answer
      r.value = String(shuffle([-3, -2, -1, 0, 1, 2, 3].filter((v) => Math.abs(v - it.att) > 1))[0]); out.textContent = ATT[r.value];
      r.addEventListener('input', () => { out.textContent = ATT[r.value]; });
      let first = true;
      box.querySelector('.check').addEventListener('click', () => {
        const v = +r.value; const d = v - it.att;
        if (Math.abs(d) > 1) { first = false; api.say(false, `Inte "${ATT[v]}". Skribenten låter ${d > 0 ? 'mer negativ' : 'mer positiv'} än så – ${it.w.length ? 'titta på orden' : 'finns det ens några värdeord?'}`); return; }
        r.disabled = true; box.querySelector('.check').hidden = true;
        box.querySelector('.ptext').innerHTML = markWords(it.x, it.w);
        api.say(true, `${Math.abs(d) === 0 ? 'Mitt i prick' : 'Nära nog'}: skribenten är <b>${ATT[it.att]}</b>.${it.w.length ? ' De markerade orden visar det.' : ''} Vilket ord beskriver tonen bäst?`);
        const s2 = box.querySelector('.step2'); s2.innerHTML = '<p class="question">Which word best describes the tone?</p><div class="choices"></div>';
        mc(s2.querySelector('.choices'), it.a, (f) => { api.say(true, `Rätt: ${q(it.a[0])}.`); api.solved(first && f); },
          () => api.say(false, `${q(s2.querySelector('.choices').dataset.last || '')} passar inte riktigt – läs de markerade orden igen, och särskilt sista meningen.`));
      });
    },
    quiz: (it) => ({ lv: it.lv, html: `<blockquote>${esc(it.x)}</blockquote>Which word best describes the tone?`, a: it.a, why: it.why,
      h: ['Vad tycker skribenten – och hur säger hen det?', it.w.length ? `Laddade ord: ${it.w.map(q).join(', ')}.` : 'Inga laddade ord alls.'], method: STATIONS.ton.method, miss: 'läs de laddade orden och sista meningen igen.' }),
  },
  iro: {
    bank: () => IRO,
    hints: (it) => ['Läs situationen först. Stämmer orden med det som faktiskt händer? Och vem vet vad?',
      BINS[it.lv].map((k) => `<b>${KIND[k]}</b> – ${KIND_DEF[k]}`).join(' '), `Vad menas egentligen? "${esc(it.m)}"`],
    render(box, it, api) {
      const bins = BINS[it.lv];
      box.innerHTML = `<div class="scene" tabindex="-1"><p class="ctx">${esc(it.c)}</p>${it.l ? `<p class="line">“${esc(it.l)}”</p>` : ''}<span class="grip" aria-hidden="true">⠿ dra</span></div>
        <p class="question">Vad är det här? Dra kortet till rätt låda – eller tryck på lådan.</p>
        <div class="bins b${bins.length}">${bins.map((k) => `<button type="button" class="bin" data-k="${k}"><b>${KIND[k]}</b><small>${KIND_DEF[k]}</small></button>`).join('')}</div>`;
      const scene = box.querySelector('.scene'); let first = true; let done = false;
      const answer = (k, bin) => {
        if (done) return;
        if (k === it.k) { done = true; bin.classList.add('right'); scene.classList.add('placed'); api.say(true, `${KIND[k]}. Egentligen: "${esc(it.m)}"`); api.solved(first); box.querySelectorAll('.bin').forEach((b) => { b.disabled = true; }); return; }
        first = false; bin.classList.add('wrong');
        const why = k === 'lit' ? 'Stämmer orden verkligen med situationen? Läs den igen.'
          : (k === 'ver' && it.k === 'dra') ? 'Menar personen själv motsatsen? Nej – hen menar det. Vem vet mer än personen?'
            : (k === 'dra' && it.k === 'ver') ? 'Här vet talaren själv att orden är tvärtom – då är det inte dramatisk ironi.'
              : `${KIND[k]} betyder att ${KIND_DEF[k]} Stämmer det här?`;
        api.say(false, `Inte ${KIND[k].toLowerCase()}. ${why}`);
      };
      box.querySelectorAll('.bin').forEach((b) => b.addEventListener('click', () => answer(b.dataset.k, b)));
      // drag the card with a finger or a mouse: pointer events
      let sx = 0; let sy = 0; let dragging = false;
      scene.addEventListener('pointerdown', (e) => { if (done) return; dragging = true; sx = e.clientX; sy = e.clientY; scene.setPointerCapture(e.pointerId); scene.classList.add('drag'); });
      scene.addEventListener('pointermove', (e) => {
        if (!dragging) return; scene.style.transform = `translate(${e.clientX - sx}px, ${e.clientY - sy}px) rotate(${(e.clientX - sx) / 40}deg)`;
        const over = binAt(e.clientX, e.clientY); box.querySelectorAll('.bin').forEach((b) => b.classList.toggle('over', b === over));
      });
      const drop = (e) => {
        if (!dragging) return; dragging = false; scene.classList.remove('drag'); scene.style.transform = '';
        const b = binAt(e.clientX, e.clientY); box.querySelectorAll('.bin').forEach((x) => x.classList.remove('over'));
        if (b && !b.disabled) answer(b.dataset.k, b);
      };
      scene.addEventListener('pointerup', drop); scene.addEventListener('pointercancel', drop);
      function binAt(x, y) { return [...box.querySelectorAll('.bin')].find((b) => { const r = b.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; }); }
    },
    quiz: (it) => ({ lv: it.lv, html: `<blockquote>${esc(it.c)}${it.l ? ` <b>“${esc(it.l)}”</b>` : ''}</blockquote>Vad är det här?`, a: [KIND[it.k], ...BINS[it.lv].filter((k) => k !== it.k).map((k) => KIND[k])],
      why: `Egentligen: "${esc(it.m)}" ${it.why}`, h: ['Stämmer orden med situationen? Vem vet vad?', `Vad menas egentligen? "${esc(it.m)}"`], method: BINS[it.lv].map((k) => `<b>${KIND[k]}</b> – ${KIND_DEF[k]}`).join(' '), miss: 'jämför orden med situationen igen.' }),
  },
  ber: {
    bank: () => BER,
    tag: (it) => (it.need > 1 ? ' · <span class="utm">Utmaning: flera vägar</span>' : ''),
    hints: (it) => [`Berättaren påstår: "${esc(it.t[0])}" Vilka detaljer passar inte ihop med det?`, STATIONS.ber.method, `Börja här: "${esc(it.t[it.ev[0]])}"`],
    render(box, it, api) {
      box.innerHTML = `<p class="instr">${it.need > 1 ? `Hitta <b>${it.need} bevis</b> för att berättaren inte berättar hela sanningen – det finns ${it.ev.length}, så du kan välja väg.` : 'Hitta <b>ett bevis</b> för att berättaren inte berättar hela sanningen.'}</p>
        <div class="p"></div><p class="found" aria-live="polite"></p><div class="step2"></div>`;
      const sents = sentences(box.querySelector('.p'), it.t, 'narrator'); const found = box.querySelector('.found');
      let n = 0; let wrongTap = false;
      const count = () => { found.textContent = `Bevis: ${n} av ${it.need}`; }; count();
      sents.forEach((b) => { b.disabled = false; b.classList.add('tappable'); b.onclick = () => {
        const i = +b.dataset.i;
        if (it.ev.includes(i)) { b.classList.add('proof'); b.disabled = true; n++; count(); if (n < it.need) api.note(`✔ Ett bevis. Hitta ${it.need - n} till.`); }
        else { wrongTap = true; b.classList.add('weak'); b.disabled = true; api.say(false, `${it.no?.[i] || 'Den meningen motsäger inte berättaren.'} Leta vidare.`); }
        if (n >= it.need) {
          sents.forEach((x) => { x.disabled = true; if (it.ev.includes(+x.dataset.i) && !x.classList.contains('proof')) x.classList.add('alsoproof'); });
          api.say(true, `Bevisen räcker.${it.ev.length > n ? ' De streckade meningarna var andra vägar dit.' : ''} Vad är sanningen?`);
          const s2 = box.querySelector('.step2'); s2.innerHTML = `<p class="question">${esc(it.q)}</p><div class="choices"></div>`;
          let first = true;
          mc(s2.querySelector('.choices'), it.a, (f) => { api.say(true, `Rätt: ${q(it.a[0])}.`); api.solved(f && first && !wrongTap); },
            () => { first = false; api.say(false, `${q(s2.querySelector('.choices').dataset.last || '')} – är det vad berättaren vill att du ska tro? Gå tillbaka till bevisen.`); });
        }
      }; });
    },
    quiz: (it) => ({ lv: it.lv, html: `<blockquote>${it.t.map(esc).join(' ')}</blockquote>${esc(it.q)}`, a: it.a, why: it.why,
      h: [`Berättaren påstår: "${esc(it.t[0])}" Stämmer detaljerna?`, `Börja här: "${esc(it.t[it.ev[0]])}"`], method: STATIONS.ber.method, miss: 'är det vad berättaren vill att du ska tro? Lita på detaljerna.' }),
  },
  fak: {
    bank: () => FAK,
    hints: (it) => {
      const s = it.s.find((x) => x[1] === 'B') || it.s.find((x) => x[1] === 'Å');
      return ['Fråga för varje mening: kan man kontrollera det – räkna, mäta, slå upp? Och vad vill texten till sist att du ska göra?', STATIONS.fak.method,
        `"${esc(s[0])}" är <b>${FAKN[s[1]]}</b>: ${esc(s[2] || FAKD[s[1]])}`];
    },
    render(box, it, api) {
      const kinds = it.lv === 1 ? ['F', 'Å'] : ['F', 'Å', 'B'];
      box.innerHTML = `<p class="src">Källa: <i>${esc(it.src)}</i></p><p class="instr">Sortera varje mening: ${kinds.map((k) => `<b>${FAKN[k]}</b>`).join(', ')}.</p>
        <div class="sorts">${it.s.map((s, i) => `<div class="srow" data-i="${i}"><p class="stext">${esc(s[0])}</p><div class="seg" role="group" aria-label="Fakta eller åsikt">${kinds.map((k) => `<button type="button" data-k="${k}" aria-pressed="false">${FAKN[k]}</button>`).join('')}</div><p class="snote"></p></div>`).join('')}</div>
        <button class="primary check" type="button">Kolla</button><div class="step2"></div>`;
      const pickd = {}; let first = true;
      box.querySelectorAll('.srow').forEach((row) => row.querySelectorAll('.seg button').forEach((b) => b.addEventListener('click', () => {
        if (row.classList.contains('ok')) return;
        pickd[row.dataset.i] = b.dataset.k; row.querySelectorAll('.seg button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        row.classList.remove('no'); row.querySelector('.snote').textContent = '';
      })));
      box.querySelector('.check').addEventListener('click', () => {
        if (Object.keys(pickd).length < it.s.length) { api.note('Välj för varje mening först.'); return; }
        let wrong = 0;
        it.s.forEach((s, i) => {
          const row = box.querySelector(`.srow[data-i="${i}"]`);
          if (pickd[i] === s[1]) { row.classList.add('ok'); row.classList.remove('no'); row.querySelector('.snote').textContent = `✔ ${FAKN[s[1]]}`; row.querySelectorAll('.seg button').forEach((x) => { x.disabled = true; }); }
          else { wrong++; row.classList.add('no'); row.querySelector('.snote').textContent = `✘ Inte ${FAKN[pickd[i]].toLowerCase()}. ${pickd[i] === 'F' ? 'Går allt i meningen att kontrollera? Leta efter värdeord.' : pickd[i] === 'Å' ? 'Finns det en del som går att kontrollera?' : 'Finns det verkligen både en kontrollerbar kärna och värdeord?'}`; }
        });
        if (wrong) { first = false; api.say(false, `${wrong} ${wrong === 1 ? 'mening' : 'meningar'} hamnade fel – läs förklaringen, ändra och kolla igen.`); return; }
        box.querySelector('.check').hidden = true;
        it.s.forEach((s, i) => { if (s[2]) box.querySelector(`.srow[data-i="${i}"] .snote`).textContent = `✔ ${FAKN[s[1]]}: ${s[2]}`; });
        api.say(true, 'Allt rätt sorterat! Vad är textens huvudsyfte?');
        const s2 = box.querySelector('.step2'); s2.innerHTML = '<p class="question">What is the main purpose of this text?</p><div class="choices"></div>';
        mc(s2.querySelector('.choices'), it.a, (f) => { api.say(true, `Rätt: ${q(it.a[0])}.`); api.solved(first && f); },
          () => api.say(false, `${q(s2.querySelector('.choices').dataset.last || '')} – vad gör texten med läsaren? Titta på källan, värdeorden och sista meningen.`));
      });
    },
    quiz: (it) => ({ lv: it.lv, html: `<p class="src">Källa: <i>${esc(it.src)}</i></p><blockquote>${it.s.filter((s, i) => i !== it.qskip).map((s) => esc(s[0])).join(' ')}</blockquote>What is the main purpose of this text?`, a: it.a, why: it.why,
      h: ['Vem har skrivit texten, och var står den?', `Sista meningen: "${esc(it.s[it.s.length - 1][0])}"`], method: STATIONS.fak.method, miss: 'vad vill texten att läsaren ska göra? Titta på källan och sista meningen.' }),
  },
};
// the final test: tasks from every station as questions with choices
const QUIZ = ['led', 'ton', 'iro', 'ber', 'fak'].flatMap((k) => RENDER[k].bank().map((it) => ({ ...RENDER[k].quiz(it), from: STATIONS[k].title })));
RENDER.slut = {
  bank: () => QUIZ,
  tag: (it) => ` · <span class="from">${it.from}</span>`,
  hints: (it) => [it.h[0], it.method, it.h[1]],
  render(box, it, api) {
    box.innerHTML = `<div class="passage qz">${it.html}</div><div class="choices"></div>`;
    mc(box.querySelector('.choices'), it.a, (f) => { api.say(true, 'Rätt!'); api.solved(f); },
      () => api.say(false, `${q(box.querySelector('.choices').dataset.last || '')} – inte riktigt: ${it.miss}`));
  },
};

// ---------- Station 2's lab: the model before the question ----------
function lab(slot, ruleHtml) {
  let t = 0; let sel = [];
  slot.innerHTML = `<div class="card lab"><p class="kicker">Labbet – samma fakta, olika ord</p>
    <p class="labtext" aria-live="polite"></p>
    <svg class="gauge" viewBox="0 0 220 128" role="img" aria-label="Tonmätare">
      <path d="M20 112 A90 90 0 0 1 200 112" fill="none" stroke="#e3d9cc" stroke-width="22"/>
      <path d="M20 112 A90 90 0 0 1 65 34" fill="none" stroke="#d9826b" stroke-width="22"/>
      <path d="M155 34 A90 90 0 0 1 200 112" fill="none" stroke="#7fb59a" stroke-width="22"/>
      <text x="14" y="126" font-size="15" fill="#5b5146">−</text><text x="198" y="126" font-size="15" fill="#5b5146">+</text>
      <g class="needle"><path d="M110 112 L110 34" stroke="#2d3b5e" stroke-width="6" stroke-linecap="round"/></g><circle cx="110" cy="112" r="10" fill="#2d3b5e"/>
    </svg>
    <p class="gauge-out"></p>
    <div class="slots"></div>
    <p class="instr">Prova: gör beskrivningen så <b>positiv</b> som möjligt – sedan så <b>negativ</b> som möjligt.</p>
    <p class="question">Förutsäg: ändrades några <i>fakta</i> när du bytte ord?</p>
    <div class="row predict"><button type="button" class="secondary" data-p="yes">Ja, fakta ändrades</button><button type="button" class="secondary" data-p="no">Nej, bara attityden</button></div>
    <p class="feedback lab-fb" aria-live="polite"></p>
    <div class="row"><button type="button" class="ghost newtext">Ny text i labbet</button></div></div><div class="rule-slot"></div>`;
  const text = slot.querySelector('.labtext'); const slots = slot.querySelector('.slots'); const needle = slot.querySelector('.needle'); const out = slot.querySelector('.gauge-out');
  const draw = () => {
    const L = LAB[t];
    text.innerHTML = L.parts.map((p) => (typeof p === 'number' ? `<b class="slotword">${esc(L.slots[p][sel[p]][0])}</b>` : esc(p))).join('');
    const sum = sel.reduce((a, s, i) => a + L.slots[i][s][1], 0); const maxs = L.slots.length;
    needle.setAttribute('transform', `rotate(${(sum / maxs) * 80} 110 112)`);
    out.textContent = sum >= 3 ? 'Mycket positiv' : sum >= 1 ? 'Positiv' : sum === 0 ? 'Neutral' : sum >= -2 ? 'Negativ' : 'Mycket negativ';
    slots.innerHTML = L.slots.map((opts, i) => `<div class="slotrow" role="group" aria-label="Ord ${i + 1}">${opts.map((o, j) => `<button type="button" class="chip" data-s="${i}" data-j="${j}" aria-pressed="${sel[i] === j}">${sel[i] === j ? '✓ ' : ''}${esc(o[0])}</button>`).join('')}</div>`).join('');
    slots.querySelectorAll('.chip').forEach((c) => c.addEventListener('click', () => { sel[+c.dataset.s] = +c.dataset.j; G.tone(440 + 60 * (2 - +c.dataset.j), 0.08, 0.1); draw(); }));
  };
  const load = (k) => { t = k; sel = LAB[t].slots.map(() => 1); draw(); };
  slot.querySelector('.newtext').addEventListener('click', () => load((t + 1) % LAB.length));
  slot.querySelectorAll('.predict button').forEach((b) => b.addEventListener('click', () => {
    const fb = slot.querySelector('.lab-fb');
    feedback(fb, b.dataset.p === 'no', b.dataset.p === 'no' ? '✔ Precis. Mannen, pengarna och hunden är desamma – bara orden har olika <i>stilvärde</i> (connotation). Det är så skribenter styr din känsla.'
      : '✘ Titta igen: är mannen tunnare för att han är "skinny" i stället för "slim"? Fakta är desamma – det är bara laddningen som ändras.');
    slot.querySelector('.rule-slot').innerHTML = ruleHtml;
  }));
  load(0);
}
