import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import os from "node:os";
import {
  diffScope,
  inside,
  isScreen,
  selectQuality,
  dependencies,
  relativeTo,
} from "./scope.mjs";
export { selectQuality };
import { fileURLToPath } from "node:url";
import Ajv from "ajv";
import { audit } from "./lint.mjs";

export const RULES_VERSION = "ux-quality-v1";
const DESIGN_ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
function semanticContractFindings(contract, file) {
  const findings = [];
  const prefix = `${file}:contract`;
  const modes = new Set((contract.modes || []).map((mode) => mode.id));
  const actions = new Map(
    (contract.actions || []).map((action) => [action.id, action]),
  );
  const fail = (message, severity = "error") =>
    findings.push({ severity, file, message: `${prefix} ${message}` });
  if (!actions.has(contract.primaryAction))
    fail(
      `primaryAction '${contract.primaryAction}' does not reference an action`,
    );
  else if (!actions.get(contract.primaryAction).primary)
    fail(
      `primaryAction '${contract.primaryAction}' must point to a primary action`,
    );
  for (const [label, entries] of [
    ["mode", contract.modes || []],
    ["region", contract.regions || []],
    ["action", contract.actions || []],
    ["state", contract.states || []],
  ]) {
    const seen = new Set();
    for (const entry of entries) {
      if (seen.has(entry.id)) fail(`duplicate ${label} id '${entry.id}'`);
      seen.add(entry.id);
    }
  }
  for (const mode of contract.modes || []) {
    for (const id of mode.availableActions || [])
      if (!actions.has(id))
        fail(`mode '${mode.id}' references unknown action '${id}'`);
    for (const id of mode.exclusiveWith || [])
      if (!modes.has(id))
        fail(`mode '${mode.id}' references unknown mode '${id}'`);
  }
  for (const action of contract.actions || []) {
    for (const mode of action.availableIn || [])
      if (!modes.has(mode))
        fail(`action '${action.id}' references unknown mode '${mode}'`);
    for (const id of action.mutuallyExclusiveWith || [])
      if (!actions.has(id))
        fail(`action '${action.id}' references unknown action '${id}'`);
    if (action.primary && !action.nextStep)
      fail(`primary action '${action.id}' has no nextStep`);
  }

  for (const mode of contract.modes) {
    for (const action of contract.actions)
      if (
        mode.availableActions.includes(action.id) !==
        action.availableIn.includes(mode.id)
      )
        fail("inconsistent action availability: " + mode.id + "/" + action.id);
    if (!contract.states.some((s) => s.mode === mode.id))
      fail("no states for mode " + mode.id);
  }
  for (const kind of ["idle", "error"])
    if (!contract.states.some((s) => s.kind === kind))
      fail("missing " + kind + " state");
  for (const state of contract.states || []) {
    const mode = contract.modes.find((m) => m.id === state.mode);
    if (!mode) fail("unknown state mode " + state.mode);
    if (state.kind === "error" && state.preserveInput !== true)
      fail("error must preserve input: " + state.id);
    if (
      state.requiredAction &&
      !state.visibleActions.includes(state.requiredAction)
    )
      fail("required action hidden in " + state.id);
    const groups = new Set();
    for (const id of state.visibleActions) {
      const action = actions.get(id);
      if (!action || !mode?.availableActions.includes(id))
        fail("unavailable action " + id + " in " + state.id);
      if (
        action?.mutuallyExclusiveWith?.some((other) =>
          state.visibleActions.includes(other),
        )
      )
        fail("exclusive actions visible in " + state.id);
      if (action?.primary) {
        if (groups.has(action.group))
          fail("competing primary actions in " + state.id);
        groups.add(action.group);
      }
    }

    if (state.requiredAction && !actions.has(state.requiredAction))
      fail(
        `state '${state.id}' references unknown requiredAction '${state.requiredAction}'`,
      );
  }
  const byGroup = new Map();
  for (const action of contract.actions || [])
    if (action.primary) {
      const group = byGroup.get(action.group) || [];
      group.push(action);
      byGroup.set(action.group, group);
    }
  for (const [group, primary] of byGroup) {
    for (let i = 0; i < primary.length; i++)
      for (let j = i + 1; j < primary.length; j++) {
        const a = primary[i],
          b = primary[j];
        const exclusive =
          a.mutuallyExclusiveWith?.includes(b.id) &&
          b.mutuallyExclusiveWith?.includes(a.id);
        if (!exclusive && a.availableIn.some((m) => b.availableIn.includes(m)))
          fail(
            `group '${group}' has competing primary actions '${a.id}' and '${b.id}'`,
          );
      }
  }
  return findings;
}

