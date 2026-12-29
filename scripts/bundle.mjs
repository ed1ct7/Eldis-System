import { build } from "esbuild";
import fs from "node:fs";
const read = (p) => fs.readFileSync(p, "utf8");
const css = read("src/generated.css") + "\n" + read("src/components.css");
fs.mkdirSync("dist", { recursive: true });
fs.writeFileSync("dist/styles.css", css);
const bundle = await build({
  entryPoints: ["studio/App.tsx"],
  write: false,
  bundle: true,
  format: "iife",
  jsx: "automatic",
  minify: true,
  target: "es2022",
  legalComments: "inline",
  define: { "process.env.NODE_ENV": '"production"' },
});
const js = bundle.outputFiles[0].text.replaceAll("</script", "<\\/script");
const start =
  '<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="dark light"><title>wskit Design · Оформление</title><style>';
fs.writeFileSync(
  "studio.html",
  start +
    css +
    "\n" +
    read("studio/preview.css") +
    '</style></head><body><div id="root"></div><script>' +
    js +
    "</script></body></html>",
);
