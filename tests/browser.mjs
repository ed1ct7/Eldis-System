import { launch, url } from "./preview.mjs";
import { system, defaults, parseTheme } from "../dist/index.js";
import fs from "node:fs";
import { createRequire } from "node:module";
import assert from "node:assert/strict";
const require = createRequire(import.meta.url);
const browser = await launch(),
  errors = [],
  issues = [],
  snaps = "test-results/";
fs.mkdirSync(snaps, { recursive: true });
try {
  const page = await browser.newPage({
    locale: "ru-RU",
    reducedMotion: "reduce",
  });
  page.setDefaultTimeout(4500);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("request", (r) => {
    if (/^https?:/.test(r.url())) errors.push(r.url());
  });
  const loc = (s) => page.locator(s),
    menu = (i) =>
      page.viewportSize().width <= 780
        ? loc(".mobile-menu select").selectOption(String(i))
        : loc(".ws-nav-item").nth([0, 2, 3, 4, 5, 6, 7, 8, 1][i]).click();
  const geometry = async (name) => {
    const a = await page.evaluate(() => {
      const r = document.querySelector(".ws-root"),
        nodes = [
          ...document.querySelectorAll(
            ".ws-row, .ws-field, .ws-nav-item, .ws-button, .ws-label,.ws-value,.swatches,.ws-toolbar, .ws-segment,.ws-table,.shell, .ws-content, .preset-name, .head, .rail",
          ),
        ].filter((e) => e.clientWidth && !e.closest("[hidden]"));
      const bad = nodes
        .filter(
          (e) =>
            e.scrollWidth - e.clientWidth > 2 && !e.closest(".ws-table-wrap"),
        )
        .map((e) => [e.className, e.scrollWidth, e.clientWidth]);
      if (document.documentElement.scrollWidth > innerWidth)
        bad.push(["page", document.documentElement.scrollWidth, innerWidth]);
      // Check real gap in CSS pixels, independently of the component stylesheet
      // and the approved screenshots. Internal wrapper changes must not hide a failure.
      for (const section of document.querySelectorAll(".ws-section")) {
        const title = section.querySelector(":scope > h2");
        const first = section.querySelector(
          ":scope > .ws-group > :first-child",
        );
        if (!title || !first?.getClientRects().length) continue;
        const min = r.dataset.wsDensity === "compact" ? 12 : 16;
        const box = first.matches(".ws-row")
          ? first.querySelector(".ws-field,.ws-toggle,.ws-button,.ws-segment")
          : first;
        if (box) {
          const gap =
            box.getBoundingClientRect().top -
            title.getBoundingClientRect().bottom;
          if (gap < (first.matches(".ws-row") ? 4 : min) - 0.5)
            bad.push(["section clearance", title.textContent, gap]);
        }
        const bar = section.querySelector(".ws-toolbar");
        const grid = section.querySelector(".ws-table-wrap");
        if (
          bar &&
          grid &&
          grid.getBoundingClientRect().top -
            bar.getBoundingClientRect().bottom <
            7.5
        )
          bad.push(["table clearance", title.textContent]);
      }
      for (const g of document.querySelectorAll(".ws-toolbar")) {
        const buttons = [...g.querySelectorAll("button")].filter(
          (b) => b.offsetWidth,
        );
        const shapes = new Set(
          buttons.map(
            (b) => b.offsetHeight + "/" + getComputedStyle(b).borderRadius,
          ),
        );
        if (shapes.size > 1) bad.push(["mixed controls", ...shapes]);
      }
      if (
        r.querySelectorAll(
          ".ws-section .ws-section,.ws-row .ws-row,.ws-dialog .ws-dialog",
        ).length
      )
        bad.push("nested surface");
      return bad;
    });
    if (a.length) errors.push([name, a]);
  };
  await page.goto(url);
  await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
  const axe = async (label) => {
    const out = await page.evaluate(async () => {
      const r = await window.axe.run(document, {
        runOnly: {
          type: "tag",
          values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
        },
      });
      return r.violations.map((v) => [
        v.id,
        v.nodes.slice(0, 4).map((n) => n.target.join(" ")),
      ]);
    });
    if (out.length) issues.push([label, out]);
  };
  await page.setViewportSize({ width: 1440, height: 940 });
  await page.screenshot({ path: snaps + "glass.png", fullPage: true });
  for (const width of [1440, 980, 390, 320]) {
    await page.setViewportSize({ width, height: 840 });
    for (const i of [1, 2]) {
      await menu(i);
      await geometry(width + " normal " + i);
    }
  }
  await menu(0);
  await page.setViewportSize({ width: 1440, height: 940 });
  for (const id of Object.keys(system.presets)) {
    await loc('.preset input[value="' + id + '"]').check();
    assert.equal(await loc(".ws-root").getAttribute("data-ws-preset"), id);
    await geometry(id);
    await axe(id);
    if (id === "porcelain")
      await page.screenshot({ path: snaps + "light.png", fullPage: true });
  }
  await loc(".preset input[value=glass]").check();
  await loc("#glass").uncheck();
  assert.equal(
    await loc(".rail").evaluate((e) => getComputedStyle(e).backdropFilter),
    "none",
  );
  await loc("#glass").check();
  assert.match(
    await loc(".rail").evaluate((e) => getComputedStyle(e).backdropFilter),
    /blur/,
  );
  await loc("#blur").press("ArrowRight");
  await loc("input[value=compact]").check();
  await loc('input[value="8"]').check();
  await loc(".swatch-violet input").check();
  const dl = page.waitForEvent("download");
  await page.getByText("Скачать тему", { exact: true }).click();
  const file = await dl;
  const saved = parseTheme(fs.readFileSync(await file.path(), "utf8"));
  assert.deepEqual(saved, {
    ...defaults,
    density: "compact",
    radius: 8,
    blur: 29,
    accent: "violet",
  });
  await page.reload();
  assert.equal(await loc(".ws-root").getAttribute("data-ws-radius"), "8");
  await loc('button[aria-label="Сбросить тему"]').click();
  await page.keyboard.press("Escape");
  assert.equal(await loc("dialog[open]").count(), 0);
  await loc('button[aria-label="Сбросить тему"]').click();
  await page.getByText("Сбросить", { exact: true }).click();
  assert.equal(await loc(".ws-root").getAttribute("data-ws-radius"), "6");
  const upload = loc("input[type=file]");
  await upload.setInputFiles(await file.path());
  await loc('[data-ws-radius="8"]').waitFor();
  await upload.setInputFiles({
    name: "invalid.json",
    mimeType: "application/json",
    buffer: Buffer.from('{"version":99}'),
  });
  await loc(".feedback.error").waitFor();
  assert.equal(await loc(".ws-root").getAttribute("data-ws-radius"), "8");
  await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
  for (const width of [1440, 1024, 800, 640, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    for (let i = 0; i < 9; i++) {
      await menu(i);
      await geometry(width + " page " + i);
      if (width === 1440 && i !== 0) await axe("page " + i);
      if (width === 390 && i === 4)
        await page.screenshot({ path: snaps + "mobile.png", fullPage: true });
      if (width === 1024 && i === 1)
        await page.screenshot({
          path: snaps + "components.png",
          fullPage: true,
        });
    }
  }
  await page.setViewportSize({ width: 1366, height: 800 });
  await menu(1);
  await page.getByRole("button", { name: "Сохранить", exact: true }).click();
  await loc("dialog[open]").waitFor();
  await page.keyboard.press("Escape");
  await loc("main input[type=search]").fill("полностью пусто");
  await loc("td").getByText("Ничего не найдено").waitFor();
  await loc("summary").click();
  await page.getByText("Показать архив").click();
  assert.equal(await loc("tbody tr").count(), 1);
  await menu(2);
  await loc("input[value=table]").check();
  await loc("table").waitFor();
  await loc("input[value=search]").check();
  await loc("input[value=apps]").check();
  const search = page.getByRole("searchbox", { name: "Поиск приложений" });
  const status = loc("main .ws-short-status");
  await search.fill("несуществующее");
  await page.getByRole("button", { name: "Очистить поиск" }).waitFor();
  await search.press("Escape");
  await search.fill("групповой");
  await search.press("Enter");
  assert.match(
    await status.innerText(),
    /✓ Выбрано приложение «Редактор локальной групповой политики»/,
  );
  assert.equal(
    await search.evaluate((e) => document.activeElement === e),
    true,
  );
  await search.press("Escape");
  await search.press("Tab");
  assert.ok(await loc(":focus-visible").count());
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 900 });
    const dimensions = await status.evaluate((e) => {
      const css = getComputedStyle(e);
      return [
        css.minHeight,
        css.paddingLeft,
        css.fontSize,
        e.scrollWidth <= e.clientWidth,
      ];
    });
    assert.deepEqual(dimensions, ["22px", "4px", "12px", true]);
    await status
      .locator("..")
      .screenshot({ path: snaps + "status-" + width + ".png" });
  }
  await page.setViewportSize({ width: 1280, height: 900 });
  await menu(4);
  await loc("#app-main-0").selectOption({ index: 1 });
  await menu(5);
  await menu(4);
  assert.equal(await loc("#app-main-0").inputValue(), "Второй");
  await menu(0);
  await page.emulateMedia({ forcedColors: "active" });
  assert.equal(
    await loc(".rail").evaluate((e) => getComputedStyle(e).backdropFilter),
    "none",
  );
  await page.emulateMedia({ forcedColors: "none", reducedMotion: "reduce" });
  assert.equal(
    await loc(".ws-root").evaluate((e) =>
      getComputedStyle(e).getPropertyValue("--ws-motion").trim(),
    ),
    "0ms",
  );
  if (errors.length || issues.length) {
    console.error(JSON.stringify({ errors, issues }, null, 2).slice(0, 4400));
    process.exitCode = 1;
  } else
    console.log(
      "Browser passed: 5 themes, 9 views x 6 widths, axe WCAG, keyboard, dialogs, import/export, persistence, forced colors and reduced motion.",
    );
} finally {
  await browser.close();
}