const read = (f) => fs.readFileSync(f, "utf8");
const json = (f) => JSON.parse(read(f));
const digest = (data) => crypto.createHash("sha256").update(data).digest("hex");
const levels = ["auto", "economy", "standard", "deep"];
const labels = { economy: "Быстро", standard: "Обычно", deep: "Глубоко" };
const mode = (value) =>
  Object.keys(labels).find(
    (k) => labels[k].toLowerCase() === value?.toLowerCase(),
  ) ?? value;
const defaults = {
  quality: "auto",
  sourceRoots: ["src", "crates", "client/src", "studio"],
  contracts: [],
  presets: [],
  cacheDir: ".wskit-design-cache",
  allowNativeControls: false,
  version: 1,
};
export function loadConfig(root, file) {
  const name = file ?? path.join(root, "wskit-design.config.json");
  const cfg = {
    ...defaults,
    ...(file || fs.existsSync(name) ? json(name) : {}),
  };
  if (
    cfg.version !== 1 ||
    !levels.includes(mode(cfg.quality)) ||
    ![cfg.sourceRoots, cfg.contracts, cfg.presets].every(
      (arr) =>
        Array.isArray(arr) &&
        arr.every((v) => typeof v === "string" && v.length),
    ) ||
    !cfg.sourceRoots.length
  )
    throw Error("Invalid wskit-design.config.json");
  return cfg;
}
function discover(root, entries, fallback) {
  return (entries?.length ? entries : fallback).flatMap((name) => {
    const file = inside(root, name);
    if (!fs.existsSync(file)) {
      if (entries?.length)
        throw Error("Missing contract or preset location: " + name);
      return [];
    }
    if (fs.statSync(file).isFile()) return [file];
    const files = fs
      .readdirSync(file)
      .filter((n) => n.endsWith(".json"))
      .map((n) => inside(root, path.join(name, n)));
    if (entries?.length && !files.length)
      throw Error("No JSON files in " + name);
    return files;
  });
}
const lists = (root, cfg) => ({
  contracts: discover(root, cfg.contracts, ["contracts", "examples/contracts"]),
  presets: discover(root, cfg.presets, ["presets", "examples/presets"]),
});
function validate(root, files, kind) {
  const ajv = new Ajv({ allErrors: true, ownProperties: true });
  ajv.addSchema(
    json(path.join(DESIGN_ROOT, "tokens/appearance.schema.json")),
    "appearance.schema.json",
  );
  const check = ajv.compile(
    json(path.join(DESIGN_ROOT, "tokens", kind + ".schema.json")),
  );
  const findings = [],
    values = [];
  for (const file of files) {
    const name = relativeTo(root, file);
    const fail = (reason) =>
      findings.push({
        severity: "error",
        file: name,
        message: name + " " + reason,
      });
    if (kind === "preset-manifest" && fs.statSync(file).size > 16384) {
      fail("preset exceeds 16 KiB");
      continue;
    }
    let value;
    try {
      value = json(file);
    } catch {
      fail("invalid JSON");
      continue;
    }
    if (!check(value)) {
      for (const e of check.errors.slice(0, 8))
        fail("schema " + e.instancePath + " " + e.message);
      continue;
    }
    values.push({ ...value, file: name });
    if (kind === "ux-contract")
      findings.push(...semanticContractFindings(value, name));
  }
  return { files, findings, values };
}
export function validateContracts(root, cfg) {
  return validate(root, lists(root, cfg).contracts, "ux-contract");
}
export function validatePresets(root, cfg) {
  return validate(root, lists(root, cfg).presets, "preset-manifest");
}
export function scanSources(
  files,
  root,
  allowNativeControls = false,
  entries = [],
  cfg = {},
) {
  const findings = [];
  for (const file of files) {
    const rel = relativeTo(root, file);
    const entry = entries.find((e) => e.file === file);
    if (entry?.gone) continue;
    const source = read(file);
    const adapter = cfg.controlRoots?.some(
      (r) => rel === r || rel.startsWith(r + "/"),
    );
    for (const message of audit(rel, source)) {
      const [, n, rule] =
        message.slice(rel.length).match(/^:(\d+) (.+)$/) ?? [];
      if ((allowNativeControls || adapter) && rule === "Use a shared control")
        continue;
      if (
        adapter &&
        /override shared controls|system geometry|semantic color|spacing token/.test(
          rule,
        )
      )
        continue;
      const edited =
        !entry?.ranges || entry.ranges.some(([a, b]) => +n >= a && +n <= b);
      if (!edited) continue;
      const advisory =
        rule.startsWith("Review repeated action") ||
        (cfg.existingToolkit &&
          /Use a shared control|Use system geometry and colors|Do not override shared controls|Use a role or spacing token|Use a semantic color/.test(
            rule,
          ));
      findings.push({
        severity: advisory ? "warning" : "error",
        file: rel,
        message,
      });
    }
  }
  return findings;
}
function brief(q, entries, contracts, findings) {
  const blockers = findings.filter((f) => f.severity === "error");
  const list = entries
    .slice(0, 6)
    .map((e) => e.rel)
    .join(", ");
  const jobs = contracts
    .slice(0, 3)
    .map(
      (c) =>
        c.screen +
        " · " +
        c.job +
        " → " +
        c.primaryAction +
        " [" +
        c.states.map((s) => s.id).join(", ") +
        "]",
    );
  return [
    labels[q] + " · " + (list || "Нет изменений UI"),
    ...jobs,
    ...findings
      .filter((f) => f.message.includes("Review repeated action"))
      .slice(0, 2)
      .map((f) => f.message),
    blockers.length
      ? "Сначала исправить: " +
        blockers
          .slice(0, 3)
          .map((f) => f.message)
          .join(" | ")
      : q === "economy" || !entries.length
        ? "Дополнительный модельный проход не нужен."
        : "Пройди задачу от входа до результата. Что можно убрать, объединить или перенести? Проверь конкурирующие действия, состояния, порядок фокуса, обрезку текста и геометрию. Укажи препятствие, эффект и минимальное исправление.",
    q === "deep"
      ? "Сравни основной, пустой, занятый и ошибочный состояния. Проверь восстановление ввода и узкую ширину."
      : "",
  ]
    .filter(Boolean)
    .join("\n")
    .slice(0, q === "deep" ? 1750 : 1100);
}
export function runQuality({
  projectRoot = process.cwd(),
  configFile,
  requested,
  force = false,
  base,
  files = [],
  examples = false,
} = {}) {
  const root = path.resolve(projectRoot);
  const cfg = loadConfig(root, configFile);
  const requestedLevel = mode(requested ?? cfg.quality);
  if (!levels.includes(requestedLevel)) throw Error("Unknown quality level");
  const targets = lists(root, cfg),
    entries = diffScope(root, cfg, { base, files, examples });
  const changed = entries.map((e) => e.file),
    quality = selectQuality(requestedLevel, changed, root, entries);
  const deps = dependencies(root, cfg, entries, quality);
  const hashes = (names) =>
    names.map((f) => [f, fs.existsSync(f) ? digest(fs.readFileSync(f)) : null]);
  const rules = hashes(
    [
      "scripts/quality.mjs",
      "scripts/scope.mjs",
      "scripts/lint.mjs",
      "scripts/rendered-audit.mjs",
      "tokens/ux-contract.schema.json",
      "tokens/preset-manifest.schema.json",
      "tokens/appearance.schema.json",
      "package-lock.json",
      "DESIGN.md",
      "review/usability-audit.md",
      "review/visual-audit.md",
      "review/complexity-audit.md",
    ].map((n) => path.join(DESIGN_ROOT, n)),
  );
  const inputs = hashes([
    ...changed,
    ...deps.files,
    ...targets.contracts,
    ...targets.presets,
    ...[
      "package-lock.json",
      "pnpm-lock.yaml",
      "yarn.lock",
      "Cargo.lock",
      "src-tauri/Cargo.lock",
      "tsconfig.json",
      "AGENTS.md",
    ].map((n) => path.join(root, n)),
  ]);
  const key = digest(
    JSON.stringify([
      RULES_VERSION,
      rules,
      inputs,
      cfg,
      entries,
      quality,
      examples,
      process.version,
      process.platform,
      os.arch(),
    ]),
  );
  const cache = inside(
    root,
    path.join(cfg.cacheDir, (examples ? "examples" : quality) + ".json"),
  );
  if (!force && fs.existsSync(cache)) {
    try {
      const prev = json(cache);
      if (prev.key === key) {
        const { report } = prev;
        const scoped = targets.contracts
          .map((file) => {
            try {
              return json(file);
            } catch {
              return null;
            }
          })
          .filter((c) => report.matched.includes(c?.screen));
        return {
          ...report,
          model: {
            ...report.model,
            brief: brief(
              quality,
              entries,
              scoped,
              report.deterministic.findings,
            ),
          },
          cacheHit: true,
          skippedChecks: [
            "повтор статических проверок",
            ...prev.report.skippedChecks,
          ],
        };
      }
    } catch {}
  }
  const contracts = validate(root, targets.contracts, "ux-contract"),
    presets = validate(root, targets.presets, "preset-manifest");
  const findings = [
    ...contracts.findings,
    ...presets.findings,
    ...scanSources(changed, root, cfg.allowNativeControls, entries, cfg),
  ];
  const matches = contracts.values.filter((c) =>
    c.sources.some((n) => entries.some((e) => e.rel === n)),
  );
  if (cfg.requireScreenContract) {
    for (const e of entries)
      if (
        !e.gone &&
        isScreen(e.rel) &&
        !matches.some((c) => c.sources.includes(e.rel))
      )
        findings.push({
          file: e.rel,
          severity: quality === "economy" && !e.added ? "warning" : "error",
          message: e.rel + " · нет UX-контракта. Укажите этот путь в sources.",
        });
    for (const c of contracts.values)
      for (const source of c.sources)
        if (!fs.existsSync(inside(root, source)))
          findings.push({
            file: c.file,
            severity: "error",
            message: c.file + " · проверьте sources: " + source,
          });
  }
  // Existing context is informative. A change to one page must not block on inherited debt.
  const contextual =
    quality === "deep"
      ? scanSources(deps.files, root, cfg.allowNativeControls, [], cfg)
      : [];
  const passed = !findings.some((f) => f.severity === "error");
  const budget =
    passed && entries.length
      ? { economy: 0, standard: 1, deep: 3 }[quality]
      : 0;
  const plan = budget
    ? {
        states:
          quality === "deep" && matches.length
            ? [
                ...new Set(matches.flatMap((c) => c.states.map((s) => s.id))),
              ].slice(0, 10)
            : quality === "deep"
              ? ["primary", "empty", "busy", "error"]
              : ["primary"],
        widths: quality === "deep" ? [390, 1280] : [1280],
        screenshots: quality === "deep" ? 4 : 1,
      }
    : null;
  const report = {
    version: 1,
    quality,
    label: labels[quality],
    cacheHit: false,
    changedFiles: entries.map((e) => e.rel),
    dependencies: deps.files.map((f) => relativeTo(root, f)),
    dependencyLimitReached: deps.capped,
    contracts: targets.contracts.map((f) => relativeTo(root, f)),
    matched: matches.map((c) => c.screen),
    presets: targets.presets.map((f) => relativeTo(root, f)),
    deterministic: {
      passed,
      errors: findings.filter((f) => f.severity === "error").length,
      total: findings.length,
      findings: findings
        .sort((a, b) => a.severity.localeCompare(b.severity))
        .slice(0, 30),
      contextCount: contextual.length,
      context: contextual.slice(0, 6).map((f) => f.message),
    },
    model: {
      budget,
      executed: false,
      brief: brief(quality, entries, matches, findings),
    },
    visual: { executed: false, plan },
    skippedChecks: [
      "снимки и UX-оценка выполняются агентом отдельно",
      ...(quality === "economy" ? ["зависимости"] : []),
    ],
  };
  fs.mkdirSync(path.dirname(cache), { recursive: true });
  const temp = cache + "." + crypto.randomUUID() + ".tmp";
  // Store summaries only. Reconstruct the brief from the scoped contracts on demand.
  const compact = { ...report, model: { ...report.model, brief: undefined } };
  fs.writeFileSync(temp, JSON.stringify({ key, report: compact }), {
    flag: "wx",
    mode: 0o600,
  });
  fs.renameSync(temp, cache);
  return report;
}
function args(argv) {
  const out = { files: [] };
  while (argv.length) {
    const flag = argv.shift(),
      [k, ...tail] = flag.split("=");
    if (["--force", "--json", "--examples", "--emit-brief"].includes(k)) {
      out[k.slice(2)] = true;
      continue;
    }
    if (!["--quality", "--base", "--project", "--config", "--file"].includes(k))
      throw Error("Unknown option " + k);
    const v = tail.length ? tail.join("=") : argv.shift();
    if (!v || v.startsWith("--")) throw Error("Missing value " + k);
    if (k === "--quality") out.requested = v;
    if (k === "--file") out.files.push(v);
    if (k === "--base") out.base = v;
    if (k === "--project") out.projectRoot = path.resolve(v);
    if (k === "--config") out.configFile = path.resolve(v);
  }
  return out;
}
if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  try {
    const options = args(process.argv.slice(2));
    const r = runQuality(options),
      d = r.deterministic;
    if (options.json) console.log(JSON.stringify(r, null, 2));
    else if (options["emit-brief"]) console.log(r.model.brief);
    else {
      console.log(
        "UX · " +
          r.label +
          " · " +
          (d.passed ? "статические проверки пройдены" : "ошибки: " + d.errors) +
          " · UI-файлов: " +
          r.changedFiles.length +
          " · контрактов: " +
          r.contracts.length +
          " · пресетов: " +
          r.presets.length +
          " · кэш: " +
          (r.cacheHit ? "да" : "нет"),
      );
      for (const f of d.findings.slice(0, 8))
        console.log(f.severity + " " + f.message);
      if (d.total > 8) console.log("Ещё замечаний: " + (d.total - 8));
      console.log(
        "Пропущено: " +
          r.skippedChecks.join(", ") +
          ". Бюджет дополнительных UX-проходов: " +
          r.model.budget +
          ".",
      );
      if (r.model.budget)
        console.log(
          "Агенту: --emit-brief. Снимков до " + r.visual.plan.screenshots + ".",
        );
    }
    if (!d.passed) process.exitCode = 1;
  } catch (error) {
    console.error(error.message);
    process.exitCode = 2;
  }
}
