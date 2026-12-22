// Saves scripts/og-image.html as public/og-image.png, the picture shown when the site is shared.
import { chromium } from "playwright";

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(new URL("./og-image.html", import.meta.url).href);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: "public/og-image.png" });
await browser.close();
console.log("Saved public/og-image.png");
