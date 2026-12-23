// AniSora - AlZnjy
// https://github.com/Al-Zng/anisora

const ANILIST = "https://graphql.anilist.co";
const SAMPLE_REPO = "https://raw.githubusercontent.com/yuzono/anime-repo/repo/index.min.json";

const BUILDS = [
  {
    abi: "arm64-v8a",
    size: "28.4 MB",
    noteEn: "Recommended for almost all modern Android phones.",
    noteAr: "الأفضل لأغلب هواتف أندرويد الحديثة.",
    sha256: "",
    apkUrl:
      "https://github.com/Al-Zng/anisora/releases/latest/download/AniSora-v1.0.0-arm64-v8a.apk",
  },
  {
    abi: "armeabi-v7a",
    size: "24.9 MB",
    noteEn: "For older 32-bit Android devices.",
    noteAr: "للأجهزة الأقدم بنظام 32-bit.",
    sha256: "",
    apkUrl:
      "https://github.com/Al-Zng/anisora/releases/latest/download/AniSora-v1.0.0-armeabi-v7a.apk",
  },
  {
    abi: "universal",
    size: "46.1 MB",
    noteEn: "Works on every Android ABI.",
    noteAr: "يعمل على جميع معماريات أندرويد.",
    sha256: "",
    apkUrl:
      "https://github.com/Al-Zng/anisora/releases/latest/download/AniSora-v1.0.0-universal.apk",
  },
];

const FALLBACK = [
  {
    id: 154587,
    idMal: 52991,
    title: { romaji: "Sousou no Frieren", english: "Frieren: Beyond Journey's End" },
    format: "TV",
    seasonYear: 2023,
    episodes: 28,
    averageScore: 92,
    genres: ["Adventure", "Drama", "Fantasy"],
    description:
      "After a ten-year quest to defeat the Demon King, elf mage Frieren begins a new journey to understand humanity.",
    coverImage: {
      large:
        "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx154587-gHSraOSa0nBG.jpg",
    },
    bannerImage: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/154587-ivXNJ23SM1xB.jpg",
  },
  {
    id: 151807,
    idMal: 52299,
    title: { romaji: "Ore dake Level Up na Ken", english: "Solo Leveling" },
    format: "TV",
    seasonYear: 2024,
    episodes: 12,
    averageScore: 83,
    genres: ["Action", "Adventure", "Fantasy"],
    description:
      "Sung Jinwoo, known as the weakest hunter, gains a mysterious system that lets him level up without limits.",
    coverImage: {
      large:
        "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx151807-m1gX3iwfRoLu.png",
    },
    bannerImage: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/151807-37phok2E4uR3.jpg",
  },
  {
    id: 171018,
    idMal: 57334,
    title: { romaji: "DAN DA DAN", english: "DAN DA DAN" },
    format: "TV",
    seasonYear: 2024,
    episodes: 12,
    averageScore: 85,
    genres: ["Action", "Comedy", "Sci-Fi"],
    description:
      "Two high schoolers argue over ghosts and aliens—and end up proving both are real.",
    coverImage: {
      large:
        "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx171018-2ldCj6CSFnmB.jpg",
    },
    bannerImage: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/171018-I2pE7mF7W5xG.jpg",
  },
  {
    id: 145064,
    idMal: 51009,
    title: { romaji: "JUJUTSU KAISEN Season 2", english: "JUJUTSU KAISEN Season 2" },
    format: "TV",
    seasonYear: 2023,
    episodes: 23,
    averageScore: 88,
    genres: ["Action", "Drama", "Supernatural"],
    description: "From Gojo and Geto’s past to the Shibuya Incident.",
    coverImage: {
      large:
        "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx145064-5fa4ZBbW4dqA.jpg",
    },
    bannerImage: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/145064-eslS2A3d6s0x.jpg",
  },
  {
    id: 161645,
    idMal: 54492,
    title: { romaji: "Kusuriya no Hitorigoto", english: "The Apothecary Diaries" },
    format: "TV",
    seasonYear: 2023,
    episodes: 24,
    averageScore: 88,
    genres: ["Drama", "Mystery"],
    description:
      "Maomao, a sharp-witted apothecary, solves court mysteries inside the imperial palace.",
    coverImage: {
      large:
        "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx161645-7IbkMr3R08hL.jpg",
    },
    bannerImage: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/161645-yL9X1Q0fK0hH.jpg",
  },
  {
    id: 142770,
    idMal: 50594,
    title: { romaji: "Suzume no Tojimari", english: "Suzume" },
    format: "MOVIE",
    seasonYear: 2022,
    episodes: 1,
    averageScore: 83,
    genres: ["Adventure", "Drama", "Fantasy"],
    description: "A 17-year-old girl discovers a mysterious door in the ruins of Kyushu.",
    coverImage: {
      large:
        "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx142770-d33n3k2H8b6B.jpg",
    },
    bannerImage: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/142770-5A2M0R7m1F5d.jpg",
  },
];

