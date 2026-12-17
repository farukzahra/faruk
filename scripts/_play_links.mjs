import { chromium } from "playwright";

const browser = await chromium.connectOverCDP("http://127.0.0.1:9222");
const context = browser.contexts()[0];
const page = context.pages().find(p => p.url().includes("play.google.com")) ?? context.pages()[0];

const links = await page.evaluate(() =>
  Array.from(document.querySelectorAll("a"))
    .map(a => ({ text: (a.innerText || "").trim().slice(0, 50), href: a.href }))
    .filter(l => l.text.toLowerCase().includes("muslim plus") || l.href.includes("/app/"))
);
console.log("links:", JSON.stringify(links.slice(0, 5)));

const target = links.find(l => l.href.includes("/app/")) ?? links[0];
if (target) {
  await page.goto(target.href, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(6000);
  console.log("URL:", page.url());
  console.log("Title:", await page.title());
}
await browser.close();
