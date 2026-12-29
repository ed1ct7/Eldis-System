import { build } from "esbuild";
import { resolve, dirname, join } from "node:path";
import { createRequire } from "node:module";
import fs from "node:fs";
import { launch } from "./preview.mjs";
import { attributes, defaults, system } from "../dist/index.js";
import assert from "node:assert/strict";
const c = resolve(process.argv[2] || "../Custos"),
  t = resolve(process.argv[3] || "../tunnel-guard");
const read = (f) => fs.readFileSync(f, "utf8");
const lib = resolve("node_modules");
const require = createRequire(join(c, "package.json"));
const tw = require("@tailwindcss/node");
const base = join(c, "client/src/assets/styles");
const compiler = await tw.compile(read(join(base, "tailwind.css")), {
  base,
  onDependency: () => {},
});
const twClasses = [
  "bg-brand",
  "text-brand-foreground",
  "rounded-(--control-radius)",
  "h-(--control-h-default)",
  "inline-flex",
  "items-center",
  "justify-center",
  "gap-(--control-inline-gap)",
  "font-medium",
  "text-[length:var(--font-size-control)]",
  "px-(--control-padding-inline-default)",
];
const compiled = compiler.build(twClasses);
const b = await launch();
try {
  for (const [id, entry, css] of [
    ["linqtab", join(c, "client/src/components/ui/button.tsx"), compiled],
    [
      "tundeck",
      join(t, "src/components/Button.tsx"),
      read(join(t, "src/styles/tokens.css")) +
        read(join(t, "src/styles/components.css")),
    ],
  ]) {
    const js = await build({
      stdin: {
        contents:
          "import {Button} from " +
          JSON.stringify(entry) +
          ';import {createRoot} from "react-dom/client";createRoot(document.querySelector("main")).render(<Button ' +
          (id === "tundeck" ? 'variant="primary"' : "") +
          ">Применить</Button>);",
        resolveDir: process.cwd(),
        loader: "tsx",
      },
      bundle: true,
      format: "iife",
      jsx: "automatic",
      write: false,
      define: { "process.env.NODE_ENV": '"production"' },
      alias: {
        "@": join(c, "client/src"),
        react: join(lib, "react"),
        "react-dom": join(lib, "react-dom"),
      },
    });
    const p = await b.newPage();
    p.on("pageerror", (e) => console.error(e));
    p.setDefaultTimeout(5000);
    await p.setContent(
      '<!doctype html><meta charset="utf-8"><style>*{box-sizing:border-box}' +
        css +
        read("dist/styles.css") +
        read("adapters/" + id + ".css") +
        "</style><main></main>",
    );
    await p.addScriptTag({ content: js.outputFiles[0].text });
    await p.locator("button").waitFor();
    for (const preset of Object.keys(system.presets))
      for (const density of ["compact", "normal"]) {
        const out = await p.evaluate(
          async ({ id, attrs }) => {
            const r = document.documentElement;
            r.dataset.wsApp = id;
            for (const [k, v] of Object.entries(attrs)) r.setAttribute(k, v);
            const btn = document.querySelector("button");
            void btn.offsetWidth;
            await Promise.all(btn.getAnimations().map((anim) => anim.finished));
            const s = getComputedStyle(btn);
            const sample = document.createElement("span");
            sample.style.color = "var(--ws-accent)";
            r.append(sample);
            const accent = getComputedStyle(sample).color;
            sample.remove();
            return [s.borderRadius, s.height, s.backgroundColor, accent];
          },
          { id, attrs: attributes({ ...defaults, density, preset }) },
        );
        assert.deepEqual(
          out,
          ["6px", system.density[density].control + "px", out[3], out[3]],
          id + " " + preset + " " + density + " " + out,
        );
      }
    console.log(id + " Button + existing CSS: 5 presets x 2 densities OK");
    await p.close();
  }
} finally {
  await b.close();
}
