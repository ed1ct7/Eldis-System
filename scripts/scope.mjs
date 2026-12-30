import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
export const relativeTo = (root, file) =>
  path.relative(root, file).replaceAll("\\", "/");
const norm = (s) =>
  s.replaceAll("\\", "/").replace(/^\.\//, "").replace(/\/$/, "");
export function inside(root, name) {
  const out = path.resolve(root, name);
  const rel = relativeTo(root, out);
  if (rel === ".." || rel.startsWith("../") || path.isAbsolute(rel))
    throw Error("Path outside project: " + name);
  let ancestor = out;
  while (!fs.existsSync(ancestor) && ancestor !== root)
    ancestor = path.dirname(ancestor);
  const real = relativeTo(fs.realpathSync(root), fs.realpathSync(ancestor));
  if (real === ".." || real.startsWith("../") || path.isAbsolute(real))
    throw Error("External link: " + name);
  return out;
}
const isUi = (name, config) =>
  /\.(?:tsx|jsx|ts|js|s?css|rs)$/i.test(name) &&
  !/(?:\.(?:test|spec|d)\.[jt]sx?$|_tests?\.rs$|(?:^|\/)(?:target|node_modules|__tests__|tests|dist|\.git)\/)/.test(
    name,
  ) &&
  (config.sourceRoots ?? ["src", "crates", "client/src"]).some(
    (d) =>
      norm(d) === "." || name.startsWith(norm(d) + "/") || name === norm(d),
  ) &&
  (!/\.[jt]s$/.test(name) ||
    /(?:style|layout|theme|tokens|router|navigation|appearance|\/ui\/)/i.test(
      name,
    ));
function git(root, args) {
  return execFileSync("git", ["-C", root, "--literal-pathspecs", ...args], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    maxBuffer: 64 * 1024 * 1024,
  });
}
const list = (root, args) => git(root, args).split("\0").filter(Boolean);
export function diffScope(
  root,
  config,
  { base = "HEAD", files = [], examples = false } = {},
) {
  if (examples) return [];
  if (files.length) {
    const edits = new Map(
      diffScope(root, config, { base }).map((e) => [e.rel, e.count]),
    );
    return files.map((name) => {
      const file = inside(root, name);
      const rel = relativeTo(root, file);
      if (!fs.existsSync(file) || !isUi(rel, config))
        throw Error("Unknown UI file: " + name);
      return {
        file,
        rel,
        ranges: null,
        count:
          edits.get(rel) ?? fs.readFileSync(file, "utf8").split("\n").length,
        explicit: true,
      };
    });
  }
  if (!/^[a-zA-Z0-9_][a-zA-Z0-9_./~^-]*$/.test(base))
    throw Error("Invalid --base");
  let rev;
  try {
    rev = git(root, ["rev-parse", "--verify", base + "^{commit}"]).trim();
  } catch {
    if (
      base !== "HEAD" ||
      git(root, ["rev-list", "--all", "--max-count=1"]).trim()
    )
      throw Error("Unknown base " + base);
  }
  const tracked = rev
    ? list(root, ["diff", "--name-only", "--no-renames", "-z", rev, "--"])
    : list(root, ["ls-files", "-z"]);
  const fresh = list(root, [
    "ls-files",
    "--others",
    "--exclude-standard",
    "-z",
  ]);
  return [...new Set([...tracked, ...fresh])]
    .filter((rel) => isUi(rel, config))
    .map((rel) => {
      const file = inside(root, rel);
      const gone = !fs.existsSync(file);
      if (gone) return { file, rel, gone, count: 0, ranges: [] };
      if (!rev || fresh.includes(rel))
        return {
          file,
          rel,
          ranges: null,
          count: fs.readFileSync(file, "utf8").split("\n").length,
          added: true,
        };
      const patch = git(root, [
        "diff",
        "--no-ext-diff",
        "--no-textconv",
        "--no-renames",
        "-U0",
        rev,
        "--",
        rel,
      ]);
      let count = 0;
      const ranges = [
        ...patch.matchAll(/^@@ -\d+(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/gm),
      ].map(([, old, line, size]) => {
        const len = Number(size ?? 1);
        count += Math.max(len, Number(old ?? 1));
        return [+line, +line + len - 1];
      });
      return { file, rel, ranges, count, added: /^new file mode/m.test(patch) };
    });
}
export const isScreen = (name) =>
  /(?:^|\/)(?:pages?\/(?:[^/]+\/)*[^/]+|pages?_[^/]+|[^/]*(?:Page|Screen|View|Dialog|Modal))\.(?:tsx|jsx|rs)$/i.test(
    name,
  );
export function selectQuality(requested, files, root, entries = []) {
  if (requested && requested !== "auto") return requested;
  const names = files.map((f) =>
    path.isAbsolute(f) ? relativeTo(root, f) : norm(f),
  );
  const shared = names.some((n) =>
    /(?:^|\/)(?:shared|common|ui|components|design|theme|tokens|styles?|router|wskit-ui-win)(?:\/|[.])|(?:layout|app|router|navigation|palette|tokens|theme|settings-shell|controls|owner_draw|theme_paint|launcher_layout|panel_render)\.[^/]+$/i.test(
      n,
    ),
  );
  const screens = names.filter(isScreen).length;
  const count = entries.reduce((n, e) => n + e.count, 0);
  if (files.length >= 10 || screens >= 3 || count >= 300) return "deep";
  if (
    shared ||
    screens >= 2 ||
    files.length >= 3 ||
    count >= 35 ||
    entries.some((e) => (e.added || e.gone || e.explicit) && isScreen(e.rel))
  )
    return "standard";
  return "economy";
}
// Bound discovery to static, local imports. No execution of project code.
export function dependencies(root, config, entries, level) {
  const found = new Set(entries.map((e) => e.file)),
    queue = entries.filter((e) => !e.gone).map((e) => [e.file, 0]),
    out = [];
  const limit = level === "deep" ? 48 : level === "standard" ? 12 : 0;
  if (!limit) return { files: [], capped: false };
  while (queue.length) {
    const [file, depth] = queue.shift();
    if (depth >= (level === "deep" ? 3 : 1)) continue;
    const source = fs.readFileSync(file, "utf8");
    const imports =
      /\b(?:from|import|require|use)\s*(?:\(\s*)?["']([.@][^"']+)["']|(?:use\s+crate::|mod\s+)([a-zA-Z_]\w*)/g;
    for (const [, js, rs] of source.matchAll(imports)) {
      const base = rs
        ? path.resolve(path.dirname(file), rs)
        : js.startsWith("@/")
          ? path.resolve(root, config.aliasRoot ?? "src", js.slice(2))
          : path.resolve(path.dirname(file), js);
      const stem = base.replace(/\.js$/, "");
      for (const tail of rs
        ? [".rs", "/mod.rs"]
        : [
            "",
            ".tsx",
            ".ts",
            ".jsx",
            ".js",
            ".css",
            "/index.tsx",
            "/index.ts",
          ]) {
        const next = stem + tail,
          rel = relativeTo(root, next);
        if (
          !fs.existsSync(next) ||
          !fs.statSync(next).isFile() ||
          !/\.(?:[jt]sx?|s?css|rs)$/.test(rel) ||
          !config.sourceRoots.some((d) => rel.startsWith(norm(d) + "/"))
        )
          continue;
        if (found.has(next)) break;
        inside(root, next);
        if (out.length >= limit) return { files: out, capped: true };
        found.add(next);
        out.push(next);
        queue.push([next, depth + 1]);
        break;
      }
    }
  }
  return { files: out, capped: false };
}
