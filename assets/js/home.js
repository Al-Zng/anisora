// AniSora - AlZnjy
// https://github.com/Al-Zng/anisora

const S = {
  anime: FALLBACK.slice(),
  heroIdx: 0,
  filter: "ALL",
  src: "AniList",
  abi: "arm64-v8a",
  subSize: 105,
  subOp: 65,
};

const LB = {
  items: [],
  idx: 0,
  isOpen: false,
  touchStartX: 0,
  touchEndX: 0,
};

function applyHeroTitle() {
  const el = $("heroTitleEl");
  if (!el) return;
  el.innerHTML = getLang() === "ar" ? "تابع الأنمي على أندرويد." : "Watch anime on Android.";
}

window.onLangChange = () => {
  applyHeroTitle();
  renderCollage();
  if (LB.isOpen) updateLightboxView();
  updateCarouselArrows();
  updatePosterArrows();
};

function renderSectionBgs() {
  const pool = S.anime.length ? S.anime : FALLBACK;
  const full = [...pool, ...FALLBACK];
  document.querySelectorAll("[data-sec-bg]").forEach((el) => {
    const seed = Number(el.dataset.secBg) || 0;
    const offset = (seed * 3) % Math.max(1, full.length);
    const rotated = [...full.slice(offset), ...full.slice(0, offset)].slice(0, 16);
    el.innerHTML = rotated
      .map((a) => `<img src="${esc(coverOf(a))}" alt="" loading="lazy" />`)
      .join("");
  });
}

function renderHero() {
  const pool = S.anime.length ? S.anime : FALLBACK;
  const bgPool = [...pool, ...FALLBACK].slice(0, 18);
  $("heroBgGrid").innerHTML = bgPool
    .map((a) => `<img src="${esc(coverOf(a))}" alt="" loading="lazy" />`)
    .join("");
  renderSectionBgs();
}

function renderGrid() {
  let list = S.anime;
  if (S.filter === "MOVIE") list = list.filter((a) => a.format === "MOVIE");
  else if (S.filter !== "ALL") list = list.filter((a) => (a.genres || []).includes(S.filter));
  if (!list.length) list = S.anime.slice(0, 6);
  $("posterGrid").innerHTML = list
    .slice(0, 16)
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
  toast(getLang() === "ar" ? "تم تصدير ملف MAL XML" : "MAL XML exported");
}

function getScrollStep() {
  const track = $("shotsTrack");
  if (!track) return 320;
  return Math.max(260, Math.round(track.clientWidth * 0.72));
}

function scrollCarousel(dir) {
  const track = $("shotsTrack");
  if (!track) return;
  const isRtl = document.documentElement.dir === "rtl";
  const step = getScrollStep();
  const delta = dir * step * (isRtl ? -1 : 1);
  track.scrollBy({ left: delta, behavior: "smooth" });
}

function updateCarouselArrows() {
  const track = $("shotsTrack");
  if (!track) return;
  const prevBtn = $("shotsPrev");
  const nextBtn = $("shotsNext");
  const floatPrev = $("shotsFloatPrev");
  const floatNext = $("shotsFloatNext");
  const isRtl = document.documentElement.dir === "rtl";
  const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);

  if (maxScroll <= 4) {
    [prevBtn, nextBtn, floatPrev, floatNext].forEach((b) => {
      if (b) b.disabled = true;
    });
    return;
  }

  let atStart, atEnd;
  if (isRtl) {
    const sl = Math.abs(track.scrollLeft);
    atStart = sl <= 4;
    atEnd = sl >= maxScroll - 4;
  } else {
    atStart = track.scrollLeft <= 4;
    atEnd = track.scrollLeft >= maxScroll - 4;
  }

  [prevBtn, floatPrev].forEach((b) => {
    if (b) b.disabled = atStart;
  });
  [nextBtn, floatNext].forEach((b) => {
    if (b) b.disabled = atEnd;
  });
}


function updatePosterArrows() {
  const track = $("posterGrid");
  const prevBtn = $("posterPrev");
  const nextBtn = $("posterNext");
  if (!track || !prevBtn || !nextBtn) return;
  const isRtl = document.documentElement.dir === "rtl";
  const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
  if (maxScroll <= 4) {
    prevBtn.disabled = true;
    nextBtn.disabled = true;
    return;
  }
  const sl = isRtl ? Math.abs(track.scrollLeft) : track.scrollLeft;
  prevBtn.disabled = sl <= 4;
  nextBtn.disabled = sl >= maxScroll - 4;
}

function updateCwArrows() {
  const track = $("cwStrip");
  const prevBtn = $("cwPrev");
  const nextBtn = $("cwNext");
  if (!track || !prevBtn || !nextBtn) return;
  const isRtl = document.documentElement.dir === "rtl";
  const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
  const sl = isRtl ? Math.abs(track.scrollLeft) : track.scrollLeft;
  prevBtn.disabled = maxScroll <= 4 || sl <= 4;
  nextBtn.disabled = maxScroll <= 4 || sl >= maxScroll - 4;
}

