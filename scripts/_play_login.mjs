import { chromium } from "playwright";
import fs from "node:fs";

const OUT = "C:/Users/T-GAMER/AppData/Local/Temp/opencode/login";
fs.mkdirSync(OUT, { recursive: true });

const vault = fs.readFileSync("C:/repo/secrets/google/conta.txt", "utf8");
const email = /email=(.+)/.exec(vault)?.[1]?.trim();
const password = /password=(.+)/.exec(vault)?.[1]?.trim();
if (!email || !password) throw new Error("credenciais ausentes");

const browser = await chromium.connectOverCDP("http://127.0.0.1:9222");
const context = browser.contexts()[0] ?? (await browser.newContext());
const page = context.pages()[0] ?? (await context.newPage());

const signIn =
  "https://accounts.google.com/signin/v2/identifier?continue=https%3A%2F%2Fplay.google.com%2Fconsole&service=cloudconsole";
await page.goto(signIn, { waitUntil: "domcontentloaded" });
await page.waitForTimeout(3500);
console.log("URL:", page.url());

if (await page.locator('input[type="email"]').count()) {
  await page.fill('input[type="email"]', email);
  await page.click("#identifierNext");
  await page.waitForTimeout(4500);
  await page.fill('input[type="password"]', password);
  await page.click("#passwordNext");
  await page.waitForTimeout(6000);
  console.log("após senha:", page.url());
  await page.screenshot({ path: `${OUT}/pos-senha.png` });
}

console.log("aguardando aprovação no celular (até 120s)...");
for (let i = 0; i < 24; i++) {
  await page.waitForTimeout(5000);
  if (page.url().includes("play.google.com/console")) break;
}
await page.screenshot({ path: `${OUT}/final.png` });
console.log("URL final:", page.url());
console.log("tem Muslim Plus:", (await page.content()).includes("Muslim Plus"));
await browser.close();
