/* AniSora - AlZnjy | https://github.com/Al-Zng/anisora */

const DET_LAYOUTS = [
  ["classic", "Classic", "كلاسيك"],
  ["classic_poster", "Classic + Poster", "كلاسيك + بوستر"],
  ["poster", "Poster Split", "بوستر مقسوم"],
  ["compact", "Compact", "مضغوط"],
  ["minimal", "Minimal Card", "بطاقة بسيطة"],
  ["editorial", "Editorial Hero", "تحريري"],
];

const SRC_LIST = [
  { id: "anilist", name: "AniList", sub: "Official metadata • HD", lang: "EN" },
  { id: "animepahe", name: "AnimePahe", sub: "Fast streams • 1080p / 720p", lang: "SUB" },
  { id: "hianime", name: "HiAnime", sub: "Sub & Dub • Soft subs", lang: "MULTI" },
  { id: "anime4up", name: "Anime4Up", sub: "Arabic sub • Multiple servers", lang: "AR" },
];

const STATUS_OPTS = [
  ["WATCHING", "Watching", "أشاهده"],
  ["COMPLETED", "Completed", "مكتمل"],
  ["ON_HOLD", "On Hold", "متوقف"],
  ["DROPPED", "Dropped", "متروك"],
  ["PLAN_TO_WATCH", "Plan to Watch", "للمشاهدة"],
];

const DET_L = {
  en: {
    episodes: "Episodes",
    comments: "Comments",
    characters: "Characters",
    seasons: "Seasons & Related",
    oldest: "Oldest first",
    newest: "Newest first",
    searchEp: "Search ep…",
    play: "Play",
    playEp1: "Play Episode 1",
    sources: "Sources",
    download: "Download",
    downloadAll: "Download All",
    genre: "Genre",
    viewMore: "… View More",
    viewLess: "View Less",
    noSynopsis: "No synopsis available.",
    watched: "Watched",
    noComments: "No comments yet — be the first to share your thoughts.",
    noChars: "Characters & voice cast load from AniList when online.",
    epUnit: "Episodes",
    total: "total",
    selected: "selected",
    all: "All",
    none: "None",
    cancel: "Cancel",
    seen: "Seen",
    unseen: "Unseen",
    saveTrack: "Save & Track",
    status: "Status",
    progress: "Watched Episodes",
    score: "Score",
    remove: "Remove",
    save: "Save",
    switchSrc: "Switch Source",
    dlTitle: "Download full anime?",
    dlDesc: "Queue all available episodes in the AniSora app for offline watching.",
    openApp: "Get AniSora App",
    shareCopied: "Share link copied",
    queued: "Added to queue (available in the app)",
    saved: "Saved to My List",
    removed: "Removed from My List",
    epLabel: "Episode",
    noEpMatch: "No matching episode found.",
    vaLabel: "CV",
  },
  ar: {
    episodes: "الحلقات",
    comments: "التعليقات",
    characters: "الشخصيات",
    seasons: "المواسم والأعمال المرتبطة",
    oldest: "الأقدم أولاً",
    newest: "الأحدث أولاً",
    searchEp: "ابحث عن حلقة…",
    play: "تشغيل",
    playEp1: "تشغيل الحلقة 1",
    sources: "المصادر",
    download: "تحميل",
    downloadAll: "تحميل الكل",
    genre: "التصنيف",
    viewMore: "… عرض المزيد",
    viewLess: "عرض أقل",
    noSynopsis: "لا توجد قصة متاحة حالياً.",
    watched: "تمت المشاهدة",
    noComments: "لا توجد تعليقات بعد — كن أول من يشارك رأيه.",
    noChars: "يتم تحميل الشخصيات والمؤدين الصوتيين من AniList عند الاتصال.",
    epUnit: "حلقة",
    total: "إجمالي",
    selected: "محددة",
    all: "الكل",
    none: "لا شيء",
    cancel: "إلغاء",
    seen: "تمت مشاهدتها",
    unseen: "غير مشاهدة",
    saveTrack: "حفظ ومتابعة",
    status: "الحالة",
    progress: "الحلقات المشاهدة",
    score: "التقييم",
    remove: "إزالة",
    save: "حفظ",
    switchSrc: "تغيير المصدر",
    dlTitle: "تحميل الأنمي بالكامل؟",
    dlDesc: "يمكنك جدولة تحميل جميع الحلقات المتاحة للمشاهدة بدون إنترنت داخل تطبيق AniSora.",
    openApp: "تحميل تطبيق AniSora",
    shareCopied: "تم نسخ رابط المشاركة",
    queued: "تمت الإضافة لقائمة التحميل داخل التطبيق",
    saved: "تم الحفظ في قائمتي",
    removed: "تمت الإزالة من قائمتي",
    epLabel: "الحلقة",
    noEpMatch: "لا توجد حلقة مطابقة للبحث.",
    vaLabel: "الصوت",
  },
};