function initPosterCarousel() {
  const track = $("posterGrid");
  if (!track) return;
  const step = (dir) => {
    const isRtl = document.documentElement.dir === "rtl";
    const dist = Math.max(240, Math.round(track.clientWidth * 0.72));
    track.scrollBy({ left: dir * dist * (isRtl ? -1 : 1), behavior: "smooth" });
  };
  $("posterPrev")?.addEventListener("click", () => step(-1));
  $("posterNext")?.addEventListener("click", () => step(1));
  track.addEventListener("scroll", updatePosterArrows, { passive: true });
  window.addEventListener("resize", updatePosterArrows);

  let isDown = false;
  let startX = 0;
  let scrollStart = 0;
  let dragged = false;
  track.addEventListener("mousedown", (e) => {
    if (e.button !== 0) return;
    isDown = true;
    dragged = false;
    startX = e.pageX;
    scrollStart = track.scrollLeft;
    track.classList.add("dragging");
  });
  window.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    const dx = e.pageX - startX;
    if (Math.abs(dx) > 6) dragged = true;
    if (dragged) {
      e.preventDefault();
      track.scrollLeft = scrollStart - dx;
    }
  });
  window.addEventListener("mouseup", () => {
    if (!isDown) return;
    isDown = false;
    track.classList.remove("dragging");
  });
  track.addEventListener("click", (e) => {
    if (dragged) {
      e.preventDefault();
      e.stopPropagation();
      dragged = false;
    }
  }, true);
}

function initCwCarousel() {
  const track = $("cwStrip");
  if (!track) return;
  const step = (dir) => {
    const isRtl = document.documentElement.dir === "rtl";
    const dist = Math.max(220, Math.round(track.clientWidth * 0.72));
    track.scrollBy({ left: dir * dist * (isRtl ? -1 : 1), behavior: "smooth" });
  };
  $("cwPrev")?.addEventListener("click", () => step(-1));
  $("cwNext")?.addEventListener("click", () => step(1));
  track.addEventListener("scroll", updateCwArrows, { passive: true });
  window.addEventListener("resize", updateCwArrows);
  setTimeout(updateCwArrows, 120);
}

function initCarousel() {
  const track = $("shotsTrack");
  if (!track) return;

  $("shotsPrev")?.addEventListener("click", () => scrollCarousel(-1));
  $("shotsNext")?.addEventListener("click", () => scrollCarousel(1));
  $("shotsFloatPrev")?.addEventListener("click", () => scrollCarousel(-1));
  $("shotsFloatNext")?.addEventListener("click", () => scrollCarousel(1));

  track.addEventListener("scroll", updateCarouselArrows, { passive: true });
  window.addEventListener("resize", updateCarouselArrows);

  let isDown = false;
  let startX = 0;
  let scrollStart = 0;
  let dragged = false;

  track.addEventListener("mousedown", (e) => {
    if (e.button !== 0) return;
    isDown = true;
    dragged = false;
    startX = e.pageX;
    scrollStart = track.scrollLeft;
    track.classList.add("dragging");
  });

  window.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    const dx = e.pageX - startX;
    if (Math.abs(dx) > 6) dragged = true;
    if (dragged) {
      e.preventDefault();
      track.scrollLeft = scrollStart - dx;
    }
  });

  window.addEventListener("mouseup", () => {
    if (!isDown) return;
    isDown = false;
    track.classList.remove("dragging");
  });

  track.addEventListener(
    "click",
    (e) => {
      if (dragged) {
        e.preventDefault();
        e.stopPropagation();
        dragged = false;
      }
    },
    true,
  );

  setTimeout(updateCarouselArrows, 120);
}

function initRailDrag() {
  const rails = document.querySelectorAll(".cw-strip-exact, .sc-row, .ep-rail");
  rails.forEach((rail) => {
    let isDown = false;
    let startX = 0;
    let scrollStart = 0;
    let dragged = false;

    rail.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return;
      isDown = true;
      dragged = false;
      startX = e.pageX;
      scrollStart = rail.scrollLeft;
      rail.classList.add("dragging");
    });
    window.addEventListener("mousemove", (e) => {
      if (!isDown) return;
      const dx = e.pageX - startX;
      if (Math.abs(dx) > 6) dragged = true;
      if (dragged) {
        e.preventDefault();
        rail.scrollLeft = scrollStart - dx;
      }
    });
    window.addEventListener("mouseup", () => {
      if (!isDown) return;
      isDown = false;
      rail.classList.remove("dragging");
    });
    rail.addEventListener("click", (e) => {
      if (dragged) {
        e.preventDefault();
        e.stopPropagation();
        dragged = false;
      }
    }, true);
  });
}

function titleForItem(item) {
  const lang = getLang();
  const dict = I18N[lang] || I18N.en;
  return (item.titleKey && dict[item.titleKey]) || item.fallbackTitle || "";
}

