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
  overrideVars,
  contrast,
} from "../dist/index.js";
import { audit } from "../scripts/lint.mjs";
test("Material layers respect overrides and opaque environments", () => {
  const appearance = {
    ...defaults,
    paletteOverrides: { rail: "#112233", accent: "#abcd12", paper: "#010203" },
  };
  const { layers } = resolve(appearance);
  assert.deepEqual(layers.navigation, {
    color: "#112233",
    opacity: 75,
    opaque: "#112233",
  });
  assert.equal(layers.focus.color.toLowerCase(), "#abcd12");
  assert.equal(layers.panel.opaque, "#010203");
  assert.deepEqual(layers.panelVeilBottom, {
    color: "#101622",
    opacity: 28,
    opaque: "#010203",
  });
  assert.equal(layers.panelPillHover.opacity, 13);
  const light = resolve({
    ...appearance,
    preset: "porcelain",
    surfaceStyle: "glass",
  }).layers;
  assert.deepEqual(light.panelVeilBottom, {
    color: "#EBF2FC",
    opacity: 26,
    opaque: "#010203",
  });
  assert.equal(light.panelPillActive.opacity, 68);
  for (const env of [{ forcedColors: true }, { reduceTransparency: true }]) {
    const theme = resolve(appearance, env);
    for (const layer of Object.values(theme.layers)) {
      assert.equal(layer.color, layer.opaque);
      assert.equal(layer.opacity, 100);
    }
    if (env.forcedColors)
      assert.equal(theme.layers.navigation.color, system.presets.contrast.rail);
  }
});
const schema = new Ajv().compile(
  JSON.parse(fs.readFileSync("tokens/appearance.schema.json", "utf8")),
);
test("Contract v1: both validators accept the same presets, exact keys, optional v0.3 fields and bounded geometry", () => {
  assert.deepEqual(
    parseTheme(fs.readFileSync("tokens/appearance.json", "utf8")),
    defaults,
  );
  for (const ok of [
    { ...defaults, radius: 0 },
    { ...defaults, surfaceStyle: "flat" },
    { ...defaults, surfaceStyle: "outline" },
    { ...defaults, preset: "graphite", surfaceStyle: "glass" },
    {
      ...defaults,
      radius: 0,
      surfaceStyle: "flat",
      paletteOverrides: {
        canvas: "#0B0F0C",
        text: "#8CFF9E",
        accent: "#00FF66",
        surfaceActive: "#12241A",
        textDisabled: "#4F785A",
      },
    },
  ]) {
    assert.equal(schema(ok), true, JSON.stringify(ok));
    assert.deepEqual(parseTheme(ok), ok);
  }
  for (const entry of [
    { radius: 7 },
    { radius: 2 },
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
    { surfaceStyle: "acrylic" },
    { surfaceStyle: null },
    { paletteOverrides: null },
    { paletteOverrides: [] },
    { paletteOverrides: { canvas: "#fff" } },
    { paletteOverrides: { canvas: "url(https://example.invalid/x)" } },
    { paletteOverrides: { canvas: "javascript:alert(1)" } },
    { paletteOverrides: { canvas: "#112233FF" } },
    { paletteOverrides: { font: "C:/Windows/Fonts/a.ttf" } },
    { paletteOverrides: { unknown: "#112233" } },
  ]) {
    const v = { ...defaults, ...entry };
    assert.equal(schema(v), false, JSON.stringify(entry));
    assert.throws(() => parseTheme(v), JSON.stringify(entry));
  }
  assert.throws(() => parseTheme("{}"));
  assert.throws(() => parseTheme("bad"));
});
test("240 combinations have safe text, active/disabled separation and outline colors", () => {
  let count = 0;
  for (const preset of Object.keys(system.presets))
    for (const accent of ["auto", ...Object.keys(system.accents)])
      for (const density of Object.keys(system.density))
        for (const radius of system.radii) {
          const x = { ...defaults, preset, accent, density, radius };
          assert(schema(x));
          const t = resolve(x),
            p = t.palette;
          const ratio = (a, b, r = 4.5) =>
            assert(
              contrast(a, b) >= r,
              [preset, accent, a, b, contrast(a, b)].join(" "),
            );
          assert.notEqual(p.surfaceActive, p.hover, preset);
          assert.notEqual(p.textDisabled, p.sub, preset);
          for (const bg of [
            p.canvas,
            p.control,
            p.rail,
            p.paper,
            p.hover,
            p.surfaceActive,
          ]) {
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
  assert.equal(count, 240);
});
test("Reduced transparency, zero blur, forced colors, surfaceStyle and reduced motion outrank glass", () => {
  assert(resolve(defaults).glass);
  assert(!resolve({ ...defaults, surfaceStyle: "solid" }).glass);
  assert(!resolve({ ...defaults, surfaceStyle: "flat" }).glass);
  assert(!resolve({ ...defaults, surfaceStyle: "outline" }).glass);
  assert(
    resolve({ ...defaults, preset: "graphite", surfaceStyle: "glass" }).glass,
  );
  assert.equal(
    attributes({ ...defaults, surfaceStyle: "flat" })["data-ws-surface"],
    "flat",
  );
  assert(!resolve(defaults, { reduceTransparency: true }).glass);
  assert(!resolve({ ...defaults, blur: 0 }).glass);
  const custom = {
    ...defaults,
    paletteOverrides: { canvas: "#0B0F0C", text: "#8CFF9E" },
  };
  assert.equal(resolve(custom).palette.canvas, "#0B0F0C");
  assert.equal(overrideVars(custom)["--ws-canvas"], "#0B0F0C");
  const hc = resolve(custom, { forcedColors: true });
  assert(!hc.glass && !hc.motion);
  assert.equal(hc.preset, "contrast");
  assert.equal(hc.material, "system-contrast");
  assert.equal(hc.palette.canvas, system.presets.contrast.canvas);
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
