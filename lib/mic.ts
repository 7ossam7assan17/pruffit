// One place that turns a microphone failure into Arabic the student can act on.
//
// The browser only tells us a name: NotAllowedError when the site has no
// permission, NotFoundError when there is no microphone, NotReadableError when
// another app holds it. Two cases are worth naming exactly, because the fix is
// different: a link opened inside WhatsApp or Instagram (those browsers deny the
// microphone and there is nothing to allow), and iPhone Safari, which keeps the
// permission per site and needs the aA menu or the Settings app.

const IOS = /iPad|iPhone|iPod/;
const IN_APP = /(Instagram|FBAN|FBAV|FB_IAB|WhatsApp|Line\/|Twitter|MicroMessenger|Snapchat|TikTok|LinkedInApp)/i;

export function isIos(): boolean {
  if (typeof navigator === "undefined") return false;
  return IOS.test(navigator.userAgent || "");
}

export function isInAppBrowser(): boolean {
  if (typeof navigator === "undefined") return false;
  return IN_APP.test(navigator.userAgent || "");
}

function stepsForIphone(): string {
  return "على الآيفون: اضغط على «aA» بجوار عنوان الموقع ← «إعدادات الموقع» ← الميكروفون ← «اسمح»، ثم أعد تحميل الصفحة. وإن لم يوجد، افتح إعدادات الهاتف ← Safari ← الميكروفون ← «اسأل» أو «اسمح».";
}

export function micErrorMessage(error: unknown): string {
  if (typeof window !== "undefined" && !window.isSecureContext) {
    return "المتصفح لن يسمح بالميكروفون على رابط غير آمن. افتح الموقع على https وحاول مرة أخرى.";
  }
  const name = error instanceof Error ? error.name : "";
  if (isInAppBrowser() && (name === "NotAllowedError" || name === "PermissionDeniedError" || name === "SecurityError")) {
    return "الرابط مفتوح من داخل تطبيق (واتساب أو انستجرام)، وهذه التطبيقات لا تسمح بالميكروفون. اضغط على «…» أعلى واختر «افتح في Safari»، ثم حاول مرة أخرى.";
  }
  switch (name) {
    case "NotAllowedError":
    case "PermissionDeniedError":
      return `المتصفح رافض الميك لهذا الموقع. ${stepsForIphone()}`;
    case "NotFoundError":
    case "DevicesNotFoundError":
      return "لا يوجد ميكروفون متاح على هذا الجهاز. وصّل ميكروفونًا أو حاول من هاتف آخر.";
    case "NotReadableError":
    case "TrackStartError":
      return "الميكروفون مشغول بتطبيق آخر (مكالمة أو تسجيل يعمل). أغلق التطبيق الآخر وجرّب مرة أخرى.";
    case "SecurityError":
      return "المتصفح لن يسمح بالميكروفون على رابط غير آمن. افتح الموقع على https وحاول مرة أخرى.";
    case "AbortError":
      return "التسجيل اتقطع. جرّب مرة أخرى.";
    case "RecorderError":
      return "الميكروفون فُتح، لكن المتصفح لا يعطينا الصوت. أغلق أي تطبيق آخر يستخدم الميكروفون وحاول مرة أخرى، ولو استمرت المشكلة حدّث iOS أو حاول من Chrome.";
    default:
      return `لا نستطيع فتح الميك. ${stepsForIphone()}`;
  }
}

// The raw answer from the browser, shown small under the Arabic message. We
// cannot test an iPhone from here, so the page reports what the device said:
// the error name, whether the tap was still a user gesture, and how long after
// the tap the request went out.
export function describeMicFailure(error: unknown, startedAt?: number): string {
  const name = error instanceof Error ? error.name : "Unknown";
  const message = error instanceof Error ? error.message : String(error);
  const parts = [name];
  if (message) parts.push(message);
  if (typeof navigator !== "undefined") {
    const activation = (navigator as unknown as { userActivation?: { isActive: boolean } }).userActivation;
    if (activation) parts.push(`gesture=${activation.isActive ? "active" : "lost"}`);
    if (navigator.mediaDevices) parts.push(`secure=${String(window.isSecureContext)}`);
    parts.push(`origin=${window.location.origin}`);
  }
  if (typeof startedAt === "number" && typeof performance !== "undefined") {
    parts.push(`+${Math.round(performance.now() - startedAt)}ms`);
  }
  return parts.join(" · ");
}

// True when the page cannot even ask for a microphone.
export function micUnavailable(): boolean {
  return typeof window === "undefined" || !navigator.mediaDevices?.getUserMedia;
}
