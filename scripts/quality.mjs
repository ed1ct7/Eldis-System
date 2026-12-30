import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import os from "node:os";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import Ajv from "ajv";
import { audit } from "./lint.mjs";

export const RULES_VERSION = "ux-quality-v1";
const DESIGN_ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const UI_EXTENSIONS = new Set([".tsx", ".jsx", ".ts", ".js", ".css", ".scss", ".rs"]);
const SHARED_NAMES = /(?:component|components|theme|tokens|layout|router|route|shared|common|ui|styles?)/i;

function readJson(file, fallback = null) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return fallback;
  }
}

function stable(value) {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === "object")
    return Object.fromEntries(Object.keys(value).sort().map((key) => [key, stable(value[key])]));
  return value;
}

function sha256(value) {
  return crypto.createHash("sha256").update(value).digest("hex");
}

function relativeTo(root, file) {
  return path.relative(root, file).replaceAll(path.sep, "/");
}

function pathExists(file) {
  try { return fs.existsSync(file); } catch { return false; }
}

export function loadConfig(projectRoot, configFile) {
  const file = configFile || path.join(projectRoot, "wskit-design.config.json");
  const config = readJson(file, {});
  return {
    version: 1,
    quality: "auto",
    sourceRoots: ["src", "crates", "client/src"],
    contracts: [],
    presets: [],
    cacheDir: ".wskit-design-cache",
    allowNativeControls: false,
    ...config,
    _file: file,
  };
}

function git(projectRoot, args) {
  try {
    return execFileSync("git", ["-C", projectRoot, ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  } catch {
    return "";
  }
}

export function changedFiles(projectRoot, config = {}) {
  const output = git(projectRoot, ["status", "--porcelain=v1"]);
  const files = [];
  for (const line of output.split(/\r?\n/)) {
    if (!line.trim()) continue;
    const raw = line.slice(3).trim();
    const file = raw.includes(" -> ") ? raw.split(" -> ").at(-1) : raw;
    const absolute = path.resolve(projectRoot, file);
    if (!pathExists(absolute) || !UI_EXTENSIONS.has(path.extname(file).toLowerCase())) continue;
    files.push(absolute);
  }
  if (files.length) return [...new Set(files)];
  if (git(projectRoot, ["rev-parse", "--show-toplevel"]).trim()) return [];
  const roots = (config.sourceRoots || []).map((root) => path.resolve(projectRoot, root));
  return roots.flatMap((root) => {
    if (!pathExists(root)) return [];
    const result = [];
    const walk = (dir) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        if (entry.name === "node_modules" || entry.name.startsWith(".")) continue;
        const absolute = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(absolute);
        else if (UI_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) result.push(absolute);
      }
    };
    walk(root);
    return result;
  });
}

export function selectQuality(requested, files, projectRoot) {
  if (requested && requested !== "auto") return requested;
  if (!files.length) return "economy";
  const names = files.map((file) => relativeTo(projectRoot, file));
  const shared = names.some((name) => SHARED_NAMES.test(name) || /(^|\/)(shared|common|ui|design|theme|tokens)(\/|$)/i.test(name));
  const screens = names.filter((name) => /(?:page|screen|view|route|settings)/i.test(name)).length;
  if (files.length >= 10 || screens >= 3) return "deep";
  if (shared || screens >= 2 || files.length >= 3) return "standard";
  return "economy";
}

function contractFiles(projectRoot, config) {
  const roots = config.contracts?.length ? config.contracts : ["contracts", "examples/contracts"];
  return roots.flatMap((entry) => {
    const file = path.resolve(projectRoot, entry);
    if (pathExists(file) && fs.statSync(file).isFile()) return [file];
    if (!pathExists(file)) return [];
    return fs.readdirSync(file, { withFileTypes: true })
      .filter((item) => item.isFile() && item.name.endsWith(".json"))
      .map((item) => path.join(file, item.name));
  });
}

