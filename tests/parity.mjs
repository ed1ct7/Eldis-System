import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";
import { system, resolve, defaults } from "../dist/index.js";
const hex = (x) => parseInt(x.slice(1), 16),
  rows = [];
for (const preset of Object.keys(system.presets))
  for (const accent of ["auto", ...Object.keys(system.accents)])
    for (const density of Object.keys(system.density))
      for (const radius of [4, 6, 8])
        rows.push({ ...defaults, preset, accent, density, radius });
rows.push(
  { ...defaults, blur: 0 },
  { ...defaults, transparency: false },
  { ...defaults, motion: false },
);
const result = spawnSync(
  "cargo",
  [
    "run",
    "--quiet",
    "--locked",
    "--manifest-path",
    "native/Cargo.toml",
    "--example",
    "resolve",
  ],
  {
    input: rows.map((x) => JSON.stringify(x)).join("\n") + "\n",
    encoding: "utf8",
  },
);
assert.equal(result.status, 0, result.stderr);
const native = result.stdout
  .trim()
  .split(/\r?\n/)
  .map((x) => JSON.parse(x));
assert.equal(native.length, rows.length);
rows.forEach((v, i) => {
  const t = resolve(v);
  assert.deepEqual(native[i], {
    accent: hex(t.accent),
    onAccent: hex(t.onAccent),
    canvas: hex(t.palette.canvas),
    text: hex(t.palette.text),
    radius: v.radius,
    height: t.metrics.control,
    row: t.metrics.row,
    glass: t.glass,
    motion: t.motion,
  });
});
console.log("Rust / TypeScript agreement on " + rows.length + " themes.");