const HI_SVG = `<svg viewBox="0 0 64 64" width="38" height="38" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" rx="14" fill="#322C4D"/><path d="M14 14h10v15.5c2.2-2.2 5.1-3.3 8.4-3.3 6.2 0 10.6 4.4 10.6 11.4V50H33V39.2c0-3.2-1.8-5.1-4.5-5.1-2.6 0-4.5 1.9-4.5 5.1V50H14V14z" fill="#FFFFFF"/><rect x="44" y="16" width="9" height="21" rx="4.5" fill="#F8A8CE"/><circle cx="48.5" cy="45.5" r="4.8" fill="#F8A8CE"/></svg>`;
const WIT_SVG = `<svg viewBox="0 0 64 64" width="38" height="38" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" rx="14" fill="#FFFFFF"/><path d="M11 18h8.5l5.8 20.4L30.2 21h3.6l4.9 17.4L44.5 18H53l-9.2 28h-7.8L32 31.8 28 46h-7.8L11 18z" fill="#0B0C0F"/></svg>`;
const A4U_SVG = `<svg viewBox="0 0 64 64" width="38" height="38" xmlns="http://www.w3.org/2000/svg"><rect width="64" height="64" rx="14" fill="#FFFFFF"/><circle cx="32" cy="32" r="27" fill="#00CFE8"/><path d="M35.5 17h7.2v19.2h4.8v6.2h-4.8V48h-7.4v-5.6H19v-6L35.5 17zm-.2 10.8L27 36.2h8.3v-8.4z" fill="#FFFFFF"/></svg>`;

const SRC_META = [
  { id: "AniList", name: "AniList", sub: "Info & Discovery Only", bg: "#2B2A47", kind: "logo" },
  { id: "HiAnime", name: "HiAnime", sub: "EN • v1.4.2", bg: "#322C4D", kind: "svg", svg: HI_SVG },
  {
    id: "AnimePahe",
    name: "AnimePahe",
    sub: "EN • v1.3.8",
    bg: "#FFFFFF",
    kind: "img",
    src: "assets/img/sources/animepahe.jpg",
  },
  {
    id: "AllAnime",
    name: "AllAnime",
    sub: "EN • v2.1.0",
    bg: "#FFFFFF",
    kind: "img",
    src: "assets/img/sources/allanime.jpg",
  },
  {
    id: "Anime4up",
    name: "Anime4up",
    sub: "AR • v1.2.4",
    bg: "#FFFFFF",
    kind: "svg",
    svg: A4U_SVG,
  },
  {
    id: "WitAnime",
    name: "WitAnime",
    sub: "AR • v1.1.9",
    bg: "#FFFFFF",
    kind: "svg",
    svg: WIT_SVG,
  },
];

