const DOC = {
  en: [
    "Terms of Use",
    "Last updated: December 2026",
    [
      [
        "Acceptance",
        "By downloading or using AniSora (v1.0.0), you agree to these terms. If you do not agree, do not install or use the application.",
      ],
      [
        "What AniSora Provides",
        "AniSora is a client application for Android that displays anime metadata from public APIs (such as AniList) and allows users to manage personal watchlists and install third-party extension repositories at their own discretion.",
      ],
      [
        "User Responsibility",
        "You are solely responsible for any repositories, extensions, or external media sources you add to AniSora and for ensuring your use complies with local laws in your jurisdiction.",
      ],
      [
        "No Warranty",
        'AniSora is provided "as is" without warranties of any kind, express or implied. We do not guarantee uninterrupted availability or compatibility with third-party extensions.',
      ],
    ],
  ],
  ar: [
    "شروط الاستخدام",
    "آخر تحديث: ديسمبر 2026",
    [
      [
        "القبول",
        "بتحميل أو استخدام AniSora (v1.0.0) فإنك توافق على هذه الشروط. إذا لم توافق، يرجى عدم تثبيت التطبيق أو استخدامه.",
      ],
      [
        "طبيعة التطبيق",
        "AniSora هو تطبيق عميل لأندرويد يعرض بيانات الأنمي من واجهات عامة مثل AniList، ويتيح لك إدارة قوائم المشاهدة وإضافة مستودعات إضافات خارجية باختيارك.",
      ],
      [
        "مسؤولية المستخدم",
        "أنت وحدك المسؤول عن أي مستودعات أو إضافات أو مصادر خارجية تقوم بإضافتها إلى التطبيق، وعن توافق استخدامك مع القوانين المحلية في بلدك.",
      ],
      [
        "بدون ضمانات",
        'يُقدَّم التطبيق "كما هو" دون أي ضمانات صريحة أو ضمنية، ولا نضمن استمرار عمل الإضافات أو المصادر الخارجية.',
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
