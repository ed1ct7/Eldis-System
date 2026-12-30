import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import {
  applyPresetPlan,
  parsePreset,
  rollbackPlan,
} from "../dist/index.js";
import {
  runQuality,
  scanSources,
  selectQuality,
  validateContracts,
} from "../scripts/quality.mjs";

const root = path.resolve(".");
const preset = JSON.parse(fs.readFileSync(path.join(root, "examples/presets/arctic-glass.wskit-preset.json"), "utf8"));

function makeProject() {
  const project = fs.mkdtempSync(path.join(os.tmpdir(), "wskit-quality-"));
  fs.mkdirSync(path.join(project, "src"), { recursive: true });
  fs.mkdirSync(path.join(project, "contracts"), { recursive: true });
  fs.writeFileSync(path.join(project, "src", "View.tsx"), 'export function View(){ return <button className="rounded-full">Run</button>; }');
  fs.writeFileSync(path.join(project, "wskit-design.config.json"), JSON.stringify({ sourceRoots: ["src"], contracts: ["contracts"] }));
  fs.writeFileSync(path.join(project, "contracts", "valid.json"), JSON.stringify({
    version: 1,
    screen: "demo/view",
    job: "Выполнить основное действие и понять следующий шаг.",
    primaryAction: "run",
    modes: [{ id: "default", label: "Основной режим", purpose: "Показывает основной сценарий без лишних режимов.", availableActions: ["run"] }],
    regions: [
      { id: "main", role: "primary", purpose: "Содержит основное действие текущего сценария." },
      { id: "content", role: "content", purpose: "Показывает данные, необходимые для принятия решения." },
    ],
    actions: [{ id: "run", label: "Запустить", intent: "Выполнить основное действие сценария.", group: "main", primary: true, availableIn: ["default"], nextStep: "Показать результат и предложить продолжение." }],
    states: [
      { id: "ready", meaning: "Сценарий готов к запуску пользователем.", visibleNextStep: "Нажмите кнопку запуска." },
      { id: "busy", meaning: "Сценарий выполняется и повторный запуск заблокирован.", visibleNextStep: "Дождитесь результата.", preserveInput: true },
      { id: "error", meaning: "Сценарий завершился ошибкой и требует повторного действия.", visibleNextStep: "Исправьте данные и повторите запуск.", requiredAction: "run", preserveInput: true },
    ],
  }));
  execFileSync("git", ["init", "-q"], { cwd: project });
  execFileSync("git", ["config", "user.email", "test@example.invalid"], { cwd: project });
  execFileSync("git", ["config", "user.name", "Quality Test"], { cwd: project });
  execFileSync("git", ["add", "."], { cwd: project });
  execFileSync("git", ["commit", "-qm", "initial"], { cwd: project });
  fs.writeFileSync(path.join(project, "src", "View.tsx"), 'export function View(){ return <button className="rounded-full">Run</button>; }\n');
  return project;
}

test("valid contract passes and duplicate primary action is rejected", () => {
  const project = fs.mkdtempSync(path.join(os.tmpdir(), "wskit-contract-"));
  fs.mkdirSync(path.join(project, "contracts"));
  const base = {
    version: 1, screen: "demo/view", job: "Выполнить основное действие и понять следующий шаг.", primaryAction: "aa",
    modes: [{ id: "default", label: "Основной режим", purpose: "Показывает основной сценарий без лишних режимов.", availableActions: ["aa", "bb"] }],
    regions: [{ id: "main", role: "primary", purpose: "Содержит основное действие текущего сценария." }, { id: "content", role: "content", purpose: "Показывает данные сценария и результат." }],
    actions: [
      { id: "aa", label: "Первое", intent: "Выполнить первое действие сценария.", group: "main", primary: true, availableIn: ["default"], nextStep: "Показать результат первого действия." },
      { id: "bb", label: "Второе", intent: "Выполнить второе действие сценария.", group: "main", primary: true, availableIn: ["default"], nextStep: "Показать результат второго действия." },
    ],
    states: [{ id: "ready", meaning: "Сценарий готов к действию пользователя.", visibleNextStep: "Выберите действие." }, { id: "done", meaning: "Сценарий завершён и показывает результат.", visibleNextStep: "Продолжите работу с результатом." }, { id: "error", meaning: "Сценарий завершился ошибкой.", visibleNextStep: "Исправьте данные и повторите действие." }],
  };
  fs.writeFileSync(path.join(project, "contracts", "bad.json"), JSON.stringify(base));
  const result = validateContracts(project, { contracts: ["contracts"] });
  assert.ok(result.findings.some((finding) => finding.message.includes("competing primary actions")));
});

test("preset parser and plan reject unsafe manifest fields and preserve rollback", () => {
  assert.equal(parsePreset(preset).id, "arctic-glass");
  assert.throws(() => parsePreset({ ...preset, arbitraryCode: "alert(1)" }));
  assert.throws(() => parsePreset({ ...preset, layout: { ...preset.layout, command: "powershell" } }));
  assert.throws(() => parsePreset({ ...preset, safety: { ...preset.safety, networkPolicy: "fetch" } }));
  const current = { theme: preset.theme, layout: preset.layout, profile: preset.profile };
  const plan = applyPresetPlan(preset, current, ["theme"]);
  assert.deepEqual(plan.selected, ["theme"]);
  assert.equal(plan.rollbackRequired, true);
  assert.deepEqual(rollbackPlan(plan), { theme: current.theme });
});

test("quality auto selection follows change scale and brief stays bounded", () => {
  assert.equal(selectQuality("auto", [], process.cwd()), "economy");
  assert.equal(selectQuality("auto", ["/tmp/src/View.tsx"], "/tmp"), "economy");
  assert.equal(selectQuality("auto", ["/tmp/src/components/Button.tsx", "/tmp/src/pages/One.tsx", "/tmp/src/pages/Two.tsx"], "/tmp"), "standard");
  assert.equal(selectQuality("auto", Array.from({ length: 10 }, (_, index) => `/tmp/src/Page${index}.tsx`), "/tmp"), "deep");
  const project = makeProject();
  const first = runQuality({ projectRoot: project, requested: "standard" });
  assert.equal(first.quality, "standard");
  assert.equal(first.deterministic.passed, false);
  assert.ok(first.model.brief.length < 1200);
  const second = runQuality({ projectRoot: project, requested: "standard" });
  assert.equal(second.cacheHit, true);
});

test("source scan catches structural shortcuts", () => {
  const project = fs.mkdtempSync(path.join(os.tmpdir(), "wskit-scan-"));
  const file = path.join(project, "View.tsx");
  fs.writeFileSync(file, '<Card><Card /></Card>\n<IconButton />\n<button>raw</button>');
  const findings = scanSources([file], project);
  assert.ok(findings.some((finding) => finding.message.includes("Nested card")));
  assert.ok(findings.some((finding) => finding.message.includes("IconButton needs a label")));
  assert.ok(findings.some((finding) => finding.message.includes("Use a shared control")));
});