function isAr() {
  return (document.documentElement.lang || "en") === "ar";
}
function t(key) {
  return (isAr() ? DET_L.ar : DET_L.en)[key] || DET_L.en[key] || key;
}

const lsStore = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(`anisora_${key}`);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  },
  set(key, val) {
    try {
      localStorage.setItem(`anisora_${key}`, JSON.stringify(val));
    } catch {}
  },
};

let currentLayout = lsStore.get("detLayout", "classic");
let _detTab = "episodes";
let _epSort = "asc";
let _epQ = "";
let _activeSrcId = lsStore.get("activeSrc", "animepahe");
let _activeAnime = null;
let _selEps = new Set();
let _selEpsId = null;
let _lpTimer = null;
let _lpFired = false;

function activeSrc() {
  return SRC_LIST.find((s) => s.id === _activeSrcId) || SRC_LIST[0];
}

function getListMap() {
  return lsStore.get("myList", {});
}
function isBookmarked(id) {
  return Boolean(getListMap()[id]);
}
function getWatchedSet(id) {
  const map = lsStore.get("watchedMap", {});
  return new Set(map[id] || []);
}
function saveWatchedSet(id, set) {
  const map = lsStore.get("watchedMap", {});
  map[id] = [...set].sort((a, b) => a - b);
  lsStore.set("watchedMap", map);
}

function renderLayoutBar() {
  const bar = $("layoutBar");
  if (!bar) return;
  bar.innerHTML = DET_LAYOUTS.map(
    ([id, en, ar]) =>
      `<button type="button" class="det-ly-btn ${currentLayout === id ? "on" : ""}" data-ly="${id}">${isAr() ? ar : en}</button>`,
  ).join("");
  bar.querySelectorAll("[data-ly]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentLayout = btn.dataset.ly;
      lsStore.set("detLayout", currentLayout);
      renderLayoutBar();
      if (_activeAnime) renderDetail(_activeAnime);
    });
  });
}

function buildRelations(a) {
  const edges = a.relations?.edges || [];
  const allowed = new Set(["SEQUEL", "PREQUEL", "PARENT", "SIDE_STORY", "ALTERNATIVE"]);
  const seen = new Set([a.id]);
  const items = [
    {
      id: a.id,
      title: titleOf(a),
      cover: coverOf(a),
      format: a.format || "TV",
      year: a.seasonYear || "",
      badge: "NOW",
      active: true,
    },
  ];
  edges.forEach((edge) => {
    const node = edge?.node;
    if (!node || node.type !== "ANIME" || seen.has(node.id)) return;
    if (!allowed.has(edge.relationType)) return;
    seen.add(node.id);
    const shortRel =
      edge.relationType === "SEQUEL"
        ? "S+"
        : edge.relationType === "PREQUEL"
          ? "PRE"
          : edge.relationType === "SIDE_STORY"
            ? "OVA"
            : node.format || "REL";
    items.push({
      id: node.id,
      title: node.title?.english || node.title?.romaji || "Untitled",
      cover: node.coverImage?.large || coverOf(a),
      format: node.format || "TV",
      year: node.seasonYear || "",
      badge: shortRel,
      active: false,
    });
  });
  return items;
}

function renderSeasonsRow(a) {
  const items = buildRelations(a);
  if (items.length <= 1) return "";
  return `
    <div class="det-sec-head">
      <span>${t("seasons")}</span>
    </div>
    <div class="sc-row">${items
      .map(
        (it) => `
      <a class="sc-anisora ${it.active ? "on" : ""}" href="anime.html?id=${it.id}">
        <div class="sc-box">
          <img src="${esc(it.cover)}" alt="${esc(it.title)}" loading="lazy" />
          <div class="sc-grad"></div>
          <span class="sc-top">${esc(it.badge)}</span>
          <span class="sc-bot">${esc(it.year || it.format)}</span>
        </div>
        <div class="sc-lbl">${esc(it.title)}</div>
      </a>`,
      )
      .join("")}</div>`;
}

