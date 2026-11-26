// Takes the phone-sized screenshot that goes in the first outreach text.
// Usage: node template/preview.cjs <slug>   ->  dist/<slug>/preview-phone.png
const { chromium } = require("playwright");
const path = require("node:path");

(async () => {
  const slug = process.argv[2];
  if (!slug) throw new Error("usage: node template/preview.cjs <slug>");
  const dir = path.join(__dirname, "..", "dist", slug);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await page.goto("file://" + path.join(dir, "index.html"));
  await page.addStyleTag({ content: ".sticky{display:none}" }); // the fixed bar floats mid-image otherwise
  await page.screenshot({ path: path.join(dir, "preview-phone.png"), clip: { x: 0, y: 0, width: 390, height: 1100 } });
  await browser.close();
  console.log("wrote", path.join(dir, "preview-phone.png"));
})();
