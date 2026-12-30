import { launch, url } from "./preview.mjs";
import { auditRendered } from "../scripts/rendered-audit.mjs";
import assert from "node:assert/strict";
import fs from "node:fs";
const b = await launch();
try {
  const page = await b.newPage({ locale: "ru-RU", reducedMotion: "reduce" }),
    errors = [];
  page.setDefaultTimeout(4000);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("request", (r) => {
    if (/^https?:/.test(r.url())) errors.push("Network request");
  });
  const btn = (name) => page.getByRole("button", { name, exact: true });
  const loc = (selector) => page.locator(selector);
  const stored = () =>
    page.evaluate(() =>
      JSON.parse(localStorage.getItem("wskit.design.library.v1")),
    );
  await page.goto(url + "#library");
  await loc(".library").waitFor();
  for (const width of [1440, 800, 390, 320]) {
    await page.setViewportSize({ width, height: 800 });
    assert.deepEqual(
      await page.evaluate(auditRendered, { scope: ".library" }),
      [],
      String(width),
    );
  }
  await page.setViewportSize({ width: 1280, height: 840 });
  await loc('input[value="focus"]').check();
  assert.equal(await loc(".scene").getAttribute("data-ws-preset"), "graphite");
  assert.equal(await loc(".ws-root").getAttribute("data-ws-preset"), "glass");
  assert.equal(await stored(), null);
  await loc("#lib-theme").uncheck();
  assert(await btn("Применить выбранное").isDisabled());
  await loc("#lib-layout").check();
  assert.equal(await loc(".scene-bar").getAttribute("data-at"), "left");
  await btn("Применить выбранное").click();
  const saved = await stored();
  assert.equal(saved.current.theme.preset, "glass");
  assert.equal(saved.current.profile.name, "Работа");
  assert.equal(saved.current.layout.panel, "left");
  await page.reload();
  await btn("Отменить применение").click();
  assert.deepEqual((await stored()).current, saved.undo.previous);
  await loc('input[value="porcelain"]').check();
  await loc("#lib-profile").check();
  await btn("Применить выбранное").click();
  assert.equal((await stored()).current.profile.behavior, "studio");
  assert.equal(
    await loc(".ws-root").getAttribute("data-ws-preset"),
    "porcelain",
  );
  await btn("Сохранить текущий").click();
  await loc("#snapshot").fill("Свой набор");
  await btn("Сохранить").click();
  const dl = page.waitForEvent("download");
  await btn("Скачать пресет").click();
  const download = await dl;
  const data = JSON.parse(fs.readFileSync(await download.path()));
  assert.equal(data.name, "Свой набор");
  await btn("Удалить из библиотеки").click();
  await page.keyboard.press("Escape");
  assert.equal((await stored()).items.length, 5);
  await btn("Удалить из библиотеки").click();
  await btn("Удалить").click();
  assert.equal((await stored()).items.length, 4);
  const upload = loc(".library input[type=file]");
  await upload.setInputFiles(await download.path());
  await loc(".lib-title h2").getByText("Свой набор").waitFor();
  const before = await stored();
  await upload.setInputFiles({
    name: "unsafe.json",
    mimeType: "application/json",
    buffer: Buffer.from(
      JSON.stringify({ ...data, layout: { ...data.layout, command: "run" } }),
    ),
  });
  await loc(".lib-note")
    .getByText(/Проверьте поля/)
    .waitFor();
  assert.deepEqual(await stored(), before);
  await page.reload();
  assert.equal(await loc(".lib-item").count(), 5);
  await btn("Отменить применение").click();
  assert.equal((await stored()).current.theme.preset, "glass");
  assert.deepEqual(errors, []);
  await page.setContent(
    '<main><div role="group"><button style="width:28px;height:36px;border-radius:20px;white-space:nowrap;overflow:hidden" data-variant="primary" data-ux-action="connect">Выполнить операцию</button><button style="height:36px;margin-left:-8px;border-radius:2px" data-variant="primary" data-ux-action="disconnect"></button></div><div class="card"><div class="card">x</div></div></main>',
  );
  const c = JSON.parse(
    fs.readFileSync("examples/contracts/tundeck-profiles.json"),
  );
  const bad = await page.evaluate(auditRendered, {
    state: c.states.find((s) => s.id === "invalid-source"),
    actions: c.actions,
  });
  for (const name of [
    "nested-surface",
    "missing-name",
    "mixed-geometry",
    "competing-primary",
    "overlapping-controls",
    "clipped-label",
    "unexpected-action",
    "missing-next-step",
    "missing-action",
  ])
    assert.ok(
      bad.some((i) => i.rule === name),
      name,
    );
  console.log(
    "Library passed: preview, sections, persistence, rollback, import/export, removal, invalid manifest, offline, 4 widths, 9 UI defects.",
  );
} finally {
  await b.close();
}