const I18N = {
  en: {
      shotsTitle: "App Screens",
    shotsHint: "Tap any screen to open gallery",
    navShots: "Screens",
    shot_home: "Home",
    shot_seasonal: "Seasonal & New",
    shot_continue: "Continue watching",
    shot_player: "Video player",
    shot_ext_browse: "Extensions — Browse",
    shot_ext_installed: "Extensions — Installed",
    shot_history: "Continue watching",
      shot_details: "Anime page",
    shot_welcome: "Welcome to AniSora.",
    shot_welcome_text:
      "Browse info from AniList and stream directly from your own extension sources.",
    shot_repo: "Add any extension repo.",
    shot_repo_text:
      "Open Profile → Sources & Extensions, paste an Aniyomi repo URL, and install the sources you want.",
    shot_switch: "Switch sources in one tap.",
    shot_switch_text:
      "Tap the floating source pill above the bottom bar to switch between installed sources and AniList anytime.",
    shot_mylist: "My List",
    shot_profile: "Profile and settings",
    shot_extensions: "Extensions",
    navBrowse: "Browse",
    navInside: "Inside",
    navGet: "Get v1.0.0",
    heroLead: "Watch and track anime on Android using AniList and your own Aniyomi extensions.",
    heroCta: "Download APK",
    heroTry: "Browse catalog",
    phonePlay: "Play",
    phoneLatest: "Latest Releases",
    phoneSeeAll: "See all",
    sheetTitle: "Switch Source",
    sheetManage: "Manage",
    fAll: "All",
    sourcesTitle: "Choose your sources",
    sourcesText:
      "Add an Aniyomi repository, then pick English or Arabic sources, or just browse AniList.",
    playerTitle: "Subtitles and speed",
    playerText:
      "In the player you can change subtitle size and background, and set speed from 0.75x to 2.0x.",
    subSample: "Episode 1 — Subtitle preview.",
    sSize: "Size",
    sOp: "Opacity",
    resumeTitle: "Continue and download",
    resumeText:
      "The app remembers your episode. Downloads are grouped by anime; long-press to select several.",
    mylistTitle: "My List & MAL XML",
    mylistText:
      "Keep Watching, Completed, On Hold, and Plan to Watch synced locally or export XML anytime.",
    dlHead: "Download v1.0.0",
    lTerms: "Terms",
    lPrivacy: "Privacy",
    lDisclaimer: "Disclaimer",
    lDmca: "DMCA",
    lLicenses: "Open Source",
    backHome: "Back to Home",
  },
  ar: {
      shotsTitle: "صور التطبيق",
    shotsHint: "اضغط على أي صورة لفتح المعرض",
    navShots: "الصور",
    shot_home: "الرئيسية",
    shot_seasonal: "الموسم والجديد",
    shot_continue: "تابع المشاهدة",
    shot_player: "المشغل",
    shot_ext_browse: "الإضافات — تصفح",
    shot_ext_installed: "الإضافات — المثبتة",
    shot_history: "تابع المشاهدة",
      shot_details: "صفحة الأنمي",
    shot_welcome: "أهلاً بك في AniSora.",
    shot_welcome_text: "تصفّح المعلومات من AniList وشاهد مباشرة من مصادر إضافاتك.",
    shot_repo: "أضف أي مستودع إضافات.",
    shot_repo_text:
      "افتح الملف الشخصي ← المصادر والإضافات، الصق رابط مستودع Aniyomi وثبّت المصادر التي تريدها.",
    shot_switch: "بدّل المصادر بضغطة واحدة.",
    shot_switch_text:
      "اضغط زر المصدر العائم فوق الشريط السفلي للتبديل بين المصادر المثبتة وAniList بأي وقت.",
    shot_mylist: "قائمتي",
    shot_profile: "الملف الشخصي والإعدادات",
    shot_extensions: "الإضافات",
    navBrowse: "تصفح",
    navInside: "داخل التطبيق",
    navGet: "تحميل v1.0.0",
    heroLead: "مشاهدة ومتابعة الأنمي على أندرويد باستخدام AniList وإضافات Aniyomi الخاصة بك.",
    heroCta: "تحميل APK",
    heroTry: "تصفح الأنمي",
    phonePlay: "تشغيل",
    phoneLatest: "أحدث الإصدارات",
    phoneSeeAll: "الكل",
    sheetTitle: "تغيير المصدر",
    sheetManage: "إدارة",
    fAll: "الكل",
    sourcesTitle: "بدّل المصادر بضغطة واحدة",
    sourcesText: "أضف أي مستودع Aniyomi وبدّل بين المصادر العربية والإنجليزية أو AniList.",
    playerTitle: "ضبط الترجمة مباشرة",
    playerText: "تحكم بالحجم وشفافية الخلفية وسرعة التشغيل (0.75x–2.0x) داخل المشغل.",
    subSample: "الحلقة 1 — معاينة الترجمة.",
    sSize: "الحجم",
    sOp: "الشفافية",
    resumeTitle: "أكمل من حيث توقفت",
    resumeText: "تقدم الحلقات، تحميلات مجمعة حسب الأنمي، وتحديد متعدد بالضغط المطول.",
    mylistTitle: "قائمتي و MAL XML",
    mylistText: "مشاهدة حالياً، مكتمل، معلق، ومخطط للمشاهدة مع تصدير XML بأي وقت.",
    dlHead: "تحميل v1.0.0",
    lTerms: "الشروط",
    lPrivacy: "الخصوصية",
    lDisclaimer: "إخلاء المسؤولية",
    lDmca: "DMCA",
    lLicenses: "المصادر المفتوحة",
    backHome: "العودة للرئيسية",
  },
};