function renderCharactersTab(a) {
  const edges = a.characters?.edges || [];
  if (!edges.length) {
    return `<div class="det-empty">${t("noChars")}</div>`;
  }
  return `<div class="det-char-grid">${edges
    .map((edge) => {
      const ch = edge.node;
      const va = edge.voiceActors?.[0];
      return `
      <div class="det-char-card">
        <img src="${esc(ch.image?.medium || ch.image?.large || "")}" alt="${esc(ch.name?.full || "")}" loading="lazy" />
        <div class="det-char-info">
          <div class="det-char-name">${esc(ch.name?.full || "")}</div>
          <div class="det-char-role">${esc(edge.role || "")}${va?.name?.full ? ` · ${t("vaLabel")}: ${esc(va.name.full)}` : ""}</div>
        </div>
      </div>`;
    })
    .join("")}</div>`;
}

function openSheet(html) {
  const ov = $("sheetOv");
  const body = $("sheetBody");
  if (!ov || !body) return;
  body.innerHTML = `<div class="as-sheet-handle"></div>${html}`;
  ov.classList.add("open");
  ov.setAttribute("aria-hidden", "false");
  document.body.classList.add("lb-lock");
}

function closeSheet() {
  const ov = $("sheetOv");
  if (!ov) return;
  ov.classList.remove("open");
  ov.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lb-lock");
}

function openTrackSheet(a) {
  const map = getListMap();
  const maxEp = epOf(a);
  const existing = map[a.id] || {
    status: "WATCHING",
    progress: getWatchedSet(a.id).size || 0,
    score: 0,
  };
  let status = existing.status;
  let prog = existing.progress;
  let score = existing.score;

  const draw = () => {
    openSheet(`
      <div class="as-sheet-head">
        <h3>${t("saveTrack")}</h3>
        <button type="button" class="soft-ibtn" data-close-sheet style="width:34px;height:34px">
          <iconify-icon icon="solar:close-circle-linear"></iconify-icon>
        </button>
      </div>
      <div class="as-sheet-label">${t("status")}</div>
      <div class="as-status-grid">
        ${STATUS_OPTS.map(
          ([val, en, ar]) =>
            `<button type="button" class="as-chip ${status === val ? "on" : ""}" data-st="${val}">${isAr() ? ar : en}</button>`,
        ).join("")}
      </div>
      <div class="as-sheet-label">${t("progress")}</div>
      <div class="as-stepper">
        <button type="button" class="soft-ibtn" id="progMinus">−</button>
        <span id="progVal">${prog} / ${maxEp}</span>
        <button type="button" class="soft-ibtn" id="progPlus">+</button>
      </div>
      <div class="as-sheet-label">${t("score")} (${score}/10)</div>
      <input type="range" min="0" max="10" step="1" value="${score}" id="scoreRange" class="as-range" />
      <div class="as-sheet-actions">
        ${map[a.id] ? `<button type="button" class="as-btn as-btn-gray" id="trackRemove">${t("remove")}</button>` : ""}
        <button type="button" class="as-btn as-btn-primary" id="trackSave" style="flex:1">${t("save")}</button>
      </div>
    `);
    const body = $("sheetBody");
    body.querySelectorAll("[data-close-sheet]").forEach((el) => el.addEventListener("click", closeSheet));
    body.querySelectorAll("[data-st]").forEach((btn) => {
      btn.addEventListener("click", () => {
        status = btn.dataset.st;
        draw();
      });
    });
    $("progMinus")?.addEventListener("click", () => {
      prog = Math.max(0, prog - 1);
      draw();
    });
    $("progPlus")?.addEventListener("click", () => {
      prog = Math.min(maxEp, prog + 1);
      draw();
    });
    $("scoreRange")?.addEventListener("input", (e) => {
      score = Number(e.target.value);
      const lbl = body.querySelectorAll(".as-sheet-label")[2];
      if (lbl) lbl.textContent = `${t("score")} (${score}/10)`;
    });
    $("trackRemove")?.addEventListener("click", () => {
      const m = getListMap();
      delete m[a.id];
      lsStore.set("myList", m);
      closeSheet();
      toast(t("removed"));
      renderDetail(a);
    });
    $("trackSave")?.addEventListener("click", () => {
      const m = getListMap();
      m[a.id] = { status, progress: prog, score, title: titleOf(a), cover: coverOf(a) };
      lsStore.set("myList", m);
      closeSheet();
      toast(t("saved"));
      renderDetail(a);
    });
  };
  draw();
}