function presetFiles(projectRoot, config) {
  const roots = config.presets?.length ? config.presets : ["presets", "examples/presets"];
  return roots.flatMap((entry) => {
    const file = path.resolve(projectRoot, entry);
    if (pathExists(file) && fs.statSync(file).isFile()) return [file];
    if (!pathExists(file)) return [];
    return fs.readdirSync(file, { withFileTypes: true })
      .filter((item) => item.isFile() && (item.name.endsWith(".json") || item.name.endsWith(".wskit-preset.json")))
      .map((item) => path.join(file, item.name));
  });
}

function semanticContractFindings(contract, file) {
  const findings = [];
  const prefix = `${file}:contract`;
  const modes = new Set((contract.modes || []).map((mode) => mode.id));
  const actions = new Map((contract.actions || []).map((action) => [action.id, action]));
  const fail = (message, severity = "error") => findings.push({ severity, file, message: `${prefix} ${message}` });
  if (!actions.has(contract.primaryAction)) fail(`primaryAction '${contract.primaryAction}' does not reference an action`);
  for (const mode of contract.modes || []) {
    for (const id of mode.availableActions || []) if (!actions.has(id)) fail(`mode '${mode.id}' references unknown action '${id}'`);
    for (const id of mode.exclusiveWith || []) if (!modes.has(id)) fail(`mode '${mode.id}' references unknown mode '${id}'`);
  }
  for (const action of contract.actions || []) {
    for (const mode of action.availableIn || []) if (!modes.has(mode)) fail(`action '${action.id}' references unknown mode '${mode}'`);
    for (const id of action.mutuallyExclusiveWith || []) if (!actions.has(id)) fail(`action '${action.id}' references unknown action '${id}'`);
    if (action.primary && !action.nextStep) fail(`primary action '${action.id}' has no nextStep`);
  }
  for (const state of contract.states || []) {
    if (state.requiredAction && !actions.has(state.requiredAction)) fail(`state '${state.id}' references unknown requiredAction '${state.requiredAction}'`);
  }
  const byGroup = new Map();
  for (const action of contract.actions || []) if (action.primary) {
    const group = byGroup.get(action.group) || [];
    group.push(action);
    byGroup.set(action.group, group);
  }
  for (const [group, primary] of byGroup) {
    for (let i = 0; i < primary.length; i++) for (let j = i + 1; j < primary.length; j++) {
      const a = primary[i], b = primary[j];
      const exclusive = a.mutuallyExclusiveWith?.includes(b.id) && b.mutuallyExclusiveWith?.includes(a.id);
      if (!exclusive) fail(`group '${group}' has competing primary actions '${a.id}' and '${b.id}'`);
    }
  }
  return findings;
}

export function validateContracts(projectRoot, config) {
  const schema = readJson(path.join(DESIGN_ROOT, "tokens/ux-contract.schema.json"));
  const ajv = new Ajv({ allErrors: true, strict: false });
  const validate = ajv.compile(schema);
  const findings = [];
  const files = contractFiles(projectRoot, config);
  for (const file of files) {
    const value = readJson(file);
    if (!value) {
      findings.push({ severity: "error", file, message: "contract is not valid JSON" });
      continue;
    }
    if (!validate(value)) findings.push(...(validate.errors || []).map((error) => ({ severity: "error", file, message: `schema ${error.instancePath || "/"} ${error.message}` })));
    else findings.push(...semanticContractFindings(value, relativeTo(projectRoot, file)));
  }
  return { files, findings };
}

