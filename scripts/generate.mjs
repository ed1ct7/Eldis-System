import fs from "node:fs";
import { execFileSync } from "node:child_process";
const spec = JSON.parse(fs.readFileSync("tokens/system.json", "utf8")),
  check = process.argv.includes("--check");
function write(path, data) {
  data = data.trimEnd() + "\n";
  if (check) {
    if (
      !fs.existsSync(path) ||
      fs.readFileSync(path, "utf8").replaceAll("\r\n", "\n") !== data
    )
      throw Error("Generated file differs: " + path);
  } else fs.writeFileSync(path, data);
}
const keys = Object.keys,
  entries = Object.entries;
const presets = keys(spec.presets),
  accents = ["auto", ...keys(spec.accents)],
  densities = keys(spec.density),
  radii = spec.radii,
  surfaceStyles = spec.surfaceStyles;
const hexColor = { type: "string", pattern: "^#[0-9A-Fa-f]{6}$" };
const paletteOverrideKeys = [
  "canvas",
  "paper",
  "rail",
  "control",
  "hover",
  "surfaceActive",
  "text",
  "sub",
  "textDisabled",
  "edge",
  "outline",
  "ok",
  "warn",
  "danger",
  "accent",
  "onAccent",
];
const required = {
  version: { const: spec.version },
  preset: { enum: presets },
  density: { enum: densities },
  accent: { enum: accents },
  radius: { enum: radii },
  blur: { type: "integer", minimum: 0, maximum: 48 },
  transparency: { type: "boolean" },
  motion: { type: "boolean" },
};
const properties = {
  ...required,
  surfaceStyle: { enum: surfaceStyles },
  paletteOverrides: {
    type: "object",
    additionalProperties: false,
    properties: Object.fromEntries(
      paletteOverrideKeys.map((k) => [k, hexColor]),
    ),
  },
};
write(
  "tokens/appearance.schema.json",
  JSON.stringify(
    {
      $schema: "http://json-schema.org/draft-07/schema#",
      title: "wskit appearance v1",
      type: "object",
      additionalProperties: false,
      properties,
      required: keys(required),
    },
    null,
    2,
  ),
);
write("tokens/appearance.json", JSON.stringify(spec.defaults, null, 2));
const note = "Generated from tokens/system.json by npm run generate.";
write(
  "src/generated.ts",
  "// " +
    note +
    "\nexport const system = " +
    JSON.stringify(spec, null, 2) +
    " as const;",
);
const css = (props, unit = "") =>
  entries(props)
    .filter(([, v]) => v !== undefined)
    .map(
      ([k, v]) =>
        "  --ws-" +
        k.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase()) +
        ": " +
        v +
        (typeof unit === "function" ? unit(k) : unit) +
        ";",
    )
    .join("\n");
const block = (selector, body) => selector + " {\n" + body + "\n}\n";
let out =
  "/* " +
  note +
  " */\n" +
  block(
    "[data-ws-preset]",
    css(Object.fromEntries(spec.space.map((n, i) => ["s" + i, n])), "px") +
      "\n" +
      css(
        Object.fromEntries(
          entries(spec.type).map(([k, n]) => ["font-" + k, n]),
        ),
        "px",
      ) +
      "\n" +
      css(spec.metrics, (k) =>
        ["fast", "normal", "slow"].includes(k) ? "ms" : "px",
      ) +
      "\n" +
      css({
        radius: spec.defaults.radius + "px",
        blur: spec.defaults.blur + "px",
      }),
  );
for (const [id, p] of entries(spec.presets)) {
  const { light, glass, name, defaultAccent, surfaceStyle, ...colors } = p,
    base = '[data-ws-preset="' + id + '"]',
    key = light ? "light" : "dark";
  out += block(
    base,
    "  color-scheme: " +
      key +
      ";\n" +
      css({
        ...colors,
        control: undefined,
        controlBg: colors.control,
        accent: spec.accents[defaultAccent][key],
        onAccent: light ? "#FFFFFF" : "#091320",
      }),
  );
  if (id !== "contrast")
    for (const [a, values] of entries(spec.accents))
      out += block(
        base + '[data-ws-accent="' + a + '"]',
        css({ accent: values[key] }),
      );
}
for (const [id, row] of entries(spec.density))
  out += block('[data-ws-density="' + id + '"]', css(row, "px"));
