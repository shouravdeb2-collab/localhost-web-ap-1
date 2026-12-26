const KEY = "eng15-v1";
const PASS = 60; // পরের দিন খুলতে কুইজে ন্যূনতম শতাংশ
const view = document.getElementById("view");
const framed = window.self !== window.top;

const fresh = () => ({ scores: {}, favs: [], dates: [], slow: false, unlock: false,
  theme: matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light" });
let S = fresh();
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const applyTheme = () => document.documentElement.dataset.theme = S.theme;

const bn = n => String(n).replace(/\d/g, d => "০১২৩৪৫৬৭৮৯"[d]);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const passed = i => (S.scores[i] ?? -1) >= PASS;
const isOpen = i => S.unlock || i === 0 || passed(i - 1);
const doneCount = () => LESSONS.filter((_, i) => passed(i)).length;
const learnedWords = () => LESSONS.reduce((n, l, i) => n + (passed(i) ? l.words.length : 0), 0);

const dayKey = d => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
function streak() {
  const d = new Date();
  if (!S.dates.includes(dayKey(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (S.dates.includes(dayKey(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

let toastTimer;
function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 3000);
}

/* ---------- উচ্চারণ (Text to speech) ---------- */
function speak(text, btn) {
  if (!("speechSynthesis" in window)) return toast("এই ব্রাউজারে উচ্চারণ শোনা যায় না। Chrome ব্যবহার করুন।");
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = S.slow ? 0.6 : 0.9;
  const voice = speechSynthesis.getVoices().find(v => v.lang.replace("_", "-").startsWith("en"));
  if (voice) u.voice = voice;
  u.onstart = () => btn?.classList.add("on");
  u.onend = () => btn?.classList.remove("on");
  u.onerror = e => { btn?.classList.remove("on"); if (!["interrupted", "canceled"].includes(e.error)) toast("উচ্চারণ চালানো গেল না।"); };
  speechSynthesis.speak(u);
}

/* ---------- বলার অনুশীলন (যেখানে ব্রাউজার সমর্থন করে) ---------- */
const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const canListen = !!Recognition && !framed && location.protocol !== "file:";
const clean = s => s.toLowerCase().replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim();
function listen(target, btn) {
  const r = new Recognition();
  r.lang = "en-US";
  r.maxAlternatives = 3;
  btn.classList.add("on");
  r.onresult = e => {
    const heard = [...e.results[0]].map(a => a.transcript);
    toast(heard.some(h => clean(h) === clean(target)) ? "🎉 চমৎকার! সঠিক হয়েছে।" : `শোনা গেছে: “${heard[0]}”। আবার চেষ্টা করুন।`);
  };
  r.onerror = () => toast("শোনা যায়নি। মাইক্রোফোনের অনুমতি ও ইন্টারনেট দেখুন।");
  r.onend = () => btn.classList.remove("on");
  r.start();
}

const sayBtn = t => `<button class="say" data-say="${esc(t)}" aria-label="${esc(t)} শুনুন">🔊</button>`;
const micBtn = t => canListen ? `<button class="say" data-mic="${esc(t)}" aria-label="${esc(t)} বলে অনুশীলন করুন">🎤</button>` : "";

function wordCard([en, mean, pron]) {
  const fav = S.favs.includes(en);
  return `<div class="card row">
    <div class="tx"><div class="en" lang="en">${esc(en)}</div><div>${esc(mean)}</div><div class="muted">উচ্চারণ: ${esc(pron)}</div></div>
    <button class="fav ${fav ? "on" : ""}" data-fav="${esc(en)}" aria-pressed="${fav}" aria-label="প্রিয় শব্দ">${fav ? "★" : "☆"}</button>
    ${micBtn(en)}${sayBtn(en)}</div>`;
}
const sentenceCard = ([en, mean]) => `<div class="card row"><div class="tx"><div class="en" lang="en">${esc(en)}</div><div>${esc(mean)}</div></div>${micBtn(en)}${sayBtn(en)}</div>`;

/* ---------- হোম ---------- */
function home() {
  const done = doneCount(), pct = Math.round(done / LESSONS.length * 100);
  let next = LESSONS.findIndex((_, i) => !passed(i));
  const allDone = next < 0;
  view.innerHTML = `
    <p class="muted">আসসালামু আলাইকুম / নমস্কার 👋</p>
    <h1>১৫ দিনে ইংরেজি শিখুন</h1>
    <section class="hero">
      <div class="ring" style="--p:${pct}"><b>${bn(pct)}%</b></div>
      <div>${allDone
        ? `<strong>অভিনন্দন! 🏆</strong><p>আপনি ১৫ দিনের কোর্স শেষ করেছেন।</p><a href="#words">শব্দ ঝালাই করুন</a>`
        : `<strong>দিন ${bn(next + 1)}: ${esc(LESSONS[next].title)}</strong><p>${esc(LESSONS[next].goal)}</p><a href="#day-${next + 1}">${done ? "চালিয়ে যান" : "শুরু করুন"} →</a>`}
      </div>
    </section>
    <div class="stats">
      <div class="card"><b>${bn(done)}/১৫</b><span class="muted">দিন শেষ</span></div>
      <div class="card"><b>🔥 ${bn(streak())}</b><span class="muted">টানা দিন</span></div>
      <div class="card"><b>${bn(learnedWords())}</b><span class="muted">শব্দ শিখেছেন</span></div>
    </div>
    <h2>আপনার ১৫ দিনের পথ</h2>
    ${LESSONS.map((l, i) => {
      const open = isOpen(i), ok = passed(i);
      return `<a class="card day ${ok ? "done" : ""} ${open ? "" : "locked"}" href="#day-${i + 1}" ${open ? "" : 'aria-disabled="true" data-locked'}>
        <span class="ic">${open ? l.icon : "🔒"}</span>
        <span class="tx"><span class="muted">দিন ${bn(i + 1)}</span><h3>${esc(l.title)}</h3><span class="muted">${esc(l.goal)}</span></span>
        ${ok ? `<span class="badge">✓ ${bn(S.scores[i])}%</span>` : ""}</a>`;
    }).join("")}`;
}

/* ---------- দিনের পাঠ ও কুইজ ---------- */
let tab = "words", quiz = null, current = -1;

function makeQuiz(i) {
  const l = LESSONS[i];
  const options = (answer, pool) => shuffle([answer, ...shuffle(pool.filter(x => x !== answer)).slice(0, 3)]);
  const w = shuffle(l.words);
  const q = [
    ...w.slice(0, 3).map(x => ({ q: `“${x[0]}” এর অর্থ কী?`, a: x[1], o: options(x[1], l.words.map(y => y[1])), say: x[0] })),
    ...w.slice(3, 6).map(x => ({ q: `“${x[1]}” ইংরেজিতে কী?`, a: x[0], o: options(x[0], l.words.map(y => y[0])) })),
    ...shuffle(l.sentences).slice(0, 2).map(x => ({ q: `“${x[1]}” — সঠিক বাক্য কোনটি?`, a: x[0], o: options(x[0], l.sentences.map(y => y[0])) })),
    ...l.drills.map(([text, a, ...wrong]) => ({ q: text, a, o: shuffle([a, ...wrong]) }))
  ];
  return { list: shuffle(q), n: 0, right: 0, picked: null };
}

function quizHTML(i) {
  if (!quiz) return `<div class="card center"><div class="big">📝</div><h3>দিন ${bn(i + 1)} এর কুইজ</h3>
    <p class="muted">১০টি প্রশ্ন। পরের দিন খুলতে অন্তত ${bn(PASS)}% পেতে হবে।</p>
    ${S.scores[i] != null ? `<p>আপনার সেরা ফল: <b>${bn(S.scores[i])}%</b></p>` : ""}
    <button class="btn" data-act="start">কুইজ শুরু করুন</button></div>`;
  const { list, n, right, picked } = quiz;
  if (n >= list.length) {
    const pct = Math.round(right / list.length * 100), ok = pct >= PASS, last = i === LESSONS.length - 1;
    return `<div class="card center"><div class="big">${ok ? (last ? "🏆" : "🎉") : "💪"}</div>
      <h2>${bn(list.length)}টির মধ্যে ${bn(right)}টি সঠিক (${bn(pct)}%)</h2>
      <p>${ok ? (last ? "অসাধারণ! আজকের পাঠ সফলভাবে শেষ।" : "দারুণ! পরের দিনের পাঠ খুলে গেছে।") : "আরেকবার পড়ে আবার চেষ্টা করুন। আপনি পারবেন!"}</p>
      ${ok && !last ? `<a class="btn" href="#day-${i + 2}">দিন ${bn(i + 2)} শুরু করুন →</a>` : ""}
      <button class="btn ghost" data-act="start">আবার কুইজ দিন</button>
      <a class="btn ghost" href="#home">হোমে ফিরুন</a></div>`;
  }
  const c = list[n];
  return `<div class="muted">প্রশ্ন ${bn(n + 1)} / ${bn(list.length)}</div>
    <div class="bar"><i style="width:${n / list.length * 100}%"></i></div>
    <div class="card row"><div class="tx en">${esc(c.q)}</div>${c.say ? sayBtn(c.say) : ""}</div>
    ${c.o.map((o, k) => `<button class="opt ${picked == null ? "" : o === c.a ? "right" : k === picked ? "wrong" : ""}" data-opt="${k}" ${picked == null ? "" : "disabled"}>${esc(o)}</button>`).join("")}
    ${picked == null ? "" : `<p class="center" role="status">${c.o[picked] === c.a ? "✅ সঠিক উত্তর!" : `❌ সঠিক উত্তর: <b>${esc(c.a)}</b>`}</p>
      <button class="btn" data-act="next">${n + 1 === list.length ? "ফলাফল দেখুন" : "পরের প্রশ্ন →"}</button>`}`;
}

function lesson(i) {
  const l = LESSONS[i];
  const tabs = [["words", "শব্দ"], ["sentences", "বাক্য"], ["tip", "নিয়ম"], ["quiz", "কুইজ"]];
  let body;
  if (tab === "words") body = l.words.map(wordCard).join("") + `<button class="btn" data-tab="sentences">এবার বাক্য শিখুন →</button>`;
  else if (tab === "sentences") body = l.sentences.map(sentenceCard).join("") + `<button class="btn" data-tab="tip">এবার নিয়ম জানুন →</button>`;
  else if (tab === "tip") body = `<div class="card"><h3>💡 ${esc(l.tip.title)}</h3><p>${esc(l.tip.body)}</p></div>${l.tip.examples.map(sentenceCard).join("")}<button class="btn" data-tab="quiz">কুইজ দিন →</button>`;
  else body = quizHTML(i);
  view.innerHTML = `
    <div class="top"><a class="back" href="#home" aria-label="ফিরে যান">←</a>
      <div><div class="muted">দিন ${bn(i + 1)}</div><h1>${l.icon} ${esc(l.title)}</h1></div></div>
    <div class="tabs">${tabs.map(([k, t]) => `<button class="${tab === k ? "on" : ""}" data-tab="${k}" aria-pressed="${tab === k}">${t}</button>`).join("")}</div>
    ${body}`;
}

function finishQuiz() {
  const pct = Math.round(quiz.right / quiz.list.length * 100);
  S.scores[current] = Math.max(S.scores[current] ?? 0, pct);
  const today = dayKey(new Date());
  if (!S.dates.includes(today)) S.dates.push(today);
  save();
}

/* ---------- শব্দভাণ্ডার ---------- */
let search = "", onlyFav = false;
function wordList() {
  const q = search.trim().toLowerCase();
  const found = LESSONS.flatMap(l => l.words)
    .filter(w => (!onlyFav || S.favs.includes(w[0])) && (!q || w.join(" ").toLowerCase().includes(q)));
  return found.map(wordCard).join("") || `<p class="card center muted">${onlyFav && !q ? "শব্দের পাশে ☆ চাপলে সেটি এখানে জমা হবে।" : "কোনো শব্দ পাওয়া যায়নি।"}</p>`;
}
function words() {
  view.innerHTML = `<h1>📚 শব্দভাণ্ডার</h1>
    <input class="search" id="search" type="search" placeholder="বাংলা বা ইংরেজিতে খুঁজুন" aria-label="শব্দ খুঁজুন" value="${esc(search)}">
    <div class="chips"><button class="${onlyFav ? "" : "on"}" data-filter="all">সব শব্দ</button><button class="${onlyFav ? "on" : ""}" data-filter="fav">★ প্রিয়</button></div>
    <div id="list">${wordList()}</div>`;
}

/* ---------- অগ্রগতি ও সেটিংস ---------- */
let confirmReset = false;
function me() {
  const tried = Object.values(S.scores);
  const avg = tried.length ? Math.round(tried.reduce((a, b) => a + b, 0) / tried.length) : 0;
  const check = (key, label, on) => `<label class="setting"><span>${label}</span><input type="checkbox" data-set="${key}" ${on ? "checked" : ""}></label>`;
  view.innerHTML = `<h1>📈 আপনার অগ্রগতি</h1>
    <div class="stats">
      <div class="card"><b>${bn(doneCount())}/১৫</b><span class="muted">দিন শেষ</span></div>
      <div class="card"><b>🔥 ${bn(streak())}</b><span class="muted">টানা দিন</span></div>
      <div class="card"><b>${bn(avg)}%</b><span class="muted">গড় নম্বর</span></div>
    </div>
    <h2>সেটিংস</h2>
    <div class="card">
      ${check("theme", "🌙 ডার্ক মোড", S.theme === "dark")}
      ${check("slow", "🐢 ধীরে উচ্চারণ", S.slow)}
      ${check("unlock", "🔓 সব দিন খোলা রাখুন", S.unlock)}
    </div>
    <p class="muted">আপনার অগ্রগতি শুধু এই ডিভাইসেই জমা থাকে।</p>
    <a class="btn ghost" href="privacy.html">🔒 গোপনীয়তা নীতি (Privacy Policy)</a>
    <button class="btn danger" data-act="reset">${confirmReset ? "নিশ্চিত? আবার চাপলে সব মুছে যাবে" : "অগ্রগতি মুছে নতুন করে শুরু করুন"}</button>`;
}

/* ---------- রাউটিং ও ইভেন্ট ---------- */
function render() {
  const hash = location.hash.slice(1) || "home";
  const m = hash.match(/^day-(\d+)$/);
  const i = m ? Number(m[1]) - 1 : -1;
  let route = hash;
  if (m && LESSONS[i] && isOpen(i)) {
    if (current !== i) { current = i; tab = "words"; quiz = null; }
    lesson(i);
  } else {
    current = -1; quiz = null;
    route = ["words", "me"].includes(hash) ? hash : "home";
    ({ home, words, me })[route]();
  }
  document.getElementById("nav").querySelectorAll("a").forEach(a => a.classList.toggle("on", a.dataset.tab === (current < 0 ? route : "home")));
}

view.addEventListener("click", e => {
  if (e.target.closest("[data-locked]")) { e.preventDefault(); return toast("আগের দিনের কুইজে পাস করলে এটি খুলবে।"); }
  const el = e.target.closest("button");
  if (!el) return;
  const d = el.dataset;
  if (d.say != null) return speak(d.say, el);
  if (d.mic != null) return listen(d.mic, el);
  if (d.fav != null) {
    S.favs = S.favs.includes(d.fav) ? S.favs.filter(x => x !== d.fav) : [...S.favs, d.fav];
    save();
  } else if (d.tab) { tab = d.tab; scrollTo(0, 0); }
  else if (d.filter) onlyFav = d.filter === "fav";
  else if (d.opt != null) {
    quiz.picked = Number(d.opt);
    const c = quiz.list[quiz.n];
    if (c.o[quiz.picked] === c.a) quiz.right++;
  } else if (d.act === "start") quiz = makeQuiz(current);
  else if (d.act === "next") {
    quiz.n++; quiz.picked = null;
    if (quiz.n === quiz.list.length) finishQuiz();
    scrollTo(0, 0);
  } else if (d.act === "reset") {
    if (confirmReset) { S = { ...fresh(), theme: S.theme }; save(); toast("অগ্রগতি মুছে ফেলা হয়েছে।"); }
    confirmReset = !confirmReset;
  }
  render();
});

view.addEventListener("input", e => {
  if (e.target.id === "search") { search = e.target.value; document.getElementById("list").innerHTML = wordList(); }
});
view.addEventListener("change", e => {
  const k = e.target.dataset.set;
  if (!k) return;
  if (k === "theme") { S.theme = e.target.checked ? "dark" : "light"; applyTheme(); }
  else S[k] = e.target.checked;
  save();
});

addEventListener("hashchange", () => { confirmReset = false; render(); scrollTo(0, 0); });
applyTheme();
render();

if ("serviceWorker" in navigator && !framed && location.protocol.startsWith("http"))
  navigator.serviceWorker.register("sw.js").catch(() => {});