export function validatePresets(projectRoot, config) {
  const appearance = readJson(path.join(DESIGN_ROOT, "tokens/appearance.schema.json"));
  const schema = readJson(path.join(DESIGN_ROOT, "tokens/preset-manifest.schema.json"));
  const ajv = new Ajv({ allErrors: true, strict: false });
  ajv.addSchema(appearance, "appearance.schema.json");
  const validate = ajv.compile(schema);
  const findings = [];
  const files = presetFiles(projectRoot, config);
  for (const file of files) {
    const value = readJson(file);
    if (!value) {
      findings.push({ severity: "error", file, message: "preset is not valid JSON" });
      continue;
    }
    if (!validate(value)) findings.push(...(validate.errors || []).map((error) => ({ severity: "error", file, message: `schema ${error.instancePath || "/"} ${error.message}` })));
  }
  return { files, findings };
}

export function scanSources(files, projectRoot, allowNativeControls = false) {
  const findings = [];
  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    if (!UI_EXTENSIONS.has(ext)) continue;
    let source;
    try { source = fs.readFileSync(file, "utf8"); } catch { continue; }
    if (allowNativeControls && /\.(tsx|jsx)$/i.test(file)) {
      source = source.replace(/<button\b[\s\S]*?>[\s\S]*?<\/button\s*>/gi, "");
    }
    for (const message of audit(relativeTo(projectRoot, file), source)) {
      findings.push({ severity: "error", file: relativeTo(projectRoot, file), message });
    }
  }
  return findings;
}

function relevantFiles(files, projectRoot) {
  return files.map((file) => relativeTo(projectRoot, file)).filter(Boolean);
}

export function buildCacheKey({ projectRoot, config, quality, files, contractFiles: contracts = [], presetFiles: presets = [] }) {
  const contents = [...files, ...contracts, ...presets]
    .filter(pathExists)
    .sort()
    .map((file) => ({ file: relativeTo(projectRoot, file), source: fs.readFileSync(file, "utf8") }));
  const lockfiles = ["package-lock.json", "pnpm-lock.yaml", "yarn.lock", "Cargo.lock"]
    .map((file) => path.join(projectRoot, file)).filter(pathExists)
    .map((file) => ({ file: relativeTo(projectRoot, file), source: fs.readFileSync(file, "utf8") }));
  return sha256(JSON.stringify(stable({
    rules: RULES_VERSION,
    quality,
    config,
    files: contents,
    lockfiles,
    node: process.version,
    platform: `${process.platform}-${os.arch()}`,
  })));
}

function cachePath(projectRoot, config) {
  const directory = path.resolve(projectRoot, config.cacheDir || ".wskit-design-cache");
  return { directory, file: path.join(directory, "quality.json") };
}

function writeCache(file, value) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const temporary = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(temporary, JSON.stringify(value, null, 2));
  fs.renameSync(temporary, file);
}

export function createModelBrief({ projectRoot, quality, files, contracts, findings }) {
  const allScoped = relevantFiles(files, projectRoot);
  const scoped = allScoped.slice(0, 12);
  const contractNames = contracts.map((file) => relativeTo(projectRoot, file));
  const blocking = findings.filter((finding) => finding.severity === "error").slice(0, 8).map((finding) => finding.message);
  const budget = quality === "economy" ? 0 : quality === "standard" ? 1 : 3;
  return [
    `UX review scope: ${scoped.length ? scoped.join(", ") : "no changed UI files"}${allScoped.length > scoped.length ? ` and ${allScoped.length - scoped.length} more changed files` : ""}.`,
    `Quality tier: ${quality}. Model passes budget: ${budget}.`,
    `Contracts: ${contractNames.length ? contractNames.join(", ") : "none discovered"}.`,
    "Review information architecture, one primary action per active group, grouping, hierarchy, spacing, state recovery and visible next steps.",
    blocking.length ? `Resolve deterministic findings first: ${blocking.join(" | ")}` : "No deterministic blockers were found. Inspect the scoped screen and its contract only.",
  ].join("\n");
}

