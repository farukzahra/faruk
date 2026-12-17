import { chromium } from "playwright";

const base = "https://play.google.com/console/u/0/developers/6893947133478145572/app/4972284290543538674";
const browser = await chromium.connectOverCDP("http://127.0.0.1:9222");
const context = browser.contexts()[0];
const page = context.pages().find(p => p.url().includes("play.google.com")) ?? context.pages()[0];

await page.goto(`${base}/app-content`, { waitUntil: "domcontentloaded" });
await page.waitForTimeout(7000);
console.log("URL:", page.url());
const body = await page.innerText("body").catch(() => "");
console.log(body.replace(/\s+/g, " ").slice(0, 900));
await browser.close();
