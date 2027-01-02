import assert from "node:assert/strict";
import fs from "node:fs";
import { launch, url } from "./preview.mjs";
import { defaults, resolve } from "../dist/index.js";

fs.mkdirSync("test-results", { recursive: true });
const browser = await launch();
try {
  for (const scale of [1, 1.25, 1.5, 2]) {
    const width = scale === 2 ? 320 : scale === 1.5 ? 390 : 1280;
    const p = await browser.newPage({
      deviceScaleFactor: scale,
      viewport: { width, height: 850 },
      reducedMotion: "reduce",
    });
    p.setDefaultTimeout(4500);
    await p.goto(url);
    const minis = p.locator(".preset .mini");
    assert.equal(await minis.count(), 5);
    assert.ok(
      await minis.evaluateAll((nodes) =>
        nodes.every((n) => n.clientWidth && n.clientHeight),
      ),
    );
    const root = p.locator(".ws-root");
    const layers = resolve(defaults).layers;
    const samples = await root.evaluate((el, roles) => {
      const probe = document.createElement("div");
      el.append(probe);
      const ctx = document.createElement("canvas").getContext("2d");
      const samples = roles.map((role) => {
        probe.style.backgroundColor =
          "var(--ws-material-" +
          role.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase()) +
          ")";
        ctx.clearRect(0, 0, 1, 1);
        ctx.fillStyle = getComputedStyle(probe).backgroundColor;
        ctx.fillRect(0, 0, 1, 1);
        return [...ctx.getImageData(0, 0, 1, 1).data];
      });
      probe.remove();
      return samples;
    }, Object.keys(layers));
    Object.values(layers).forEach(({ color, opacity }, i) => {
      const expected = [
        ...Buffer.from(color.slice(1), "hex"),
        Math.round(opacity * 2.55),
      ];
      samples[i].forEach((value, j) =>
        assert.ok(
          Math.abs(value - expected[j]) <=
            (j === 3 ? 1 : Math.ceil(50 / opacity)),
          JSON.stringify({ color, opacity, value, j }),
        ),
      );
    });
    if (width <= 780) await p.locator(".mobile-menu select").selectOption("2");
    else
      await p
        .locator(".rail")
        .getByRole("button", { name: "Макеты", exact: true })
        .click();
    await p.locator("input[value=apps]").check();
    const search = p.getByRole("searchbox", { name: "Поиск приложений" });
    const selected = p.locator('[aria-pressed="true"]');
    await search.fill("нет такого");
    await p.getByText("Ничего не найдено", { exact: false }).waitFor();
    await search.press("Escape");
    assert.equal(await search.inputValue(), "");
    await search.fill("политики");
    await search.press("Enter");
    assert.match(await selected.innerText(), /политики/);
    await search.press("Tab");
    const menu = p.locator("summary");
    assert.ok(await menu.evaluate((n) => n.matches(":focus-visible")));
    await menu.press("Enter");
    await p.locator("details[open]").waitFor();
    await p.keyboard.press("Tab");
    await p.keyboard.press("Escape");
    assert.ok(await menu.evaluate((n) => n === document.activeElement));
    await menu.press("Enter");
    await p.getByRole("button", { name: "Блокнот" }).click();
    assert.match(await selected.innerText(), /Блокнот/);
    await selected.focus();
    await p.keyboard.press("Shift+Tab");
    await p.keyboard.press("Tab");
    assert.ok(await selected.evaluate((n) => n.matches(":focus-visible")));
    assert.ok(await root.evaluate((n) => n.scrollWidth <= n.clientWidth));
    assert.ok(
      await p
        .locator("[aria-pressed]")
        .evaluateAll(
          (ns) =>
            ns.length === 4 && ns.every((n) => n.scrollWidth <= n.clientWidth),
        ),
    );
    await p.screenshot({ path: "test-results/apps-" + scale + ".png" });
    await menu.click();
    const popup = await p.locator("details[open] > div").boundingBox();
    const content = await p.locator("main").boundingBox();
    assert.ok(
      popup.x >= content.x &&
        popup.x + popup.width <= content.x + content.width,
    );
    await p.screenshot({ path: "test-results/pins-" + scale + ".png" });
    await p.emulateMedia({ forcedColors: "active" });
    assert.equal(
      await root.evaluate((n) =>
        getComputedStyle(n).getPropertyValue("--ws-motion").trim(),
      ),
      "0ms",
    );
    assert.equal(
      await p
        .locator("header.ws-chrome")
        .evaluate((n) => getComputedStyle(n).backdropFilter),
      "none",
    );
    await p.close();
    console.log("Materials and application picker", width, scale);
  }
} finally {
  await browser.close();
}
