import { chromium } from "playwright";

const OUT = "C:/Users/T-GAMER/AppData/Local/Temp/opencode/play";
const browser = await chromium.connectOverCDP("http://127.0.0.1:9222");
const context = browser.contexts()[0];
const page = context.pages().find(p => p.url().includes("play.google.com")) ?? context.pages()[0];

const app = page.getByText("Muslim Plus", { exact: false }).first();
if (await app.count()) {
  await app.click().catch(() => {});
  await page.waitForTimeout(8000);
}
console.log("URL app:", page.url());
const body = await page.innerText("body").catch(() => "");
console.log("Trecho:", body.replace(/\s+/g, " ").slice(0, 600));
await page.screenshot({ path: `${OUT}/app.png`, fullPage: false });
await browser.close();
