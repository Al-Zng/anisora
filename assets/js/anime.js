const LAYOUTS = [
  ["classic_poster", "Classic Poster"],
  ["compact_poster", "Compact Poster"],
  ["wide_hero", "Wide Hero"],
  ["minimal", "Minimal"],
  ["editorial", "Editorial"],
  ["cinema", "Cinema"],
];
let currentLayout = "classic_poster";
let activeAnime = FALLBACK[0];

function renderAnimePage() {
  const anime = activeAnime;
  const title = titleOf(anime);
  const cover = coverOf(anime);
  const banner = bannerOf(anime);
  const desc = stripHtml(anime.description) || "";
  const epCount = Math.min(6, epOf(anime));
  const meta = [
    anime.seasonYear,
    anime.format,
    `${epOf(anime)} EP`,
    anime.averageScore ? `${(anime.averageScore / 10).toFixed(1)}` : "",
  ]
    .filter(Boolean)
    .join(" · ");

  document.title = `${title} — AniSora`;
  $("aBanner").src = banner;
  $("layoutBar").innerHTML = LAYOUTS.map(
    ([key, label]) =>
      `<button type="button" class="layout-btn ${currentLayout === key ? "on" : ""}" data-ly="${key}">${label}</button>`,
  ).join("");
  $("layoutBar")
    .querySelectorAll("[data-ly]")
    .forEach((btn) => {
      btn.addEventListener("click", () => {
        currentLayout = btn.dataset.ly;
        renderAnimePage();
      });
    });

  const episodeCards = Array.from(
    { length: epCount },
    (_, idx) => `
    <div class="ep-card-page">
      <img src="${esc(banner)}" alt="" loading="lazy" />
      <div class="ep-meta"><span>Episode ${idx + 1}</span><small>24 min · HD</small></div>
    </div>`,
  ).join("");

  const episodeRows = Array.from(
    { length: epCount },
    (_, idx) => `
    <div class="ly-ep-row">
      <span>Episode ${idx + 1}</span>
      <small style="color:var(--muted)">24 min · HD</small>
    </div>`,
  ).join("");

  let markup = "";
  switch (currentLayout) {
    case "compact_poster":
      markup = `
        <div class="ly-compact">
          <img src="${esc(cover)}" alt="${esc(title)}" />
          <div style="min-width:0;flex:1">
            <div style="font-size:12.5px;color:var(--accent);margin-bottom:4px">${esc(meta)}</div>
            <h1 class="font-display" style="margin:0;font-size:clamp(22px,3.5vw,32px);color:#fff">${esc(title)}</h1>
            <p style="margin:8px 0 14px;font-size:14px;line-height:1.55;color:var(--muted)">${esc(desc)}</p>
            <a class="btn-primary" href="download.html" style="height:40px;padding:0 20px;font-size:13.5px">Download APK</a>
          </div>
        </div>
        <div class="ly-ep-list">${episodeRows}</div>`;
      break;

    case "wide_hero":
      markup = `
        <div style="text-align:center;max-width:720px;margin:0 auto">
          <div style="font-size:13px;color:var(--accent);margin-bottom:8px">${esc(meta)}</div>
          <h1 class="font-display" style="margin:0;font-size:clamp(32px,5.2vw,52px);color:#fff">${esc(title)}</h1>
          <p style="margin:14px auto 22px;font-size:15px;line-height:1.7;color:rgba(244,244,246,0.82)">${esc(desc)}</p>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
            <a class="btn-primary" href="download.html">Download AniSora</a>
            <a class="btn-glass" href="https://anilist.co/anime/${anime.id}" target="_blank" rel="noopener">AniList</a>
          </div>
        </div>
        <div class="ep-grid-page">${episodeCards}</div>`;
      break;

    case "minimal":
      markup = `
        <div style="max-width:760px">
          <div style="font-size:12.5px;color:var(--subtle);margin-bottom:8px">${esc(meta)}</div>
          <h1 class="font-display" style="margin:0;font-size:clamp(28px,4.2vw,40px);color:#fff">${esc(title)}</h1>
          <p style="margin:12px 0 20px;font-size:15px;line-height:1.75;color:rgba(244,244,246,0.82)">${esc(desc)}</p>
          <a href="download.html" style="color:var(--accent);font-weight:700;font-size:14px;text-decoration:none">Get AniSora v1.0.0 →</a>
          <div class="ly-ep-list">${episodeRows}</div>
        </div>`;
      break;

    case "editorial":
      markup = `
        <div class="ly-editorial">
          <aside class="ly-aside">
            <div class="anime-poster-lg" style="margin-bottom:14px"><img src="${esc(cover)}" alt="${esc(title)}" /></div>
            <div class="dl-spec-row"><span>Format</span><span>${esc(anime.format || "TV")}</span></div>
            <div class="dl-spec-row"><span>Year</span><span>${esc(anime.seasonYear || "-")}</span></div>
            <div class="dl-spec-row"><span>Episodes</span><span>${epOf(anime)}</span></div>
            <div class="dl-spec-row"><span>Score</span><span>${anime.averageScore ? (anime.averageScore / 10).toFixed(1) : "-"}</span></div>
          </aside>
          <div>
            <h1 class="font-display" style="margin:0;font-size:clamp(28px,4.5vw,44px);color:#fff">${esc(title)}</h1>
            <p style="margin:14px 0 22px;font-size:15px;line-height:1.75;color:rgba(244,244,246,0.82)">${esc(desc)}</p>
            <a class="btn-primary" href="download.html">Download APK</a>
            <div class="ly-ep-list">${episodeRows}</div>
          </div>
        </div>`;
      break;

    case "cinema":
      markup = `
        <div class="ly-cinema-stage">
          <img src="${esc(banner)}" alt="" />
          <div class="ly-cinema-scrim"></div>
          <div class="ly-cinema-content">
            <div style="font-size:12.5px;color:var(--accent);margin-bottom:6px">${esc(meta)}</div>
            <h1 class="font-display" style="margin:0;font-size:clamp(30px,5vw,48px);color:#fff">${esc(title)}</h1>
            <p style="margin:12px 0 18px;font-size:14.5px;line-height:1.65;color:rgba(244,244,246,0.85)">${esc(desc)}</p>
            <a class="btn-primary" href="download.html">Watch in AniSora</a>
          </div>
        </div>
        <div class="ep-grid-page">${episodeCards}</div>`;
      break;

    default:
      markup = `
        <div class="anime-main-grid">
          <div class="anime-poster-lg"><img src="${esc(cover)}" alt="${esc(title)}" /></div>
          <div>
            <div style="font-size:13px;color:var(--accent);margin-bottom:8px">${esc(meta)}</div>
            <h1 class="font-display" style="margin:0;font-size:clamp(28px,4.5vw,44px);color:#fff">${esc(title)}</h1>
            <p style="margin:14px 0 22px;font-size:15px;line-height:1.7;color:rgba(244,244,246,0.82)">${esc(desc)}</p>
            <div style="display:flex;gap:12px;flex-wrap:wrap">
              <a class="btn-primary" href="download.html">Download AniSora APK</a>
              <a class="btn-glass" href="https://anilist.co/anime/${anime.id}" target="_blank" rel="noopener">Open on AniList</a>
            </div>
          </div>
        </div>
        <div class="ep-grid-page">${episodeCards}</div>`;
  }

  $("animeContent").innerHTML = markup;
}

document.addEventListener("DOMContentLoaded", async () => {
  const id = new URLSearchParams(location.search).get("id") || "154587";
  activeAnime = FALLBACK.find((item) => String(item.id) === String(id)) || FALLBACK[0];
  renderAnimePage();
  activeAnime = await fetchAniListById(id);
  renderAnimePage();
});
