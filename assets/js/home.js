const S = {
  anime: FALLBACK.slice(),
  heroIdx: 0,
  filter: "ALL",
  src: "AniList",
  abi: "arm64-v8a",
  subSize: 105,
  subOp: 65,
};

function applyHeroTitle() {
  const el = $("heroTitleEl");
  if (!el) return;
  el.innerHTML = getLang() === "ar" ? "تابع الأنمي على أندرويد." : "Watch anime on Android.";
}
window.onLangChange = () => {
  applyHeroTitle();
  renderCollage();
};

function renderHero() {
  const pool = S.anime.length ? S.anime : FALLBACK;
  const bgPool = [...pool, ...FALLBACK].slice(0, 18);
  $("heroBgGrid").innerHTML = bgPool
    .map((a) => `<img src="${esc(coverOf(a))}" alt="" loading="lazy" />`)
    .join("");
}

function renderGrid() {
  let list = S.anime;
  if (S.filter === "MOVIE") list = list.filter((a) => a.format === "MOVIE");
  else if (S.filter !== "ALL") list = list.filter((a) => (a.genres || []).includes(S.filter));
  if (!list.length) list = S.anime.slice(0, 6);
  $("posterGrid").innerHTML = list
    .slice(0, 12)
    .map(
      (a) => `
    <a class="pcard no-underline" href="anime.html?id=${a.id}">
      <div class="pcard-img">
        <img src="${esc(coverOf(a))}" alt="${esc(titleOf(a))}" loading="lazy" />
        <span class="ep-tag">EP ${epOf(a)}</span>
        <div class="pcard-ov">
          <span class="score-tag mono">${a.averageScore ? "★ " + (a.averageScore / 10).toFixed(1) : ""}</span>
          <span style="width:28px;height:28px;border-radius:50%;background:var(--brand);display:grid;place-items:center;color:#fff"><iconify-icon class="icon-12" icon="solar:play-bold"></iconify-icon></span>
        </div>
      </div>
      <div class="pcard-t">${esc(titleOf(a))}</div>
    </a>`,
    )
    .join("");
}

function renderSlices() {
  const imgs = S.anime;
  $("srcPills").innerHTML = SRC_META.map(
    (s) => `
    <button type="button" class="srow ${S.src === s.id ? "on" : ""}" data-src="${s.id}">
      <div class="srow-ic" style="background:${s.bg};${s.kind === "logo" ? "padding:6px;" : ""}">
        ${s.kind === "logo" ? '<img src="assets/img/anisora-logo.png" alt="AniSora" />' : s.kind === "svg" ? s.svg : `<img src="${s.src}" alt="${s.name}" style="width:100%;height:100%;object-fit:cover" />`}
      </div>
      <div class="srow-info">
        <div class="srow-name">${s.name}</div>
        <div class="srow-sub">${s.sub}</div>
      </div>
      ${S.src === s.id ? '<iconify-icon icon="solar:check-circle-bold" style="color:var(--accent);font-size:20px;flex-shrink:0"></iconify-icon>' : ""}
    </button>`,
  ).join("");
  $("srcPills")
    .querySelectorAll("[data-src]")
    .forEach((b) => {
      b.addEventListener("click", () => {
        S.src = b.dataset.src;

        renderSlices();
        toast(`Source: ${S.src}`);
      });
    });
  const sub = $("subSample");
  sub.style.fontSize = `${((14 * S.subSize) / 100).toFixed(1)}px`;
  sub.style.background = `rgba(0,0,0,${(S.subOp / 100).toFixed(2)})`;
  $("cwStrip").innerHTML = imgs
    .slice(0, 3)
    .map((a, i) => {
      const ep = [12, 7, 4][i] || 1;
      const pct = [68, 42, 85][i] || 50;
      return `
    <a class="cw no-underline" href="anime.html?id=${a.id}">
      <div class="cw-box">
        <img src="${esc(coverOf(a))}" alt="${esc(titleOf(a))}" loading="lazy" />
        <div class="cw-g"></div>
        <span class="cw-ic" style="left:4px"><iconify-icon icon="solar:info-circle-linear"></iconify-icon></span>
        <button type="button" class="cw-ic" style="right:4px" data-cwrm="1" aria-label="Remove"><iconify-icon icon="solar:close-circle-linear"></iconify-icon></button>
        <span class="cw-ep">Episode ${ep}</span>
        <div class="cw-bar"><i style="width:${pct}%"></i></div>
      </div>
    </a>`;
    })
    .join("");
  $("cwStrip")
    .querySelectorAll("[data-cwrm]")
    .forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        btn.closest(".cw")?.remove();
      });
    });
}

function renderCollage() {
  const pool = [...S.anime, ...FALLBACK].slice(0, 9);
  const cols = [0, 1, 2].map((c) => pool.filter((_, i) => i % 3 === c));
  $("collageStrips").innerHTML = cols
    .map(
      (col) =>
        `<div class="c-col">${col.map((a) => `<img src="${esc(coverOf(a))}" alt="" loading="lazy" />`).join("")}</div>`,
    )
    .join("");
  const cur = BUILDS.find((b) => b.abi === S.abi) || BUILDS[0];
  $("abiTabs").innerHTML = BUILDS.map(
    (b) =>
      `<button type="button" class="abi-tab ${b.abi === S.abi ? "on" : ""}" data-abi="${b.abi}">${b.abi}</button>`,
  ).join("");
  $("abiTabs")
    .querySelectorAll("[data-abi]")
    .forEach((el) => {
      el.addEventListener("click", () => {
        S.abi = el.dataset.abi;
        renderCollage();
      });
    });
  $("mainDlTxt").textContent = (getLang() === "en" ? "Download " : "تحميل ") + cur.abi;
  $("mainDlBtn").href = `download.html?abi=${cur.abi}`;
}

function exportMal() {
  const items = S.anime
    .slice(0, 5)
    .map(
      (a) =>
        `  <anime><series_animedb_id>${a.idMal || a.id}</series_animedb_id><series_title><![CDATA[${titleOf(a)}]]></series_title><my_status>Plan to Watch</my_status></anime>`,
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<myanimelist>\n${items}\n</myanimelist>`;
  const blob = new Blob([xml], { type: "application/xml" });
  const u = URL.createObjectURL(blob);
  const el = document.createElement("a");
  el.href = u;
  el.download = "anisora-mal-list.xml";
  document.body.appendChild(el);
  el.click();
  document.body.removeChild(el);
  URL.revokeObjectURL(u);
  toast("MAL XML exported");
}

document.addEventListener("DOMContentLoaded", async () => {
  applyHeroTitle();
  renderHero();
  renderGrid();
  renderSlices();
  renderCollage();
  $("copyRepoBtn").addEventListener("click", () => copyText(SAMPLE_REPO, "Repo URL copied"));
  $("exportMalBtn").addEventListener("click", exportMal);
  $("subSize").addEventListener("input", (e) => {
    S.subSize = Number(e.target.value);
    renderSlices();
  });
  $("subOp").addEventListener("input", (e) => {
    S.subOp = Number(e.target.value);
    renderSlices();
  });
  $("filterRow")
    .querySelectorAll("[data-f]")
    .forEach((b) => {
      b.addEventListener("click", () => {
        S.filter = b.dataset.f;
        $("filterRow")
          .querySelectorAll("[data-f]")
          .forEach((x) => x.classList.toggle("on", x === b));
        renderGrid();
      });
    });
  S.anime = await fetchAniListList();
  renderHero();
  renderGrid();
  renderSlices();
  renderCollage();
});