function buildLightboxThumbs() {
  const wrap = $("lbThumbs");
  if (!wrap) return;
  wrap.innerHTML = LB.items
    .map(
      (it, i) => `
      <button type="button" class="lb-thumb ${i === LB.idx ? "on" : ""}" data-lb-idx="${i}" aria-label="${esc(titleForItem(it))}">
        <img src="${esc(it.thumbSrc || it.src)}" alt="" loading="lazy" />
      </button>`,
    )
    .join("");
  wrap.querySelectorAll("[data-lb-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      LB.idx = Number(btn.dataset.lbIdx);
      updateLightboxView();
    });
  });
}

function updateLightboxView() {
  const item = LB.items[LB.idx];
  if (!item) return;
  const img = $("lbImg");
  const titleEl = $("lbTitle");
  const counterEl = $("lbCounter");

  img.style.opacity = "0";
  img.src = item.fullSrc || item.src;
  const t = titleForItem(item);
  img.alt = t;
  titleEl.textContent = t;
  counterEl.textContent = `${LB.idx + 1} / ${LB.items.length}`;

  requestAnimationFrame(() => {
    img.style.opacity = "1";
  });

  const wrap = $("lbThumbs");
  if (wrap) {
    wrap.querySelectorAll(".lb-thumb").forEach((el, i) => {
      el.classList.toggle("on", i === LB.idx);
      if (i === LB.idx) {
        el.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    });
  }
}

function openLightbox(index) {
  const lb = $("lightbox");
  if (!lb || !LB.items.length) return;
  LB.idx = (index + LB.items.length) % LB.items.length;
  LB.isOpen = true;
  buildLightboxThumbs();
  updateLightboxView();
  lb.classList.add("open");
  lb.setAttribute("aria-hidden", "false");
  document.body.classList.add("lb-lock");
}

function closeLightbox() {
  const lb = $("lightbox");
  if (!lb) return;
  LB.isOpen = false;
  lb.classList.remove("open");
  lb.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lb-lock");
}

function stepLightbox(delta) {
  if (!LB.items.length) return;
  LB.idx = (LB.idx + delta + LB.items.length) % LB.items.length;
  updateLightboxView();
}

function initLightbox() {
  const triggers = Array.from(document.querySelectorAll(".shot-trigger"));
  LB.items = triggers.map((btn) => {
    const img = btn.querySelector("img");
    const thumbSrc = img ? img.getAttribute("src") : "";
    return {
      src: thumbSrc,
      thumbSrc,
      fullSrc: btn.dataset.fullSrc || thumbSrc,
      titleKey: btn.dataset.titleKey || "",
      fallbackTitle: img ? img.getAttribute("alt") : "",
    };
  });

  triggers.forEach((btn, idx) => {
    btn.addEventListener("click", () => openLightbox(idx));
  });

  document.querySelectorAll(".half-shot").forEach((img) => {
    img.style.cursor = "zoom-in";
    img.addEventListener("click", () => {
      const src = img.getAttribute("src") || "";
      let idx = LB.items.findIndex((it) => it.src === src);
      if (idx === -1) {
        if (src.includes("sources")) idx = 6;
        else if (src.includes("player")) idx = 4;
        else if (src.includes("continue")) idx = 2;
        else if (src.includes("mylist")) idx = 5;
        else idx = 0;
      }
      openLightbox(idx);
    });
  });

  $("lbClose")?.addEventListener("click", closeLightbox);
  $("lbPrev")?.addEventListener("click", () => stepLightbox(-1));
  $("lbNext")?.addEventListener("click", () => stepLightbox(1));
  document.querySelectorAll("[data-lb-close]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });

  window.addEventListener("keydown", (e) => {
    if (!LB.isOpen) return;
    const isRtl = document.documentElement.dir === "rtl";
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft") stepLightbox(isRtl ? 1 : -1);
    else if (e.key === "ArrowRight") stepLightbox(isRtl ? -1 : 1);
  });

  const stage = $("lbImgWrap");
  if (stage) {
    stage.addEventListener(
      "touchstart",
      (e) => {
        LB.touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true },
    );
    stage.addEventListener(
      "touchend",
      (e) => {
        LB.touchEndX = e.changedTouches[0].screenX;
        const diff = LB.touchEndX - LB.touchStartX;
        if (Math.abs(diff) > 45) {
          const isRtl = document.documentElement.dir === "rtl";
          if (diff < 0) stepLightbox(isRtl ? -1 : 1);
          else stepLightbox(isRtl ? 1 : -1);
        }
      },
      { passive: true },
    );
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  applyHeroTitle();
  renderHero();
  renderGrid();
  renderSlices();
  renderCollage();
  initCarousel();
  initPosterCarousel();
  initRailDrag();
  initCwCarousel();
  initLightbox();

  $("copyRepoBtn").addEventListener("click", () =>
    copyText(SAMPLE_REPO, getLang() === "ar" ? "تم نسخ رابط المستودع" : "Repo URL copied"),
  );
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
        $("posterGrid").scrollLeft = 0;
        setTimeout(updatePosterArrows, 60);
      });
    });

  S.anime = await fetchAniListList();
  renderHero();
  renderGrid();
  renderSlices();
  renderCollage();
  setTimeout(updatePosterArrows, 120);
  setTimeout(updateCwArrows, 120);
});