for (const k of radii)
  out += block('[data-ws-radius="' + k + '"]', css({ radius: k + "px" }));
for (let i = 0; i <= 48; i++)
  out += block('[data-ws-blur="' + i + '"]', css({ blur: i + "px" }));
const roles = entries(spec.materials);
const paletteVar = (key) =>
  "var(--ws-" +
  (key === "control"
    ? "control-bg"
    : key.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase())) +
  ")";
const materialColor = (key) => (key.startsWith("#") ? key : paletteVar(key));
const materialCss = (mode, light = false) =>
  css(
    Object.fromEntries(
      roles.map(([role, token]) => {
        const { opaque, outline } = token;
        const { color, opacity } = (light && token.light) || token;
        if (!Number.isInteger(opacity) || opacity < 0 || opacity > 100)
          throw Error("Invalid material opacity: " + role);
        const solid = paletteVar(
          mode === "outline" ? (outline ?? opaque) : opaque,
        );
        return [
          "material-" + role,
          mode !== "glass"
            ? solid
            : opacity === 100
              ? materialColor(color)
              : `color-mix(in srgb, ${materialColor(color)} ${opacity}%, transparent)`,
        ];
      }),
    ),
  );
out += block("[data-ws-preset]", materialCss("solid"));
out += block(
  '[data-ws-preset][data-ws-surface="outline"]',
  materialCss("outline"),
);
out += block(
  "@supports (backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))",
  block(
    "@media not (prefers-reduced-transparency: reduce)",
    block(
      "@media not (forced-colors: active)",
      block(
        '[data-ws-preset][data-ws-material="glass"]',
        materialCss("glass"),
      ) +
        entries(spec.presets)
          .filter(([, p]) => p.light)
          .map(([id]) =>
            block(
              `[data-ws-preset="${id}"][data-ws-material="glass"]`,
              materialCss("glass", true),
            ),
          )
          .join(""),
    ),
  ),
);
write("src/generated.css", out);
const cap = (s) => s[0].toUpperCase() + s.slice(1),
  snake = (s) => s.replace(/[A-Z]/g, (m) => "_" + m.toLowerCase()),
  hex = (s) => "Color(0x" + s.slice(1) + ")";
const en = (name, values) =>
  '#[derive(serde::Serialize,serde::Deserialize,Debug,Clone,Copy,PartialEq,Eq)] #[serde(rename_all="lowercase")] pub enum ' +
  name +
  "{" +
  values.map(cap).join(",") +
  "}";
let rs =
  "// " +
  note +
  "\n" +
  en("Preset", presets) +
  en("Accent", accents) +
  en("Density", densities) +
  en("SurfaceStyle", surfaceStyles);
