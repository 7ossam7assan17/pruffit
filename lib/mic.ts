// One place that turns a microphone failure into Arabic the student can act on.
//
// The browser only tells us a name: NotAllowedError when the site has no
// permission, NotFoundError when there is no microphone, NotReadableError when
// another app holds it. iPhone Safari keeps the permission per site, so a
// student who tapped "Don't allow" once needs the aA menu or the Settings app,
// not a reload — the message has to say that.

function stepsForIphone(): string {
  return "لو الموقع مفتوح من جوه تطبيق تاني (واتساب أو انستجرام)، افتحه في Safari الأول. وعلى الآيفون: دوس على «aA» جنب عنوان الموقع → «إعدادات الموقع» → الميكروفون → «اسمح». ولو مش موجود، افتح إعدادات الموبايل → Safari → الميكروفون → «اسأل» أو «اسمح».";
}

export function micErrorMessage(error: unknown): string {
  if (typeof window !== "undefined" && !window.isSecureContext) {
    return "المتصفح مش هيسمح بالميك على لينك مش آمن. افتح الموقع على https وجرّب تاني.";
  }
  const name = error instanceof Error ? error.name : "";
  switch (name) {
    case "NotAllowedError":
    case "PermissionDeniedError":
      return `المتصفح رافض الميك للموقع ده. ${stepsForIphone()} وبعدها جرّب تاني.`;
    case "NotFoundError":
    case "DevicesNotFoundError":
      return "مفيش ميكروفون متاح على الجهاز ده. وصّل ميك أو جرّب من تليفون تاني.";
    case "NotReadableError":
    case "TrackStartError":
      return "الميك مشغول بتطبيق تاني (مكالمة أو تسجيل شغال). اقفل التطبيق التاني وجرّب تاني.";
    case "SecurityError":
      return "المتصفح مش هيسمح بالميك على لينك مش آمن. افتح الموقع على https وجرّب تاني.";
    case "AbortError":
      return "التسجيل اتقطع. جرّب تاني.";
    default:
      return `مش عارفين نفتح الميك. ${stepsForIphone()}`;
  }
}

// True when the page cannot even ask for a microphone.
export function micUnavailable(): boolean {
  return typeof window === "undefined" || !navigator.mediaDevices?.getUserMedia;
}