function openSourceSheet() {
  openSheet(`
    <div class="as-sheet-head">
      <h3>${t("switchSrc")}</h3>
      <button type="button" class="soft-ibtn" data-close-sheet style="width:34px;height:34px">
        <iconify-icon icon="solar:close-circle-linear"></iconify-icon>
      </button>
    </div>
    <div class="as-src-list">
      ${SRC_LIST.map(
        (s) => `
      <button type="button" class="as-src-item ${s.id === _activeSrcId ? "on" : ""}" data-src-id="${s.id}">
        <div class="as-src-dot"><iconify-icon icon="solar:global-linear"></iconify-icon></div>
        <div style="flex:1;min-width:0;text-align:start">
          <div class="as-src-name">${esc(s.name)}</div>
          <div class="as-src-sub">${esc(s.sub)}</div>
        </div>
        <span class="outline-badge">${esc(s.lang)}</span>
        ${s.id === _activeSrcId ? `<iconify-icon icon="solar:check-circle-bold" style="color:var(--accent);font-size:20px"></iconify-icon>` : ""}
      </button>`,
      ).join("")}
    </div>
  `);
  const body = $("sheetBody");
  body.querySelectorAll("[data-close-sheet]").forEach((el) => el.addEventListener("click", closeSheet));
  body.querySelectorAll("[data-src-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      _activeSrcId = btn.dataset.srcId;
      lsStore.set("activeSrc", _activeSrcId);
      closeSheet();
      toast(activeSrc().name);
      if (_activeAnime) renderDetail(_activeAnime);
    });
  });
}

function openDownloadSheet(a) {
  openSheet(`
    <div class="as-sheet-head">
      <h3>${t("dlTitle")}</h3>
      <button type="button" class="soft-ibtn" data-close-sheet style="width:34px;height:34px">
        <iconify-icon icon="solar:close-circle-linear"></iconify-icon>
      </button>
    </div>
    <p style="margin:0 0 18px;font-size:13.5px;line-height:1.55;color:var(--muted)">${t("dlDesc")}</p>
    <div class="as-sheet-actions">
      <button type="button" class="as-btn as-btn-gray" data-close-sheet>${t("cancel")}</button>
      <a class="as-btn as-btn-primary" href="download.html" style="flex:1;text-decoration:none">${t("openApp")}</a>
    </div>
  `);
  $("sheetBody")
    .querySelectorAll("[data-close-sheet]")
    .forEach((el) => el.addEventListener("click", closeSheet));
}

