const DOC = {
  en: [
    "Privacy Policy",
    "Last updated: December 2026",
    [
      [
        "Local-First Storage",
        "Your watch history, My List entries, app preferences, subtitle settings, and installed repositories are stored locally on your device.",
      ],
      [
        "Accounts & Telemetry",
        "AniSora does not operate tracking servers, does not show ads, and does not sell personal data. If you connect AniList or import/export MyAnimeList XML, communication happens directly between your device and the respective service.",
      ],
      [
        "Third-Party Services",
        "Requests to AniList GraphQL or any extension repository you manually add are subject to the privacy policies of those third parties.",
      ],
      [
        "Your Control",
        "You can export your list as XML or clear all stored app data anytime from Android Settings or inside the app.",
      ],
    ],
  ],
  ar: [
    "سياسة الخصوصية",
    "آخر تحديث: ديسمبر 2026",
    [
      [
        "تخزين محلي",
        "يتم حفظ سجل المشاهدة وقائمة My List وإعدادات الترجمة والمستودعات محلياً على جهازك فقط.",
      ],
      [
        "بدون تتبع أو إعلانات",
        "لا يجمع AniSora بيانات شخصية ولا يحتوي على إعلانات أو خوادم تتبع. عند ربط AniList أو تصدير ملف XML، يتم الاتصال مباشرة بين جهازك والخدمة المعنية.",
      ],
      [
        "الخدمات الخارجية",
        "أي طلبات تُرسل إلى AniList أو إلى الإضافات التي تضيفها يدوياً تخضع لسياسات الخصوصية الخاصة بتلك الجهات.",
      ],
      [
        "تحكم كامل",
        "يمكنك تصدير قائمتك بصيغة XML أو مسح جميع بيانات التطبيق في أي وقت من إعدادات أندرويد.",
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
