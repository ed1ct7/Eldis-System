import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";
import { system, resolve, defaults } from "../dist/index.js";
const hex = (x) => parseInt(x.slice(1), 16),
  rows = [];
for (const preset of Object.keys(system.presets))
  for (const accent of ["auto", ...Object.keys(system.accents)])
    for (const density of Object.keys(system.density))
      for (const radius of system.radii)
        rows.push({ ...defaults, preset, accent, density, radius });
rows.push(
  { ...defaults, preset: "porcelain", surfaceStyle: "glass" },
  { ...defaults, blur: 0 },
  { ...defaults, transparency: false },
  { ...defaults, motion: false },
  { ...defaults, surfaceStyle: "solid" },
  { ...defaults, surfaceStyle: "flat" },
  { ...defaults, surfaceStyle: "outline" },
  { ...defaults, preset: "graphite", surfaceStyle: "glass" },
  {
    ...defaults,
    preset: "graphite",
    radius: 0,
    blur: 0,
    transparency: false,
    motion: false,
    surfaceStyle: "flat",
    paletteOverrides: {
      canvas: "#0B0F0C",
      text: "#8CFF9E",
      accent: "#00FF66",
      onAccent: "#142536",
      surfaceActive: "#12241A",
      textDisabled: "#4F785A",
    },
  },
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
    statuses: Object.entries(system.statusMarkers).map(([state, marker]) => [
      state,
      marker ? marker + " Результат" : "Результат",
      system.metrics.statusHeight,
      system.space[1],
      system.type.caption,
    ]),
    layers: Object.entries(t.layers).map(([role, layer]) => [
      role,
      hex(layer.color),
      layer.opacity,
      hex(layer.opaque),
    ]),
    accent: hex(t.accent),
    onAccent: hex(t.onAccent),
    canvas: hex(t.palette.canvas),
    text: hex(t.palette.text),
    surfaceActive: hex(t.palette.surfaceActive),
    textDisabled: hex(t.palette.textDisabled),
    surfaceStyle: t.surfaceStyle,
    radius: v.radius,
    height: t.metrics.control,
    row: t.metrics.row,
    glass: t.glass,
    motion: t.motion,
  });
});
console.log("Rust / TypeScript agreement on " + rows.length + " themes.");
