import { chromium } from "playwright";

const OUT = "C:/Users/T-GAMER/AppData/Local/Temp/opencode/play";
const browser = await chromium.connectOverCDP("http://127.0.0.1:9222");
const context = browser.contexts()[0];
const page = context.pages().find(p => p.url().includes("play.google.com")) ?? context.pages()[0];

await page.goto("https://play.google.com/console/u/0/developers", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(5000);

// Escolhe a conta de desenvolvedor "Faruk Zahra", se aparecer.
const choice = page.getByText("Faruk Zahra", { exact: false }).first();
if (await choice.count()) {
  await choice.click().catch(() => {});
  await page.waitForTimeout(7000);
}

console.log("URL após conta:", page.url());
const body = await page.innerText("body").catch(() => "");
console.log("Tem Muslim Plus:", body.includes("Muslim Plus"));
console.log("Trecho:", body.replace(/\s+/g, " ").slice(0, 400));
await page.screenshot({ path: `${OUT}/conta.png`, fullPage: false });
await browser.close();
