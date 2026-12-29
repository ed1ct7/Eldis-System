import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
export const launch = () =>
  chromium.launch({
    executablePath: [
      process.env.CHROME_PATH,
      "C:/Program Files/Google/Chrome/Application/chrome.exe",
      "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
      "/usr/bin/google-chrome",
      "/usr/bin/chromium",
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    ].find((p) => p && fs.existsSync(p)),
    headless: true,
  });
export const url = pathToFileURL(path.resolve("studio.html")).href;
if (process.argv[1] === path.resolve("tests/preview.mjs")) {
  const b = await launch();
  try {
    const p = await b.newPage();
    p.on("pageerror", console.log);
    await p.goto(url);
    fs.mkdirSync("test-results", { recursive: true });
    for (const [width, height] of [
      [1440, 940],
      [1280, 720],
      [390, 844],
      [320, 760],
    ]) {
      await p.setViewportSize({ width, height });
      await p.screenshot({
        path: "test-results/" + width + ".png",
        fullPage: true,
      });
    }
  } finally {
    await b.close();
  }
}
