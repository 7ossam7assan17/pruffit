// A German word inside an Arabic sentence is reordered by the browser's bidi
// algorithm: «وdie Lampe» comes out as «dieg». Every Latin run is wrapped in an
// isolate (FSI…PDI) so it keeps its own direction and its own place.
const LATIN = /[A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß0-9'’.-]*(?:[ \t]+[A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß0-9'’.-]*)*/g;

export function arMitDeutsch(text: string): string {
  if (!text) return text;
  return text.replace(LATIN, (treffer) => {
    // A full stop that ends the Arabic sentence stays outside the isolate, so it
    // sits at the end of the line and not against the German word.
    const punkt = treffer.endsWith(".") ? "." : "";
    const kern = punkt ? treffer.slice(0, -1) : treffer;
    return `\u2068${kern}\u2069${punkt}`;
  });
}