export function runQuality({ projectRoot = process.cwd(), requested = "auto", configFile, force = false } = {}) {
  const config = loadConfig(projectRoot, configFile);
  const files = changedFiles(projectRoot, config);
  const quality = selectQuality(requested === "auto" ? config.quality : requested, files, projectRoot);
  const contracts = contractFiles(projectRoot, config);
  const presets = presetFiles(projectRoot, config);
  const key = buildCacheKey({ projectRoot, config, quality, files, contractFiles: contracts, presetFiles: presets });
  const cache = cachePath(projectRoot, config);
  const previous = !force ? readJson(cache.file) : null;
  if (previous?.key === key) return { ...previous.report, cacheHit: true, skippedChecks: ["unchanged inputs"] };

  const contractResult = validateContracts(projectRoot, config);
  const presetResult = validatePresets(projectRoot, config);
  const findings = [
    ...contractResult.findings,
    ...presetResult.findings,
    ...scanSources(files, projectRoot, config.allowNativeControls),
  ];
  const skippedChecks = [];
  if (quality === "economy") skippedChecks.push("screenshots", "model review", "dependency expansion");
  else if (quality === "standard") skippedChecks.push("multi-state screenshots", "deep model review");
  const report = {
    version: 1,
    project: projectRoot,
    quality,
    cacheHit: false,
    changedFiles: relevantFiles(files, projectRoot),
    contracts: contractResult.files.map((file) => relativeTo(projectRoot, file)),
    presets: presetResult.files.map((file) => relativeTo(projectRoot, file)),
    deterministic: { passed: findings.length === 0, findings },
    model: { budget: quality === "economy" ? 0 : quality === "standard" ? 1 : 3, brief: createModelBrief({ projectRoot, quality, files, contracts, findings }) },
    skippedChecks,
  };
  writeCache(cache.file, { key, report });
  return report;
}

function parseArgs(argv) {
  const args = { quality: "auto", project: process.cwd(), json: false, brief: false, force: false };
  for (let index = 0; index < argv.length; index++) {
    const arg = argv[index];
    if (arg === "--json") args.json = true;
    else if (arg === "--emit-brief") args.brief = true;
    else if (arg === "--force") args.force = true;
    else if (arg === "--quality") args.quality = argv[++index] || "auto";
    else if (arg.startsWith("--quality=")) args.quality = arg.slice(10);
    else if (arg === "--project") args.project = path.resolve(argv[++index] || process.cwd());
    else if (arg.startsWith("--project=")) args.project = path.resolve(arg.slice(10));
    else if (arg === "--config") args.config = path.resolve(argv[++index] || "");
    else if (arg.startsWith("--config=")) args.config = path.resolve(arg.slice(9));
  }
  if (!["auto", "economy", "standard", "deep"].includes(args.quality)) throw new Error(`Unknown quality tier: ${args.quality}`);
  return args;
}

function printReport(report, json, brief) {
  if (brief) {
    console.log(report.model.brief);
    return;
  }
  if (json) {
    console.log(JSON.stringify(report, null, 2));
    return;
  }
  const state = report.deterministic.passed ? "PASS" : "FAIL";
  console.log(`UX quality ${state} · ${report.quality} · cache ${report.cacheHit ? "hit" : "miss"}`);
  console.log(`Changed UI files: ${report.changedFiles.length}. Contracts: ${report.contracts.length}. Presets: ${report.presets.length}.`);
  if (report.deterministic.findings.length) for (const finding of report.deterministic.findings.slice(0, 16)) console.log(`- ${finding.message}`);
  if (report.skippedChecks.length) console.log(`Skipped: ${report.skippedChecks.join(", ")}.`);
  console.log("Model brief available with --emit-brief.");
}

const invoked = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (invoked) {
  try {
    const args = parseArgs(process.argv.slice(2));
    const report = runQuality({ projectRoot: args.project, requested: args.quality, configFile: args.config, force: args.force });
    printReport(report, args.json, args.brief);
    if (!report.deterministic.passed) process.exitCode = 1;
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 2;
  }
}
