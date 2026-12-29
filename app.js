const SURAHS = [
  {
    id: 1,
    name: "سورة الفاتحة",
    audio: "https://server8.mp3quran.net/afs/001.mp3",
    ayahs: [
      { n: 1, ar: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", tf: "أبدأ قراءتي مستعيناً بالله الموصوف بالرحمة الواسعة والرحمة الواصلة لخلقه." },
      { n: 2, ar: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", tf: "الثناء الكامل لله وحده مالك الخلق ومدبّر أمورهم ومربيهم بنعمه." },
      { n: 5, ar: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", tf: "نخصّك وحدك بالعبادة ونطلب منك وحدك العون والتوفيق في كل أمورنا." }
    ]
  },
  {
    id: 112,
    name: "سورة الإخلاص",
    audio: "https://server8.mp3quran.net/afs/112.mp3",
    ayahs: [
      { n: 1, ar: "قُلْ هُوَ اللَّهُ أَحَدٌ", tf: "قل أيها النبي: الله هو الواحد الأحد المتفرد بالكمال والألوهية لا شريك له." },
      { n: 2, ar: "اللَّهُ الصَّمَدُ", tf: "السيد الكامل الذي تقصده الخلائق في جميع حوائجها وهو غني عن كل ما سواه." }
    ]
  }
];

const AZKAR = {
  morning: [
    { text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ.", count: "مرة واحدة" },
    { text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ.", count: "3 مرات" }
  ],
  evening: [
    { text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ.", count: "مرة واحدة" },
    { text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.", count: "3 مرات" }
  ]
};

const BOOKS = [
  { title: "زاد المعاد (مختصر)", cat: "سيرة", summary: "فصول مختارة في هدي النبي ﷺ في العبادة والأخلاق." },
  { title: "تيسير الكريم الرحمن", cat: "عقيدة", summary: "مدخل ميسر لفهم معاني القرآن وأسماء الله الحسنى." },
  { title: "الداء والدواء (مختصر)", cat: "رقائق", summary: "تزكية النفس وإصلاح القلب بالذكر والدعاء." }
];

const PRAYERS = {
  cairo: [["الفجر", "05:18 ص"], ["الشروق", "06:48 ص"], ["الظهر", "11:57 م"], ["العصر", "02:49 م"], ["المغرب", "05:06 م"], ["العشاء", "06:28 م"]],
  riyadh: [["الفجر", "05:12 ص"], ["الشروق", "06:36 ص"], ["الظهر", "12:04 م"], ["العصر", "03:09 م"], ["المغرب", "05:31 م"], ["العشاء", "07:01 م"]],
  makkah: [["الفجر", "05:37 ص"], ["الشروق", "06:59 ص"], ["الظهر", "12:30 م"], ["العصر", "03:38 م"], ["المغرب", "06:00 م"], ["العشاء", "07:30 م"]]
};

const QUIZ = [
  { q: "ما هي السورة التي تُلقّب بـ «عروس القرآن»؟", options: ["سورة يس", "سورة الرحمن", "سورة الكهف", "سورة الملك"], ans: 1, exp: "لُقّبت سورة الرحمن بعروس القرآن لجمال أسلوبها." },
  { q: "من هو الصحابي الملقب بـ «أمين هذه الأمة»؟", options: ["أبو عبيدة بن الجراح", "عمر بن الخطاب", "عثمان بن عفان", "علي بن أبي طالب"], ans: 0, exp: "قال النبي ﷺ: «وإن أميننا أيتها الأمة أبو عبيدة بن الجراح»." },
  { q: "كم عدد أركان الإسلام؟", options: ["أربعة", "خمسة", "ستة", "سبعة"], ans: 1, exp: "أركان الإسلام خمسة." }
];

// الحالة المحفوظة
let tasbih = Number(localStorage.getItem("manar_tasbih") || 0);
let score = Number(localStorage.getItem("manar_score") || 0);
let saved = JSON.parse(localStorage.getItem("manar_saved") || "[]");

function syncKPIs() {
  document.getElementById("kpi-score").textContent = score;
  document.getElementById("kpi-tasbih").textContent = tasbih;
  document.getElementById("kpi-saved").textContent = saved.length;
  document.getElementById("tasbih-count").textContent = tasbih;
  document.getElementById("home-tasbih-count").textContent = tasbih;
  localStorage.setItem("manar_tasbih", tasbih);
  localStorage.setItem("manar_score", score);
  localStorage.setItem("manar_saved", JSON.stringify(saved));
}

// التنقل بين الصفحات
function openPage(pageId) {
  document.querySelectorAll(".page").forEach((p) => p.classList.toggle("active", p.id === `page-${pageId}`));
  document.querySelectorAll(".nav-link").forEach((b) => b.classList.toggle("active", b.dataset.page === pageId));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-page]").forEach((el) => el.addEventListener("click", () => openPage(el.dataset.page)));
document.querySelectorAll("[data-jump]").forEach((el) => el.addEventListener("click", () => openPage(el.dataset.jump)));

// الصفحة الرئيسية
const sampleAyah = SURAHS[0].ayahs[0];
document.getElementById("home-ayah-text").textContent = `${sampleAyah.ar} (${SURAHS[0].name})`;
document.getElementById("home-ayah-tafsir").textContent = sampleAyah.tf;
document.getElementById("home-quiz-preview").textContent = QUIZ[0].q;

document.getElementById("home-save-ayah").addEventListener("click", () => {
  const entry = `${SURAHS[0].name} — آية ${sampleAyah.n}: ${sampleAyah.ar}`;
  if (!saved.includes(entry)) saved.unshift(entry);
  syncKPIs();
  renderSaved();
});

// القرآن والتفسير
const surahSelect = document.getElementById("surah-select");
function renderSurah(id) {
  const s = SURAHS.find((x) => x.id === Number(id)) || SURAHS[0];
  document.getElementById("quran-audio").src = s.audio;
  document.getElementById("quran-ayahs").innerHTML = s.ayahs
    .map((a) => `<div class="ayah-row"><div class="ar">${a.ar} <small>(${a.n})</small></div><div class="tf">${a.tf}</div></div>`)
    .join("");
}
SURAHS.forEach((s) => {
  const opt = document.createElement("option");
  opt.value = s.id;
  opt.textContent = s.name;
  surahSelect.appendChild(opt);
});
surahSelect.addEventListener("change", (e) => renderSurah(e.target.value));
renderSurah(SURAHS[0].id);

function renderTafsir(query = "") {
  const all = SURAHS.flatMap((s) => s.ayahs.map((a) => ({ surah: s.name, ...a })));
  const q = query.trim();
  const filtered = q ? all.filter((x) => x.ar.includes(q) || x.tf.includes(q)) : all;
  document.getElementById("tafsir-results").innerHTML = filtered
    .map((x) => `<div class="item-box"><strong>${x.surah} — آية ${x.n}</strong><p style="margin:6px 0;font-size:1.15rem">${x.ar}</p><p class="muted">${x.tf}</p></div>`)
    .join("") || `<p class="muted">لا توجد نتائج مطابقة.</p>`;
}
document.getElementById("tafsir-search").addEventListener("input", (e) => renderTafsir(e.target.value));
renderTafsir();

// الأذكار والسبحة
function renderAzkar(type) {
  document.getElementById("azkar-list").innerHTML = AZKAR[type]
    .map((z) => `<div class="item-box"><p>${z.text}</p><small style="color:var(--gold);font-weight:700">${z.count}</small></div>`)
    .join("");
}
document.querySelectorAll("[data-zikr]").forEach((p) =>
  p.addEventListener("click", () => {
    document.querySelectorAll("[data-zikr]").forEach((x) => x.classList.remove("active"));
    p.classList.add("active");
    renderAzkar(p.dataset.zikr);
  })
);
renderAzkar("morning");

function bumpTasbih() { tasbih++; syncKPIs(); }
document.getElementById("tasbih-btn").addEventListener("click", bumpTasbih);
document.getElementById("home-tasbih-btn").addEventListener("click", bumpTasbih);
document.getElementById("tasbih-reset").addEventListener("click", () => { tasbih = 0; syncKPIs(); });
document.querySelectorAll("[data-phrase]").forEach((btn) =>
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-phrase]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("tasbih-phrase").textContent = btn.dataset.phrase;
    document.getElementById("home-tasbih-phrase").textContent = btn.dataset.phrase;
  })
);

// المسابقة
let qIdx = 0, timerId = null, timeLeft = 15, fiftyUsed = false;
function loadQuiz() {
  clearInterval(timerId);
  timeLeft = 15;
  document.getElementById("quiz-timer").textContent = `${timeLeft}s`;
  document.getElementById("quiz-exp").classList.add("hidden");
  document.getElementById("quiz-next").classList.add("hidden");
  document.getElementById("quiz-restart").classList.add("hidden");

  const item = QUIZ[qIdx];
  document.getElementById("quiz-progress").textContent = `${qIdx + 1} / ${QUIZ.length}`;
  document.getElementById("quiz-question").textContent = item.q;
  const opts = document.getElementById("quiz-options");
  opts.innerHTML = "";
  item.options.forEach((op, i) => {
    const btn = document.createElement("button");
    btn.className = "opt-btn";
    btn.textContent = op;
    btn.addEventListener("click", () => answerQuiz(i));
    opts.appendChild(btn);
  });

  timerId = setInterval(() => {
    timeLeft--;
    document.getElementById("quiz-timer").textContent = `${timeLeft}s`;
    if (timeLeft <= 0) answerQuiz(-1);
  }, 1000);
}

function answerQuiz(sel) {
  clearInterval(timerId);
  const item = QUIZ[qIdx];
  const btns = document.querySelectorAll("#quiz-options .opt-btn");
  btns.forEach((b, i) => {
    b.disabled = true;
    if (i === item.ans) b.classList.add("correct");
    if (i === sel && sel !== item.ans) b.classList.add("wrong");
  });
  if (sel === item.ans) { score += 10; syncKPIs(); }
  const exp = document.getElementById("quiz-exp");
  exp.textContent = item.exp;
  exp.classList.remove("hidden");
  if (qIdx < QUIZ.length - 1) document.getElementById("quiz-next").classList.remove("hidden");
  else document.getElementById("quiz-restart").classList.remove("hidden");
}

document.getElementById("quiz-fifty").addEventListener("click", () => {
  if (fiftyUsed) return;
  fiftyUsed = true;
  const item = QUIZ[qIdx];
  [...document.querySelectorAll("#quiz-options .opt-btn")]
    .filter((_, i) => i !== item.ans)
    .slice(0, 2)
    .forEach((b) => { b.disabled = true; b.style.opacity = ".3"; });
});
document.getElementById("quiz-next").addEventListener("click", () => { qIdx++; loadQuiz(); });
document.getElementById("quiz-restart").addEventListener("click", () => { qIdx = 0; fiftyUsed = false; loadQuiz(); });
loadQuiz();

// المكتبة
function renderBooks(cat = "all") {
  const list = cat === "all" ? BOOKS : BOOKS.filter((b) => b.cat === cat);
  const html = list.map((b) => `<div class="book-card"><span class="tag">${b.cat}</span><h4>${b.title}</h4><p>${b.summary}</p></div>`).join("");
  document.getElementById("library-grid").innerHTML = html;
  document.getElementById("home-books").innerHTML = BOOKS.map((b) => `<div class="book-card"><span class="tag">${b.cat}</span><h4>${b.title}</h4><p>${b.summary}</p></div>`).join("");
}
document.querySelectorAll("[data-book-cat]").forEach((p) =>
  p.addEventListener("click", () => {
    document.querySelectorAll("[data-book-cat]").forEach((x) => x.classList.remove("active"));
    p.classList.add("active");
    renderBooks(p.dataset.bookCat);
  })
);
renderBooks();

// مواقيت الصلاة
function renderPrayers(city = "cairo") {
  document.getElementById("prayer-times").innerHTML = PRAYERS[city]
    .map(([name, time]) => `<div class="prayer-row"><strong>${name}</strong><span>${time}</span></div>`)
    .join("");
}
document.getElementById("city-select").addEventListener("change", (e) => renderPrayers(e.target.value));
renderPrayers();

// المفضلة
function renderSaved() {
  document.getElementById("saved-list").innerHTML = saved.length
    ? saved.map((s) => `<div class="item-box">${s}</div>`).join("")
    : `<p class="muted">لا توجد عناصر محفوظة بعد.</p>`;
}
document.getElementById("clear-saved").addEventListener("click", () => { saved = []; syncKPIs(); renderSaved(); });
renderSaved();

// الأوفلاين و PWA
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").then(() => {
    document.getElementById("sw-status").textContent = "مفعل وجاهز للأوفلاين";
  }).catch(() => {
    document.getElementById("sw-status").textContent = "يتطلب تشغيل عبر HTTPS أو Local Server";
  });
}

document.getElementById("cache-pack-btn").addEventListener("click", async () => {
  if (!("caches" in window)) return;
  const cache = await caches.open("al-manar-portal-v1");
  await cache.addAll(["./", "./index.html", "./style.css", "./app.js", "./manifest.json"]);
  document.getElementById("offline-msg").textContent = "تم تحديث الحزمة بنجاح.";
});

document.getElementById("clear-cache-btn").addEventListener("click", async () => {
  if (!("caches" in window)) return;
  await caches.delete("al-manar-portal-v1");
  document.getElementById("offline-msg").textContent = "تم مسح الكاش المؤقت.";
});

let deferredPrompt = null;
const installBtn = document.getElementById("install-btn");
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.classList.remove("hidden");
});
installBtn.addEventListener("click", async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.classList.add("hidden");
});

syncKPIs();