import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import Ajv from "ajv";
import {
  parseTheme,
  defaults,
  resolve,
  system,
  attributes,
  contrast,
} from "../dist/index.js";
import { audit } from "../scripts/lint.mjs";
const schema = new Ajv().compile(
  JSON.parse(fs.readFileSync("tokens/appearance.schema.json", "utf8")),
);
test("Contract v1: both validators accept the same presets, exact keys and bounded geometry", () => {
  assert.deepEqual(
    parseTheme(fs.readFileSync("tokens/appearance.json", "utf8")),
    defaults,
  );
  for (const entry of [
    { radius: 7 },
    { preset: "missing" },
    { motion: 1 },
    { blur: -1 },
    { blur: 49 },
    { blur: 1.5 },
    { extra: 1 },
    { accent: "constructor" },
    { density: "wide" },
    { version: 2 },
    { preset: null },
    { accent: ["auto"] },
  ]) {
    const v = { ...defaults, ...entry };
    assert.equal(schema(v), false);
    assert.throws(() => parseTheme(v));
  }
  assert.throws(() => parseTheme("{}"));
  assert.throws(() => parseTheme("bad"));
});
test("180 combinations have safe text, state and outline colors", () => {
  let count = 0;
  for (const preset of Object.keys(system.presets))
    for (const accent of ["auto", ...Object.keys(system.accents)])
      for (const density of Object.keys(system.density))
        for (const radius of [4, 6, 8]) {
          const x = { ...defaults, preset, accent, density, radius };
          assert(schema(x));
          const t = resolve(x),
            p = t.palette;
          const ratio = (a, b, r = 4.5) =>
            assert(
              contrast(a, b) >= r,
              [preset, accent, a, b, contrast(a, b)].join(" "),
            );
          for (const bg of [p.canvas, p.control, p.rail, p.paper, p.hover]) {
            ratio(p.text, bg);
            ratio(p.sub, bg);
          }
          for (const bg of [p.canvas, p.control, p.paper]) {
            ratio(p.outline, bg, 3);
            ratio(t.accent, bg, 3);
          }
          for (const fg of [p.ok, p.warn, p.danger, t.accent])
            ratio(fg, p.canvas);
          ratio(t.accent, t.onAccent);
          assert.equal(Number(attributes(x)["data-ws-radius"]), radius);
          count++;
        }
  assert.equal(count, 180);
});
test("Reduced transparency, zero blur, forced colors and reduced motion outrank glass", () => {
  assert(resolve(defaults).glass);
  assert(!resolve(defaults, { reduceTransparency: true }).glass);
  assert(!resolve({ ...defaults, blur: 0 }).glass);
  const hc = resolve(defaults, { forcedColors: true });
  assert(!hc.glass && !hc.motion);
  assert.equal(hc.preset, "contrast");
  assert(!resolve(defaults, { reduceMotion: true }).motion);
});
test("Glass nav text stays legible at the bright extreme", () => {
  const p = system.presets.glass;
  const white =
    "#" +
    [1, 3, 5]
      .map((i) =>
        Math.ceil(parseInt(p.rail.slice(i, i + 2), 16) * 0.75 + 255 * 0.25)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("");
  assert(contrast(white, p.text) >= 4.5);
});
test("Composition checks reject nested cards, hardcoded geometry and direct GDI calls", () => {
  for (const bad of [
    "<Card><Card /></Card>",
    '<div className="rounded-full"/>',
    "<Button style={{borderRadius: 9}}/>",
    "<IconButton/>",
    "<button/>",
  ])
    assert(audit("case.tsx", bad).length, bad);
  assert(audit("test.css", ".x { gap: 7px; color: #777 }").length === 2);
  assert(audit("screen.rs", "RoundRect(hdc,1,1,5,8,7,7)").length);
  assert.deepEqual(
    audit("view.tsx", '<SettingsRow label="Test"><Toggle /></SettingsRow>'),
    [],
  );
});