const $ = (id) => document.getElementById(id);
const esc = (s) =>
  String(s || "").replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
const stripHtml = (s) => String(s || "").replace(/<[^>]+>/g, "");
const titleOf = (a) => (a && a.title && (a.title.english || a.title.romaji)) || "Anime";
const coverOf = (a) =>
  (a && a.coverImage && (a.coverImage.extraLarge || a.coverImage.large)) ||
  FALLBACK[0].coverImage.large;
const bannerOf = (a) =>
  (a && (a.bannerImage || (a.coverImage && (a.coverImage.extraLarge || a.coverImage.large)))) ||
  FALLBACK[0].bannerImage;
const epOf = (a) =>
  a && a.nextAiringEpisode && a.nextAiringEpisode.episode
    ? a.nextAiringEpisode.episode - 1
    : (a && a.episodes) || 12;

function getLang() {
  return localStorage.getItem("anisora_lang") === "ar" ? "ar" : "en";
}
function setLang(lang) {
  localStorage.setItem("anisora_lang", lang);
  applyCommonLang();
  if (typeof window.onLangChange === "function") window.onLangChange(lang);
}

function applyCommonLang() {
  const lang = getLang();
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  const lb = $("langBtn");
  if (lb) lb.textContent = lang === "en" ? "AR" : "EN";
  const d = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.dataset.i18n;
    if (d[k]) el.textContent = d[k];
  });
}

function toast(msg) {
  const t = $("toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("on");
  clearTimeout(t._tm);
  t._tm = setTimeout(() => t.classList.remove("on"), 2200);
}

function copyText(str, msg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(str)
      .then(() => toast(msg))
      .catch(() => fallbackCopy(str, msg));
  } else fallbackCopy(str, msg);
}
function fallbackCopy(str, msg) {
  const ta = document.createElement("textarea");
  ta.value = str;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    toast(msg);
  } catch {}
  document.body.removeChild(ta);
}

async function fetchAniListList() {
  const q = `query { Page(perPage: 16) { media(type: ANIME, sort: TRENDING_DESC, isAdult: false) { id idMal title { romaji english } format seasonYear episodes averageScore genres description coverImage { extraLarge large } bannerImage nextAiringEpisode { episode } } } }`;
  try {
    const res = await fetch(ANILIST, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ query: q }),
    });
    if (!res.ok) throw new Error();
    const data = await res.json();
    const media = data?.data?.Page?.media;
    if (Array.isArray(media) && media.length >= 6) return media;
  } catch {}
  return FALLBACK;
}

