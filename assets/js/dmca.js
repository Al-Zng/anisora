const DOC = {
  en: [
    "DMCA & Copyright",
    "Last updated: December 2026",
    [
      [
        "Content Removal",
        "Because AniSora does not host any video files, we cannot directly remove streams hosted by independent third-party websites or extension repositories.",
      ],
      [
        "Where to Send Notices",
        "Copyright holders should send DMCA takedown notices directly to the hosting provider or repository maintainer serving the material in question.",
      ],
      [
        "Site Issues",
        "If you believe any text, logo, or asset directly inside this website infringes your copyright, please contact the repository owner via the official GitHub repo (https://github.com/Al-Zng/anisora) so it can be reviewed promptly.",
      ],
    ],
  ],
  ar: [
    "حقوق النشر (DMCA)",
    "آخر تحديث: ديسمبر 2026",
    [
      [
        "إزالة المحتوى",
        "بما أن AniSora لا يستضيف أي ملفات فيديو، فلا يمكننا إزالة روابط البث المستضافة لدى مواقع أو مستودعات طرف ثالث مستقلة.",
      ],
      [
        "الجهة المختصة",
        "يجب إرسال طلبات إزالة المحتوى (DMCA) مباشرة إلى مزود الاستضافة أو مالك المستودع الذي يعرض المادة المعنية.",
      ],
      [
        "محتوى هذا الموقع",
        "إذا كنت تعتقد أن أي نص أو صورة داخل هذا الموقع تنتهك حقوق النشر الخاصة بك، يمكنك التواصل عبر صفحة الإصدارات الرسمية (https://github.com/Al-Zng/anisora) لمراجعتها فوراً.",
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
