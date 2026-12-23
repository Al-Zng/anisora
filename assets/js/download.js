const params = new URLSearchParams(location.search);
let activeAbi = BUILDS.some((b) => b.abi === params.get("abi")) ? params.get("abi") : "arm64-v8a";

function renderDl() {
  const ar = getLang() === "ar";
  const cur = BUILDS.find((b) => b.abi === activeAbi) || BUILDS[0];
  $("dlTitle").textContent = ar ? "تحميل AniSora" : "Download AniSora";
  $("dlDesc").textContent = ar
    ? "اختر ملف APK المناسب لمعمارية جهاز أندرويد الخاص بك."
    : "Choose the APK matching your Android device architecture.";
  $("installHead").textContent = ar ? "خطوات التثبيت" : "Install steps";
  $("installSteps").innerHTML = ar
    ? "<li>حمّل ملف APK المناسب لجهازك.</li><li>افتح الملف واسمح بالتثبيت من مصادر غير معروفة عند الطلب.</li><li>أضف مستودع الإضافات داخل الإعدادات لبدء المشاهدة.</li>"
    : "<li>Download the APK matching your device ABI.</li><li>Open the file and allow installation from unknown sources if prompted.</li><li>Add an extension repository inside Settings to load streams.</li>";
  $("dlAbiList").innerHTML = BUILDS.map(
    (b) => `
    <button type="button" class="dl-abi-item ${b.abi === activeAbi ? "on" : ""}" data-abi="${b.abi}">
      <div style="text-align:start">
        <div class="mono" style="font-weight:700;color:#fff;font-size:14px">${b.abi}</div>
        <div style="font-size:12.5px;color:var(--muted);margin-top:3px">${ar ? b.noteAr : b.noteEn}</div>
      </div>
      <span class="mono" style="font-size:12.5px;color:var(--accent)">${b.size}</span>
    </button>`,
  ).join("");
  $("dlAbiList")
    .querySelectorAll("[data-abi]")
    .forEach((el) => {
      el.addEventListener("click", () => {
        activeAbi = el.dataset.abi;
        renderDl();
      });
    });
  $("specAbi").textContent = cur.abi;
  $("specSize").textContent = cur.size;
  $("specDlBtn").href = cur.apkUrl;
  $("specDlTxt").textContent = (ar ? "تحميل " : "Download ") + cur.abi;
  if (cur.sha256) {
    $("specShaShort").textContent = `SHA-256 · ${cur.sha256.slice(0, 10)}…`;
    $("specCopySha").onclick = () => copyText(cur.sha256, ar ? "تم نسخ SHA-256" : "SHA-256 copied");
  } else {
    $("specShaShort").textContent = ar
      ? "تحقق من البصمة في GitHub"
      : "Checksums on GitHub Releases";
    $("specCopySha").onclick = () =>
      window.open("https://github.com/Al-Zng/anisora/releases", "_blank", "noopener");
  }
}
window.onLangChange = renderDl;
document.addEventListener("DOMContentLoaded", renderDl);