async function fetchAniListById(id) {
  const q = `query ($id: Int) { Media(id: $id, type: ANIME) { id idMal status title { romaji english } format seasonYear episodes averageScore genres description coverImage { extraLarge large } bannerImage nextAiringEpisode { episode } relations { edges { relationType node { id type title { romaji english } format seasonYear episodes coverImage { large } bannerImage } } } characters(sort: [ROLE, RELEVANCE], perPage: 12) { edges { role node { id name { full } image { medium large } } voiceActors(language: JAPANESE, sort: RELEVANCE) { name { full } image { medium } } } } } }`;
  try {
    const res = await fetch(ANILIST, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ query: q, variables: { id: Number(id) } }),
    });
    if (!res.ok) throw new Error();
    const data = await res.json();
    if (data?.data?.Media) return data.data.Media;
  } catch {}
  return FALLBACK.find((a) => a.id === Number(id)) || FALLBACK[0];
}

function initMobileMenu() {
  const nav = $("nav");
  if (!nav || $("menuBtn")) return;
  const navR = nav.querySelector(".nav-r");
  if (!navR) return;

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "menu-btn";
  btn.id = "menuBtn";
  btn.setAttribute("aria-label", "Toggle menu");
  btn.setAttribute("aria-expanded", "false");
  btn.setAttribute("aria-controls", "mobileMenu");
  btn.innerHTML = '<span></span><span></span><span></span>';
  navR.appendChild(btn);

  const backdrop = document.createElement("div");
  backdrop.className = "mob-backdrop";
  backdrop.id = "mobBackdrop";
  document.body.appendChild(backdrop);

  const menu = document.createElement("nav");
  menu.className = "mob-menu";
  menu.id = "mobileMenu";
  menu.setAttribute("aria-label", "Mobile navigation");
  menu.setAttribute("aria-hidden", "true");
  menu.innerHTML = `
    <div class="mob-menu-in">
      <a class="mob-link" href="index.html#explore">
        <iconify-icon icon="solar:compass-linear"></iconify-icon>
        <span data-i18n="navBrowse">Browse</span>
      </a>
      <a class="mob-link" href="index.html#screenshots">
        <iconify-icon icon="solar:gallery-linear"></iconify-icon>
        <span data-i18n="navShots">Screens</span>
      </a>
      <a class="mob-link" href="index.html#inside">
        <iconify-icon icon="solar:layers-minimalistic-linear"></iconify-icon>
        <span data-i18n="navInside">Inside</span>
      </a>
      <a class="mob-cta" href="download.html">
        <iconify-icon icon="solar:download-minimalistic-linear"></iconify-icon>
        <span data-i18n="navGet">Get v1.0.0</span>
      </a>
    </div>
  `;
  document.body.appendChild(menu);

  applyCommonLang();

  const setOpen = (open) => {
    btn.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    menu.classList.toggle("open", open);
    menu.setAttribute("aria-hidden", open ? "false" : "true");
    backdrop.classList.toggle("open", open);
    document.body.classList.toggle("menu-lock", open);
  };

  btn.addEventListener("click", () => setOpen(!menu.classList.contains("open")));
  backdrop.addEventListener("click", () => setOpen(false));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) setOpen(false);
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 680 && menu.classList.contains("open")) setOpen(false);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  applyCommonLang();
  const lb = $("langBtn");
  if (lb) lb.addEventListener("click", () => setLang(getLang() === "en" ? "ar" : "en"));
  const nav = $("nav");
  if (nav)
    window.addEventListener("scroll", () => nav.classList.toggle("solid", window.scrollY > 36));
  initMobileMenu();
});
