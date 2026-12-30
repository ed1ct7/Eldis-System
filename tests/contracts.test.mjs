import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import {
  applyPresetPlan,
  rollbackPlan,
  parsePreset,
  addPreset,
  openLibrary,
  commitPreset,
  previewPreset,
  undoPreset,
  defaults,
} from "../dist/index.js";
import {
  runQuality,
  validateContracts,
  validatePresets,
  selectQuality,
  scanSources,
} from "../scripts/quality.mjs";
const json = (f) => JSON.parse(fs.readFileSync(f));
const preset = json("examples/presets/arctic-glass.wskit-preset.json");
const contract = json("examples/contracts/tundeck-profiles.json");
function project(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "ux-check-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const file = (f) => path.join(root, f);
  const put = (f, s) => {
    fs.mkdirSync(path.dirname(file(f)), { recursive: true });
    fs.writeFileSync(file(f), typeof s === "string" ? s : JSON.stringify(s));
  };
  const git = (...args) =>
    execFileSync("git", args, { cwd: root, stdio: "pipe" });
  git("init", "-q");
  git("config", "user.email", "test@example.invalid");
  git("config", "user.name", "UX Test");
  git("config", "core.autocrlf", "false");
  const cfg = {
    version: 1,
    sourceRoots: ["src"],
    contracts: ["contracts"],
    requireScreenContract: true,
  };
  put("wskit-design.config.json", cfg);
  put("contracts/test.json", contract);
  const screen = contract.sources[0];
  const initial =
    'import { label } from "../shared";\nconst old=<button>legacy</button>;\nconst text="Before";\n';
  put(screen, initial);
  put("src/shared.tsx", "export const label='OK';\n");
  git("add", "--", "src", "contracts", "wskit-design.config.json");
  git("commit", "-qm", "fixture");
  return {
    root,
    file,
    put,
    git,
    screen,
    initial,
    run: (opts = {}) => runQuality({ projectRoot: root, ...opts }),
  };
}
test("every shipped UX contract and manifest passes the actual validator", () => {
  const c = validateContracts(process.cwd(), {
    contracts: ["examples/contracts"],
  });
  assert.equal(c.files.length, 3);
  assert.deepEqual(c.findings, []);
  const p = validatePresets(process.cwd(), { presets: ["examples/presets"] });
  assert.equal(p.files.length, 1);
  assert.deepEqual(p.findings, []);
});
test("reject conflicting actions, unknown IDs, impossible modes, missing next steps and lost input independently", (t) => {
  const { root, put } = project(t);
  for (const [mutate, pattern] of [
    [
      (c) => c.states[0].visibleActions.push("disconnect"),
      /competing primary actions/,
    ],
    [(c) => c.modes[0].availableActions.push("absent"), /unknown action/],
    [(c) => delete c.actions[0].nextStep, /no nextStep/],
    [(c) => delete c.states[0].visibleNextStep, /visibleNextStep/],
    [(c) => (c.states[3].preserveInput = false), /preserve input/],
    [(c) => (c.states[0].mode = "external"), /unavailable action/],
    [(c) => c.actions.push(c.actions[0]), /duplicate action/],
    [(c) => (c.states[0].visibleActions = []), /required action hidden/],
  ]) {
    const c = structuredClone(contract);
    mutate(c);
    put("contracts/test.json", c);
    assert.match(
      validateContracts(root, { contracts: ["contracts"] })
        .findings.map((f) => f.message)
        .join(" "),
      pattern,
    );
  }
});
test("strict offline manifests reject injected options, paths, incompatible versions and unsupported sections", () => {
  for (const patch of [
    { arbitraryCode: true },
    { safety: { ...preset.safety, networkPolicy: "fetch" } },
    { safety: { ...preset.safety, preserveLocalConfig: [] } },
    { profile: { ...preset.profile, hotkeys: ["Alt+F4"] } },
    { layout: { ...preset.layout, command: "run" } },
    { layout: { ...preset.layout, wallpaper: "../../a" } },
    { layout: { ...preset.layout, widgets: ["clock", "clock"] } },
    { compatibility: { minWskitVersion: "v2" } },
    { preview: { images: ["https://test.invalid"] } },
    { name: " \t " },
    { theme: { ...defaults, blur: 100 } },
  ])
    assert.throws(() => parsePreset({ ...preset, ...patch }));
  assert.throws(() => parsePreset(" ".repeat(17000) + JSON.stringify(preset)));
  for (const compatibility of [
    { minWskitVersion: "100.0.0" },
    { minWskitVersion: "0.0.1", apps: ["terminal"] },
  ])
    assert.throws(() => applyPresetPlan({ ...preset, compatibility }, preset));
  assert.throws(() => applyPresetPlan(preset, preset, []));
  assert.throws(() => applyPresetPlan(preset, preset, ["network"]));
});
test("preview is isolated, partial apply survives reload, undo restores only selected sections", () => {
  const current = {
    theme: defaults,
    layout: { panel: "left", launcher: "top" },
    profile: { name: "Локальный", behavior: "quiet" },
  };
  const lib = addPreset({ version: 1, current, items: [] }, preset);
  assert.throws(() => addPreset(lib, preset));
  const before = JSON.stringify(lib),
    plan = applyPresetPlan(preset, current);
  assert.deepEqual(plan.selected, ["theme"]);
  assert.deepEqual(rollbackPlan(plan), { theme: defaults });
  assert.deepEqual(previewPreset(lib, preset.id, ["layout"]), {
    ...current,
    layout: preset.layout,
  });
  assert.equal(JSON.stringify(lib), before);
  const saved = openLibrary(
    JSON.stringify(commitPreset(lib, preset.id, ["layout", "profile"])),
  );
  assert.deepEqual(saved.current.profile, preset.profile);
  assert.deepEqual(saved.current.theme, current.theme);
  saved.current.theme.preset = "oled";
  const previous = undoPreset(saved);
  assert.deepEqual(previous.current, {
    ...current,
    theme: { ...defaults, preset: "oled" },
  });
  assert.throws(() => undoPreset(previous));
  assert.throws(() => openLibrary('{"version":2}'));
});
test("git scope handles staged, untracked, Cyrillic, committed and non-UI changes without old debt", (t) => {
  const { put, git, run, initial, screen } = project(t);
  put("backend/Page.tsx", "<button/>");
  assert.deepEqual(run().changedFiles, []);
  put(screen, initial.replace("Before", "After"));
  git("add", screen);
  let r = run();
  assert.equal(r.quality, "economy");
  assert.equal(r.model.budget, 0);
  assert.deepEqual(r.deterministic.findings, []);
  assert.deepEqual(r.matched, [contract.screen]);
  git("commit", "-qm", "label");
  assert.deepEqual(run().changedFiles, []);
  assert.deepEqual(run({ base: "HEAD~1" }).changedFiles, [screen]);
  put("src/папка/новый файл.tsx", "<Card><Card /></Card>");
  r = run();
  assert.equal(r.changedFiles.length, 1);
  assert.match(r.deterministic.findings[0].message, /Nested card/);
  put("src/pages/NewPage.tsx", "<div/>");
  r = run();
  assert.equal(r.quality, "standard");
  assert.ok(
    r.deterministic.findings.some((f) =>
      f.message.includes("нет UX-контракта"),
    ),
  );
});
test("cache tracks dependency, contract, lock, settings and mode, limits context and keeps source out", (t) => {
  const { put, run, initial, screen, file } = project(t);
  put(screen, initial + "// PRIVATE_TEST_SOURCE\n");
  const normal = () => run({ requested: "Обычно" });
  let r = normal();
  assert.equal(r.model.budget, 1);
  assert.equal(r.cacheHit, false);
  assert.deepEqual(r.dependencies, ["src/shared.tsx"]);
  assert.equal(normal().cacheHit, true);
  assert.equal(normal().model.brief, r.model.brief);
  assert(
    !fs
      .readFileSync(file(".wskit-design-cache/standard.json"), "utf8")
      .includes("PRIVATE_TEST_SOURCE"),
  );
  put("src/shared.tsx", "export const label='Next';");
  assert.equal(normal().cacheHit, false);
  put("package-lock.json", {});
  assert.equal(normal().cacheHit, false);
  put("contracts/test.json", {
    ...contract,
    job: "Выбрать другой рабочий сервер для подключения.",
  });
  assert.equal(normal().cacheHit, false);
  assert.equal(run({ requested: "deep" }).model.budget, 3);
  assert.equal(run({ requested: "Быстро" }).model.budget, 0);
  assert.equal(run({ requested: "standard", force: true }).cacheHit, false);
  assert.throws(() => run({ requested: "bad" }));
  assert.throws(() => run({ base: "unknown-base" }));
  for (let i = 0; i < 36; i++)
    put("src/long-name-of-a-list-item-" + i + ".tsx", "<IconButton/>");
  r = run();
  assert.equal(r.quality, "deep");
  assert.equal(r.model.budget, 0);
  assert.ok(r.model.brief.length <= 1750);
  assert.equal(r.deterministic.findings.length, 30);
});
test("changed multi-line control styles, duplicate primary and raw controls are caught", (t) => {
  const { put, run, root, file, screen, initial } = project(t);
  put(screen, initial + "const b=<Button\n style={{borderRadius:99}}/>");
  assert.ok(
    run().deterministic.findings.some((f) =>
      f.message.includes("Inline geometry"),
    ),
  );
  put(
    "src/controls.tsx",
    '<><Toolbar><Button variant="primary" onClick={doIt}/><Button variant="primary" onClick={doIt}/></Toolbar><IconButton/><button/><Card><Card/></Card></>',
  );
  const f = scanSources([file("src/controls.tsx")], root)
    .map((f) => f.message)
    .join("\n");
  for (const msg of [
    "Competing primary",
    "Duplicate action",
    "IconButton needs",
    "shared control",
    "Nested card",
  ])
    assert(f.includes(msg), msg);
  assert.equal(selectQuality("auto", [], root), "economy");
  assert.equal(
    selectQuality("auto", [file("src/components/Filter.tsx")], root),
    "standard",
  );
});

