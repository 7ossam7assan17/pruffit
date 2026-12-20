// Runs before anything paints. The choice lives on the device, so the browser
// can set the right theme on the first frame instead of flashing white first.
const THEME_SCRIPT = `(function(){
  try {
    var saved = localStorage.getItem("pruffit.theme");
    var dark = saved === "dark" || (saved !== "light" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  } catch (error) {
    document.documentElement.dataset.theme = "light";
  }
})();`;

export default function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />;
}
