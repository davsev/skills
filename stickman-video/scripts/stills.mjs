// usage: node stills.mjs <bundleDir> <compId> <outDir> <t1> <t2> ...
import { openBrowser, selectComposition, renderStill } from "@remotion/renderer";
import fs from "node:fs";
const [, , serveUrl, id, out, ...ts] = process.argv;
fs.mkdirSync(out, { recursive: true });
const browser = await openBrowser("chrome");
const composition = await selectComposition({ serveUrl, id, puppeteerInstance: browser });
let i = 0;
for (const t of ts) {
  i++;
  const file = `${out}/${String(i).padStart(2, "0")}.jpg`;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      await renderStill({ serveUrl, composition, output: file, frame: Math.round(Number(t) * 30), scale: 0.25, imageFormat: "jpeg", puppeteerInstance: browser, timeoutInMilliseconds: 60000, overwrite: true });
      break;
    } catch (e) { console.error("fail", t, String(e).slice(0, 200)); }
  }
}
await browser.close({ silent: true });
console.log("done", i);
process.exit(0);
