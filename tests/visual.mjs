import { launch, url } from "./preview.mjs";
import fs from "node:fs";
import assert from "node:assert/strict";
const update = process.argv.includes("--update");
const root = "tests/baselines/";
const b = await launch(),
  failures = [];
try {
  const p = await b.newPage({
    locale: "ru-RU",
    reducedMotion: "reduce",
    deviceScaleFactor: 1,
  });
  const version = { browser: b.version(), platform: process.platform };
  if (update) {
    fs.mkdirSync(root, { recursive: true });
    fs.writeFileSync(
      root + "environment.json",
      JSON.stringify(version, null, 2) + "\n",
    );
  } else {
    const last = JSON.parse(fs.readFileSync(root + "environment.json"));
    if (last.browser !== version.browser || last.platform !== version.platform)
      console.warn(
        "Different screenshot environment. Review font rasterization and native control differences.",
        last,
        version,
      );
  }
  fs.mkdirSync("test-results", { recursive: true });
  await p.goto(url);
  await p.evaluate(() => document.fonts.ready);
  for (const [name, w, h, preset, index] of [
    ["glass", 1440, 940, "glass", 0],
    ["light", 1280, 850, "porcelain", 0],
    ["controls", 1024, 840, "graphite", 1],
    ["library", 1280, 810, "glass", 8],
    ["phone", 390, 844, "glass", 4],
  ]) {
    await p.setViewportSize({ width: w, height: h });
    const navigate = (i) =>
      w <= 780
        ? p.locator(".mobile-menu select").selectOption(String(i))
        : p
            .locator(".rail .ws-nav-item")
            .nth([0, 2, 3, 4, 5, 6, 7, 8, 1][i])
            .click();
    await navigate(0);
    await p.locator('.preset input[value="' + preset + '"]').check();
    if (index) await navigate(index);
    await p.mouse.move(1, 1);
    await p.evaluate(() => {
      window.scrollTo(0, 0);
      if (document.activeElement instanceof HTMLElement)
        document.activeElement.blur();
    });
    await p.addStyleTag({ content: ".feedback { visibility:hidden }" });
    const shot = await p.screenshot({
      fullPage: true,
      animations: "disabled",
      caret: "hide",
    });
    if (update) {
      fs.writeFileSync(root + name + ".png", shot);
      continue;
    }
    const base = fs.readFileSync(root + name + ".png");
    const result = await p.evaluate(
      async (pair) => {
        const get = async (data) => {
          const img = new Image();
          img.src = "data:image/png;base64," + data;
          await img.decode();
          const canvas = document.createElement("canvas");
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0);
          return {
            w: img.width,
            h: img.height,
            d: ctx.getImageData(0, 0, img.width, img.height).data,
          };
        };
        const [a, b] = await Promise.all(pair.map(get));
        if (a.w !== b.w || a.h !== b.h)
          return { sizeChanged: true, fraction: 1 };
        let changed = 0;
        for (let i = 0; i < a.d.length; i += 4)
          if (
            Math.max(
              ...[0, 1, 2].map((j) => Math.abs(a.d[i + j] - b.d[i + j])),
            ) > 14
          )
            changed++;
        return { fraction: changed / (a.w * a.h), changed };
      },
      [base.toString("base64"), shot.toString("base64")],
    );
    console.log(name, result);
    if (result.fraction > 0.001) {
      fs.writeFileSync("test-results/" + name + "-actual.png", shot);
      failures.push(name);
    }
  }
  assert.deepEqual(failures, [], "Screenshots changed: " + failures.join(", "));
} finally {
  await b.close();
}