rs +=
  en("MaterialRole", keys(spec.materials)).replace("lowercase", "camelCase") +
  "impl MaterialRole {pub const ALL: [Self;" +
  roles.length +
  "] = [" +
  roles.map(([k]) => "Self::" + cap(k)).join(",") +
  "];}" +
  "impl Theme {pub fn layer(self, role: MaterialRole)->MaterialLayer {let p=self.palette; let ((color, opacity), opaque) = match role {" +
  roles
    .map(([k, { color, opacity, opaque, outline, light }]) => {
      const pair = (key, alpha) => {
        if (key.startsWith("#") && !/^#[0-9a-f]{6}$/i.test(key))
          throw Error("Invalid material color: " + k);
        return (
          "(" +
          (key.startsWith("#") ? hex(key) : "p." + snake(key)) +
          "," +
          alpha +
          ")"
        );
      };
      const dark = pair(color, opacity);
      const solid = "p." + snake(opaque);
      return (
        "MaterialRole::" +
        cap(k) +
        " => (" +
        (light
          ? "if p.light {" +
            pair(light.color, light.opacity) +
            "} else {" +
            dark +
            "}"
          : dark) +
        "," +
        (outline
          ? "if self.surface_style == SurfaceStyle::Outline {p." +
            snake(outline) +
            "} else {" +
            solid +
            "}"
          : solid) +
        ")"
      );
    })
    .join(",") +
  "}; if matches!(self.material,Material::Glass{..}) {MaterialLayer{color,opacity,opaque}} else {MaterialLayer{color:opaque,opacity:100,opaque}}}}";
const states = entries(spec.statusMarkers);
rs +=
  en("ShortStatus", keys(spec.statusMarkers)) +
  "impl ShortStatus {pub const ALL: [Self;" +
  states.length +
  "] = [" +
  states.map(([k]) => "Self::" + cap(k)).join(",") +
  "]; pub const fn marker(self) -> &'static str { match self {" +
  states
    .map(([k, mark]) => "Self::" + cap(k) + "=>" + JSON.stringify(mark))
    .join(",") +
  "}}}";
const d = spec.defaults;
rs +=
  "impl Default for Appearance {fn default()->Self {Self{version:" +
  d.version +
  ",preset:Preset::" +
  cap(d.preset) +
  ",density:Density::" +
  cap(d.density) +
  ",accent:Accent::" +
  cap(d.accent) +
  ",radius:" +
  d.radius +
  ",blur:" +
  d.blur +
  ",transparency:" +
  d.transparency +
  ",motion:" +
  d.motion +
  ",surface_style:None,palette_overrides:None}}}";
const fields = (obj) =>
  entries(obj)
    .map(([k, v]) => snake(k) + ":" + v)
    .join(",");
rs +=
  "impl Density{pub const fn metrics(self)->Metrics{match self{" +
  entries(spec.density)
    .map(([id, v]) => "Self::" + cap(id) + "=>Metrics{" + fields(v) + "}")
    .join(",") +
  "}}}";
rs +=
  "impl Preset{pub const fn default_surface_style(self)->SurfaceStyle{match self{" +
  entries(spec.presets)
    .map(
      ([id, p]) =>
        "Self::" + cap(id) + "=>SurfaceStyle::" + cap(p.surfaceStyle),
    )
    .join(",") +
  "}}pub const fn colors(self,accent:Accent)->Palette{match self{" +
  entries(spec.presets)
    .map(([id, p]) => {
      const { name, light, glass, defaultAccent, surfaceStyle, ...colors } = p,
        key = light ? "light" : "dark";
      const color = hex(spec.accents[defaultAccent][key]);
      return (
        "Self::" +
        cap(id) +
        "=> Palette{" +
        fields(
          Object.fromEntries(entries(colors).map(([k, v]) => [k, hex(v)])),
        ) +
        ",light:" +
        light +
        ",glass:" +
        glass +
        ",on_accent:" +
        hex(light ? "#FFFFFF" : "#091320") +
        ",accent:" +
        (id === "contrast"
          ? color
          : "match accent {Accent::Auto=>" +
            color +
            "," +
            entries(spec.accents)
              .map(([a, c]) => "Accent::" + cap(a) + "=>" + hex(c[key]))
              .join(",") +
            "}") +
        "}"
      );
    })
    .join(",") +
  "}}}";
rs += "pub const RADII:[u8;" + radii.length + "]=[" + radii + "];";
rs += "pub const SPACE:[u16;" + spec.space.length + "]=[" + spec.space + "];";
for (const [k, v] of entries({ ...spec.type, ...spec.metrics }))
  rs +=
    "pub const " +
    k.replace(/[A-Z]/g, (m) => "_" + m).toUpperCase() +
    ":u16=" +
    v +
    ";";
write(
  "native/src/generated.rs",
  execFileSync("rustfmt", ["--edition", "2024", "--emit", "stdout"], {
    input: rs,
    encoding: "utf8",
  }).replaceAll("\r\n", "\n"),
);

// Precompile the same strict schema used by the CLI. No eval or runtime compiler in the studio.
import Ajv from "ajv";
import standalone from "ajv/dist/standalone/index.js";
import { build } from "esbuild";
const compiler = new Ajv({
  code: { source: true, esm: true },
  ownProperties: true,
});
compiler.addSchema(
  JSON.parse(fs.readFileSync("tokens/appearance.schema.json")),
  "appearance.schema.json",
);
const manifest = compiler.compile(
  JSON.parse(fs.readFileSync("tokens/preset-manifest.schema.json")),
);
const generated = await build({
  stdin: {
    contents: standalone(compiler, manifest),
    resolveDir: process.cwd(),
  },
  format: "esm",
  platform: "browser",
  bundle: true,
  write: false,
  minify: true,
});
write(
  "src/preset-check.js",
  "// Generated from tokens/preset-manifest.schema.json\n" +
    generated.outputFiles[0].text,
);
