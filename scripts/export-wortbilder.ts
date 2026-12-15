import { mkdirSync, writeFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { WORTBILDER, ALL_WORTBILDER } from "../lib/wortbilder-data";
import { WORTBILDER_EXTRA } from "../lib/wortbilder-extra";
import { WortIcon } from "../lib/wortbilder-icons";

const directory = "public/wortbilder";
mkdirSync(directory, { recursive: true });
for (const icon of new Set([...WORTBILDER, ...WORTBILDER_EXTRA].map((item) => item.icon))) {
  const svg = renderToStaticMarkup(createElement(WortIcon, { icon }))
    .replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ')
    .replace(/ role="img" aria-label="[^"]*"/, "");
  writeFileSync(`${directory}/${icon}.svg`, svg);
}
console.log(`${ALL_WORTBILDER.length} words`);
