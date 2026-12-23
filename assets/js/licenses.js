const DOC = {
  en: [
    "Open Source Licenses",
    "Version 1.0.0",
    [
      ["Core Stack", "Built for Android with Kotlin and Jetpack Compose."],
      [
        "Public APIs & Standards",
        "Uses the public AniList GraphQL API for metadata and supports standard MyAnimeList XML import/export formatting.",
      ],
      [
        "UI Assets",
        "Icons provided by Iconify (Solar & Simple Icons). Display typography uses Edio Sans alongside Plus Jakarta Sans, Inter, and IBM Plex Sans Arabic.",
      ],
    ],
  ],
  ar: [
    "تراخيص المصادر المفتوحة",
    "الإصدار 1.0.0",
    [
      ["التقنيات الأساسية", "مبني لنظام Android باستخدام Kotlin وJetpack Compose."],
      [
        "الواجهات والمعايير",
        "يستخدم واجهة AniList GraphQL العامة للبيانات، ويدعم صيغة استيراد وتصدير XML القياسية الخاصة بـ MyAnimeList.",
      ],
      [
        "الخطوط والأيقونات",
        "الأيقونات عبر Iconify (Solar & Simple Icons). الخطوط: Edio Sans وPlus Jakarta Sans وInter وIBM Plex Sans Arabic.",
      ],
    ],
  ],
};
function renderDoc() {
  const [title, date, secs] = DOC[getLang()];
  $("docMount").innerHTML =
    `<h1>${esc(title)}</h1><div class="doc-meta">${esc(date)}</div>` +
    secs
      .map(([h, p]) => `<section class="doc-sec"><h2>${esc(h)}</h2><p>${esc(p)}</p></section>`)
      .join("");
}
window.onLangChange = renderDoc;
document.addEventListener("DOMContentLoaded", renderDoc);
