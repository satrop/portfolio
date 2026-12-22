// Prints /resume/ to public/steve-portas-resume.pdf using the page's print styles.
// Run `npm run build && npm run preview` in one terminal, then `npm run pdf`.
import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto("http://localhost:4321/portfolio/resume/", { waitUntil: "networkidle" });
await page.pdf({ path: "public/steve-portas-resume.pdf", preferCSSPageSize: true, printBackground: true });
await browser.close();
console.log("Saved public/steve-portas-resume.pdf");