function renderDetail(a) {
  const ov = $("detailOv");
  if (!ov || !a) return;
  _activeAnime = a;

  const title = titleOf(a);
  const cover = coverOf(a);
  const banner = bannerOf(a);
  const totalEp = epOf(a);
  const maxShown = Math.min(totalEp, 24);
  const on = isBookmarked(a.id);
  const wMap = getWatchedSet(a.id);
  const selSet = _selEpsId === a.id ? _selEps : new Set();
  const selecting = selSet.size > 0;
  const srcName = activeSrc()?.name || t("sources");

  document.title = `${title} — AniSora`;

  let eps = Array.from({ length: maxShown }, (_, i) => i + 1);
  if (_epSort === "desc") eps.reverse();
  if (_epQ) eps = eps.filter((ep) => String(ep).includes(_epQ));

  const seasonsRow = renderSeasonsRow(a);

  const epControls = `
    <div class="det-ep-controls">
      <button type="button" class="as-sort-btn" id="epSortBtn">
        <iconify-icon icon="solar:sort-vertical-linear"></iconify-icon>
        <span>${_epSort === "asc" ? t("oldest") : t("newest")}</span>
      </button>
      <input class="as-inp" id="epSearchInp" inputmode="numeric" placeholder="${t("searchEp")}" value="${esc(_epQ)}" />
    </div>`;

  const selBar = selecting
    ? `<div class="ep-sel-bar">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span style="font-size:13px;font-weight:700;color:#fff">${selSet.size} ${t("selected")}</span>
          <div style="display:flex;gap:12px">
            <button type="button" class="ep-sel-link" id="epSelAllBtn">${selSet.size === eps.length ? t("none") : t("all")}</button>
            <button type="button" class="ep-sel-link muted" id="epSelCancelBtn">${t("cancel")}</button>
          </div>
        </div>
        <div style="display:flex;gap:8px">
          <button type="button" class="as-btn as-btn-primary" style="flex:1;height:34px;font-size:12px" id="epBatchDlBtn">${t("download")}</button>
          <button type="button" class="as-btn as-btn-outline" style="flex:1;height:34px;font-size:12px" id="epBatchSeenBtn">${t("seen")}</button>
          <button type="button" class="as-btn as-btn-gray" style="flex:1;height:34px;font-size:12px" id="epBatchUnseenBtn">${t("unseen")}</button>
        </div>
      </div>`
    : "";

  const epRowsClassic =
    selBar +
    (eps.length
      ? eps
          .map((ep) => {
            const isW = wMap.has(ep);
            const isS = selSet.has(ep);
            return `<div class="det-ep-row ${isW ? "watched" : ""} ${isS ? "sel" : ""}" data-ep="${ep}">
              <div class="det-ep-thumb">
                <img src="${esc(banner)}" loading="lazy" alt="" />
                <div class="det-ep-ov">${
                  selecting
                    ? `<span class="ep-sel-chk ${isS ? "on" : ""}">${isS ? `<iconify-icon icon="solar:check-circle-bold" style="font-size:16px"></iconify-icon>` : ""}</span>`
                    : `<iconify-icon icon="solar:${isW ? "check-circle-bold" : "play-bold"}" style="color:${isW ? "var(--accent)" : "#fff"}"></iconify-icon>`
                }</div>
                <span class="det-ep-badge">EP ${ep}</span>
                ${isW ? `<div class="ep-prog"><i style="width:100%"></i></div>` : ""}
              </div>
              <div class="det-ep-meta">
                <div class="det-ep-title">${t("epLabel")} ${ep}</div>
                <div>${isW ? `<span class="ep-watched-pill">${t("watched")}</span>` : `<span class="det-ep-sub">24 min • HD</span>`}</div>
              </div>
              <button type="button" class="det-ep-dl" data-dl-ep="${ep}" aria-label="${t("download")}" style="opacity:${selecting ? ".35" : "1"}">
                <iconify-icon icon="solar:download-minimalistic-linear"></iconify-icon>
              </button>
            </div>`;
          })
          .join("")
      : `<div class="det-empty">${t("noEpMatch")}</div>`);

  const epRailCards = `<div class="ep-rail">${eps
    .map(
      (ep) => `
    <div class="ep-card-h" data-ep="${ep}">
      <div class="ec-img">
        <img src="${esc(banner)}" loading="lazy" alt="" />
        <span class="det-ep-badge">EP ${ep}</span>
      </div>
      <div class="ec-meta">
        <span>${t("epLabel")} ${ep}</span>
        <iconify-icon icon="solar:play-bold" style="font-size:13px;color:var(--accent)"></iconify-icon>
      </div>
    </div>`,
    )
    .join("")}</div>`;

  const metaBadges = `<div class="det-meta-row">
    ${a.seasonYear ? `<span class="det-year">${a.seasonYear}</span>` : ""}
    <span class="outline-badge">${esc(a.format || "TV")}</span>
    <span class="outline-badge">${totalEp} ${t("epUnit")}</span>
    ${a.averageScore ? `<span class="det-score"><iconify-icon icon="solar:star-bold"></iconify-icon>${(a.averageScore / 10).toFixed(1)}</span>` : ""}
  </div>`;

  const tabsSection = `
    <div class="det-tabs">
      <button type="button" class="det-tab ${_detTab === "episodes" ? "on" : ""}" data-tab="episodes">${t("episodes")}</button>
      <button type="button" class="det-tab ${_detTab === "comments" ? "on" : ""}" data-tab="comments">${t("comments")}</button>
      <button type="button" class="det-tab ${_detTab === "characters" ? "on" : ""}" data-tab="characters">${t("characters")}</button>
    </div>
    <div class="det-tab-panel">
      ${
        _detTab === "episodes"
          ? `${seasonsRow}${epControls}${epRowsClassic}`
          : _detTab === "comments"
            ? `<div class="det-empty">${t("noComments")}</div>`
            : renderCharactersTab(a)
      }
    </div>`;

  const actionRowClassic = `<div class="det-actions">
    <a class="as-btn as-btn-primary" style="flex:1;height:46px;font-size:14.5px;text-decoration:none" href="download.html">
      <iconify-icon icon="solar:play-circle-linear" style="font-size:20px"></iconify-icon>
      <span>${t("play")}</span>
    </a>
    <button type="button" class="as-btn as-btn-outline" style="flex:1;height:46px;font-size:14px" data-open-src>
      <iconify-icon icon="solar:tuning-2-linear" style="font-size:18px"></iconify-icon>
      <span>${esc(srcName)}</span>
    </button>
    <button type="button" class="btn-circ" style="width:46px;height:46px;background:var(--card)" data-open-dl title="${t("downloadAll")}">
      <iconify-icon icon="solar:download-minimalistic-linear" style="font-size:20px"></iconify-icon>
    </button>
  </div>`;

  const topBtns = `<div class="det-top">
    <a class="soft-ibtn" style="width:40px;height:40px;text-decoration:none" href="index.html#explore" aria-label="Back">
      <iconify-icon icon="solar:alt-arrow-left-linear" style="font-size:22px"></iconify-icon>
    </a>
    <button type="button" class="soft-ibtn" style="width:40px;height:40px" id="detShareBtn" aria-label="Share">
      <iconify-icon icon="solar:share-linear" style="font-size:19px"></iconify-icon>
    </button>
  </div>`;

  const synopsis = `${(a.genres || []).length ? `<p class="det-genre">${t("genre")}: ${esc(a.genres.join(", "))}</p>` : ""}
    <p id="detDesc" class="det-desc">${esc(stripHtml(a.description) || t("noSynopsis"))}</p>
    <button type="button" class="det-more-btn" id="detMoreBtn">${t("viewMore")}</button>`;

  const bookmarkBtn = (size = 36, iconSz = 20) =>
    `<button type="button" class="soft-ibtn det-bm" style="width:${size}px;height:${size}px;color:var(--accent)" data-bm title="${t("saveTrack")}">
      <iconify-icon icon="solar:${on ? "bookmark-bold" : "bookmark-linear"}" style="font-size:${iconSz}px"></iconify-icon>
    </button>`;

  if (currentLayout === "classic_poster") {
    ov.innerHTML = `
      <div class="det-b" style="height:250px"><img src="${esc(banner)}" alt="" /><div class="det-hero-fade"></div>${topBtns}</div>
      <div class="det-in" style="margin-top:-58px">
        <div class="det-poster-row">
          <div class="det-poster-img"><img src="${esc(cover)}" alt="${esc(title)}" /></div>
          <div style="flex:1;min-width:0;padding-bottom:4px">
            <div class="det-title-row">
              <h1 class="font-display det-title-clamp" style="font-size:20px">${esc(title)}</h1>
              ${bookmarkBtn(36, 20)}
            </div>
            ${metaBadges}
          </div>
        </div>
        ${actionRowClassic}${synopsis}${tabsSection}
      </div>`;
  } else if (currentLayout === "poster") {
    ov.innerHTML = `
      <div class="det-b" style="height:190px"><img src="${esc(banner)}" alt="" /><div class="det-hero-fade"></div>${topBtns}</div>
      <div class="det-in" style="margin-top:-52px">
        <div class="det-poster-row">
          <div class="det-poster-img"><img src="${esc(cover)}" alt="${esc(title)}" /></div>
          <div style="flex:1;min-width:0;padding-bottom:4px">
            <div class="det-title-row">
              <h1 class="font-display det-title-clamp" style="font-size:20px">${esc(title)}</h1>
              ${bookmarkBtn(36, 20)}
            </div>
            ${metaBadges}
          </div>
        </div>
        <div class="det-actions-stack">
          <a class="as-btn as-btn-primary" style="width:100%;height:46px;font-size:14.5px;text-decoration:none" href="download.html">
            <iconify-icon icon="solar:play-circle-linear" style="font-size:20px"></iconify-icon>
            <span>${t("playEp1")}</span>
          </a>
          <div style="display:flex;gap:10px">
            <button type="button" class="as-btn as-btn-outline" style="flex:1;height:42px;font-size:13.5px" data-open-src>
              <iconify-icon icon="solar:tuning-2-linear" style="font-size:18px"></iconify-icon>
              <span>${esc(srcName)}</span>
            </button>
            <button type="button" class="as-btn as-btn-gray" style="flex:1;height:42px;font-size:13.5px" data-open-dl>
              <iconify-icon icon="solar:download-minimalistic-linear" style="font-size:18px"></iconify-icon>
              <span>${t("download")}</span>
            </button>
          </div>
        </div>
        ${synopsis}
        <div class="det-sec-head"><span>${t("episodes")} (${totalEp})</span></div>
        ${epRailCards}${seasonsRow}
      </div>`;
  } else if (currentLayout === "compact") {
    ov.innerHTML = `
      <div class="det-b" style="height:200px"><img src="${esc(banner)}" alt="" /><div class="det-hero-fade"></div>${topBtns}</div>
      <div class="det-in" style="margin-top:-20px">
        <div class="det-title-row">
          <h1 class="font-display det-title-clamp" style="font-size:21px">${esc(title)}</h1>
          ${bookmarkBtn(36, 20)}
        </div>
        ${metaBadges}
        <div class="det-actions" style="margin-top:14px;gap:8px">
          <a class="as-btn as-btn-primary" style="flex:1;height:42px;font-size:14px;text-decoration:none" href="download.html">
            <iconify-icon icon="solar:play-bold" style="font-size:16px"></iconify-icon>
            <span>${t("play")}</span>
          </a>
          <button type="button" class="as-btn as-btn-outline" style="height:42px;padding:0 14px;font-size:13px" data-open-src>
            <span>${esc(srcName)}</span>
          </button>
          <button type="button" class="btn-circ" style="width:42px;height:42px;background:var(--card)" data-open-dl title="${t("downloadAll")}">
            <iconify-icon icon="solar:download-minimalistic-linear" style="font-size:18px"></iconify-icon>
          </button>
        </div>
        <p class="det-desc" style="margin-top:12px;font-size:12.5px;color:var(--muted)">${esc(stripHtml(a.description) || t("noSynopsis"))}</p>
        <div class="det-sec-head"><span>${t("episodes")}</span><small style="color:var(--accent)">${totalEp} ${t("total")}</small></div>
        ${epRailCards}${seasonsRow}
      </div>`;
  } else if (currentLayout === "minimal") {
    ov.innerHTML = `
      <div class="det-b" style="height:210px"><img src="${esc(banner)}" alt="" style="filter:blur(4px);transform:scale(1.08)" /><div class="det-hero-fade"></div>${topBtns}</div>
      <div class="det-in" style="margin-top:-115px;display:flex;flex-direction:column;align-items:center">
        <div class="det-poster-img" style="width:116px"><img src="${esc(cover)}" alt="${esc(title)}" /></div>
        <h1 class="font-display det-title-clamp" style="margin-top:12px;font-size:21px;text-align:center">${esc(title)}</h1>
        <div style="display:flex;justify-content:center">${metaBadges}</div>
        <div style="width:100%">
          ${actionRowClassic}${synopsis}
          <div class="det-sec-head"><span>${t("episodes")}</span></div>
          ${epRowsClassic}
        </div>
      </div>`;
  } else if (currentLayout === "editorial") {
    ov.innerHTML = `
      <div class="det-b" style="height:330px"><img src="${esc(banner)}" alt="" /><div class="det-hero-fade"></div>${topBtns}
        <div class="det-editorial-head">
          <div class="det-title-row" style="align-items:flex-end">
            <h1 class="font-display det-title-clamp" style="font-size:26px;font-weight:800;text-shadow:0 2px 12px rgba(0,0,0,0.6)">${esc(title)}</h1>
            ${bookmarkBtn(40, 22)}
          </div>
          ${metaBadges}
        </div>
      </div>
      <div class="det-in" style="margin-top:0">${actionRowClassic}${synopsis}${tabsSection}</div>`;
  } else {
    ov.innerHTML = `
      <div class="det-b" style="height:270px"><img src="${esc(banner)}" alt="" /><div class="det-hero-fade"></div>${topBtns}</div>
      <div class="det-in" style="margin-top:-24px">
        <div class="det-title-row">
          <h1 class="font-display det-title-clamp" style="font-size:23px">${esc(title)}</h1>
          ${bookmarkBtn(40, 22)}
        </div>
        ${metaBadges}${actionRowClassic}${synopsis}${tabsSection}
      </div>`;
  }

  bindDetailEvents(a, eps);
}

function bindDetailEvents(a, eps) {
  const ov = $("detailOv");
  if (!ov) return;

  $("detShareBtn")?.addEventListener("click", () => {
    const url = location.href;
    navigator.clipboard?.writeText(url).catch(() => {});
    toast(t("shareCopied"));
  });

  ov.querySelectorAll("[data-bm]").forEach((btn) =>
    btn.addEventListener("click", () => openTrackSheet(a)),
  );
  ov.querySelectorAll("[data-open-src]").forEach((btn) =>
    btn.addEventListener("click", openSourceSheet),
  );
  ov.querySelectorAll("[data-open-dl]").forEach((btn) =>
    btn.addEventListener("click", () => openDownloadSheet(a)),
  );

  const moreBtn = $("detMoreBtn");
  const descEl = $("detDesc");
  if (moreBtn && descEl) {
    moreBtn.addEventListener("click", () => {
      const open = descEl.classList.toggle("open");
      moreBtn.textContent = open ? t("viewLess") : t("viewMore");
    });
  }

  ov.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      _detTab = btn.dataset.tab;
      renderDetail(a);
    });
  });

  $("epSortBtn")?.addEventListener("click", () => {
    _epSort = _epSort === "asc" ? "desc" : "asc";
    renderDetail(a);
  });

  const inp = $("epSearchInp");
  if (inp) {
    inp.addEventListener("input", () => {
      _epQ = inp.value.replace(/\D/g, "");
      const pos = _epQ.length;
      renderDetail(a);
      const next = $("epSearchInp");
      if (next) {
        next.focus();
        next.setSelectionRange(pos, pos);
      }
    });
  }

  ov.querySelectorAll("[data-dl-ep]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (_selEps.size) return;
      toast(`${t("epLabel")} ${btn.dataset.dlEp} — ${t("queued")}`);
    });
  });

  const toggleSel = (ep) => {
    if (_selEpsId !== a.id) {
      _selEpsId = a.id;
      _selEps = new Set();
    }
    if (_selEps.has(ep)) _selEps.delete(ep);
    else _selEps.add(ep);
    renderDetail(a);
  };

  ov.querySelectorAll(".det-ep-row[data-ep]").forEach((row) => {
    const ep = Number(row.dataset.ep);
    row.addEventListener("pointerdown", () => {
      _lpFired = false;
      clearTimeout(_lpTimer);
      _lpTimer = setTimeout(() => {
        _lpFired = true;
        toggleSel(ep);
      }, 420);
    });
    row.addEventListener("pointerup", () => clearTimeout(_lpTimer));
    row.addEventListener("pointerleave", () => clearTimeout(_lpTimer));
    row.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      toggleSel(ep);
    });
    row.addEventListener("click", () => {
      if (_lpFired) {
        _lpFired = false;
        return;
      }
      if (_selEpsId === a.id && _selEps.size > 0) {
        toggleSel(ep);
      } else {
        const set = getWatchedSet(a.id);
        if (set.has(ep)) set.delete(ep);
        else set.add(ep);
        saveWatchedSet(a.id, set);
        renderDetail(a);
      }
    });
  });

  ov.querySelectorAll(".ep-card-h[data-ep]").forEach((card) => {
    card.addEventListener("click", () => {
      const ep = Number(card.dataset.ep);
      const set = getWatchedSet(a.id);
      if (set.has(ep)) set.delete(ep);
      else set.add(ep);
      saveWatchedSet(a.id, set);
      toast(`${t("epLabel")} ${ep}`);
      renderDetail(a);
    });
  });

  $("epSelAllBtn")?.addEventListener("click", () => {
    if (_selEpsId !== a.id) {
      _selEpsId = a.id;
      _selEps = new Set();
    }
    if (_selEps.size === eps.length) _selEps.clear();
    else _selEps = new Set(eps);
    renderDetail(a);
  });
  $("epSelCancelBtn")?.addEventListener("click", () => {
    _selEps = new Set();
    renderDetail(a);
  });
  $("epBatchDlBtn")?.addEventListener("click", () => {
    toast(`${_selEps.size} ${t("queued")}`);
    _selEps = new Set();
    renderDetail(a);
  });
  $("epBatchSeenBtn")?.addEventListener("click", () => {
    const set = getWatchedSet(a.id);
    _selEps.forEach((ep) => set.add(ep));
    saveWatchedSet(a.id, set);
    _selEps = new Set();
    renderDetail(a);
  });
  $("epBatchUnseenBtn")?.addEventListener("click", () => {
    const set = getWatchedSet(a.id);
    _selEps.forEach((ep) => set.delete(ep));
    saveWatchedSet(a.id, set);
    _selEps = new Set();
    renderDetail(a);
  });
}

function initDetailRailDrag() {
  let activeRail = null;
  let startX = 0;
  let scrollStart = 0;
  let dragged = false;

  document.addEventListener("mousedown", (e) => {
    const rail = e.target.closest(".sc-row, .ep-rail");
    if (!rail || e.button !== 0) return;
    activeRail = rail;
    startX = e.pageX;
    scrollStart = rail.scrollLeft;
    dragged = false;
    rail.classList.add("dragging");
  });
  window.addEventListener("mousemove", (e) => {
    if (!activeRail) return;
    const dx = e.pageX - startX;
    if (Math.abs(dx) > 6) dragged = true;
    if (dragged) {
      e.preventDefault();
      activeRail.scrollLeft = scrollStart - dx;
    }
  });
  window.addEventListener("mouseup", () => {
    if (!activeRail) return;
    activeRail.classList.remove("dragging");
    activeRail = null;
  });
  document.addEventListener("click", (e) => {
    if (!dragged) return;
    e.preventDefault();
    e.stopPropagation();
    dragged = false;
  }, true);
}

window.onLangChange = () => {
  renderLayoutBar();
  if (_activeAnime) renderDetail(_activeAnime);
};

document.addEventListener("DOMContentLoaded", async () => {
  renderLayoutBar();

  $("sheetOv")
    ?.querySelectorAll("[data-close-sheet]")
    .forEach((el) => el.addEventListener("click", closeSheet));
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSheet();
  });

  const params = new URLSearchParams(location.search);
  const id = Number(params.get("id")) || FALLBACK[0].id;
  let anime = FALLBACK.find((x) => x.id === id) || FALLBACK[0];
  try {
    const fetched = await fetchAniListById(id);
    if (fetched) anime = fetched;
  } catch {}
  renderDetail(anime);
  initDetailRailDrag();
});