test("nested pages, explicit file size, empty apply and external cache directories", (t) => {
  const { put, run, file } = project(t);
  const nested = "src/pages/settings/index.tsx";
  put(nested, "<div/>");
  let r = run();
  assert.equal(r.quality, "standard");
  assert.ok(!r.deterministic.passed);
  put(nested, "<div/>\n".repeat(301));
  assert.equal(run({ files: [nested] }).quality, "deep");
  const current = {
    theme: defaults,
    layout: preset.layout,
    profile: preset.profile,
  };
  const lib = commitPreset(
    addPreset({ version: 1, current, items: [] }, preset),
    preset.id,
    ["theme"],
  );
  lib.items[0].theme = Object.fromEntries(
    Object.entries(lib.current.theme).reverse(),
  );
  assert.equal(commitPreset(lib, preset.id, ["theme"]), lib);
  const external = fs.mkdtempSync(path.join(os.tmpdir(), "ux-external-"));
  t.after(() => fs.rmSync(external, { recursive: true, force: true }));
  fs.symlinkSync(
    external,
    file("foreign-cache"),
    process.platform === "win32" ? "junction" : "dir",
  );
  put("wskit-design.config.json", {
    sourceRoots: ["src"],
    cacheDir: "foreign-cache",
  });
  assert.throws(() => run(), /External link/);
  assert.deepEqual(fs.readdirSync(external), []);
});

test("repeated handlers with different labels are scoped review prompts", (t) => {
  const { put, screen, run } = project(t);
  put(
    screen,
    "const Example=()=> <><section><Button onClick={()=>void setup()}>Start</Button></section><Button onClick={setup}>Prepare</Button></>",
  );
  const r = run({ requested: "standard" });
  assert.equal(r.deterministic.passed, true);
  assert.match(r.model.brief, /Review repeated action/);
  assert.equal(r.deterministic.findings[0].severity, "warning");
});
