const DOC = {
  en: [
    "Disclaimer",
    "Last updated: December 2026",
    [
      [
        "No Hosted Media",
        "AniSora does not host, store, upload, or distribute any anime episodes, videos, or copyrighted media files on its own servers.",
      ],
      [
        "Metadata & Extensions",
        "Titles, descriptions, posters, banners, and schedules are fetched from public AniList metadata. Video streams only load from third-party Aniyomi-compatible repositories explicitly added by the user.",
      ],
      [
        "Trademarks",
        "All anime titles, artwork, MyAnimeList, AniList, and Android names belong to their respective owners and are referenced strictly for identification and compatibility.",
      ],
    ],
  ],
  ar: [
    "إخلاء المسؤولية",
    "آخر تحديث: ديسمبر 2026",
    [
      [
        "لا نستضيف أي محتوى مرئي",
        "لا يقوم AniSora باستضافة أو تخزين أو رفع أو توزيع أي حلقات أو فيديوهات أو مواد محمية بحقوق النشر على أي خادم تابع له.",
      ],
      [
        "البيانات والمصادر",
        "العناوين والصور والتقييمات والمواعيد تُجلب من AniList. أما روابط التشغيل فتأتي فقط من مستودعات الطرف الثالث التي يضيفها المستخدم بنفسه.",
      ],
      [
        "العلامات التجارية",
        "جميع أسماء الأنمي والصور وشعارات MyAnimeList وAniList وAndroid مملوكة لأصحابها، وتُذكر لأغراض التعريف والتوافق فقط.",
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
