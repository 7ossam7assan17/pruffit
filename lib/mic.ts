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
  return "على الآيفون: دوس على «aA» جنب عنوان الموقع → «إعدادات الموقع» → الميكروفون → «اسمح»، وبعدها اعمل refresh للصفحة. ولو مش موجود، افتح إعدادات الموبايل → Safari → الميكروفون → «اسأل» أو «اسمح».";
}

export function micErrorMessage(error: unknown): string {
  if (typeof window !== "undefined" && !window.isSecureContext) {
    return "المتصفح مش هيسمح بالميك على لينك مش آمن. افتح الموقع على https وجرّب تاني.";
  }
  const name = error instanceof Error ? error.name : "";
  if (isInAppBrowser() && (name === "NotAllowedError" || name === "PermissionDeniedError" || name === "SecurityError")) {
    return "اللينك مفتوح من جوه تطبيق (واتساب أو انستجرام)، والتطبيقات دي مش بتسمح بالميك. اضغط على «…» فوق واختار «افتح في Safari»، وبعدها جرّب تاني.";
  }
  switch (name) {
    case "NotAllowedError":
    case "PermissionDeniedError":
      return `المتصفح رافض الميك للموقع ده. ${stepsForIphone()}`;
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
    case "RecorderError":
      return "الميك اتفتح، بس المتصفح مش بيدينا الصوت. اقفل أي تطبيق تاني بيستخدم الميك وجرّب تاني، ولو المشكلة فضلت حدّث iOS أو جرّب من Chrome.";
    default:
      return `مش عارفين نفتح الميك. ${stepsForIphone()}`;
  }
}

// True when the page cannot even ask for a microphone.
export function micUnavailable(): boolean {
  return typeof window === "undefined" || !navigator.mediaDevices?.getUserMedia;
}
