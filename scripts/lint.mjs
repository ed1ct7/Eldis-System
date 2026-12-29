import ts from "typescript";
import fs from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
export function audit(file, source) {
  const errors = [];
  function fail(line, reason) {
    errors.push(file + ":" + line + " " + reason);
  }
  if (/\.css$/i.test(file)) {
    source.split(/\r?\n/).forEach((line, i) => {
      if (/#[\da-f]{3,8}\b|\brgba?\(/i.test(line))
        fail(i + 1, "Use a semantic color");
      if (
        /(?:border-radius|(?:row-|column-)?gap|padding(?:-[a-z]+)?|margin(?:-[a-z]+)?)\s*:[^;{}]*?\b\d+(?:px|rem)\b/.test(
          line,
        )
      )
        fail(i + 1, "Use a role or spacing token");
    });
    return errors;
  }
  if (/\.rs$/.test(file)) {
    source.split(/\r?\n/).forEach((line, i) => {
      if (/\bRoundRect\s*\(/.test(line) && !line.includes("gdi_ellipse"))
        fail(i + 1, "Use the reviewed GDI geometry adapter");
    });
    return errors;
  }
  const tree = ts.createSourceFile(
    file,
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  function visit(node, depth = 0) {
    if (ts.isJsxSelfClosingElement(node) || ts.isJsxElement(node)) {
      const tag = ts.isJsxElement(node) ? node.openingElement : node,
        name = tag.tagName.getText(tree);
      const line =
        tree.getLineAndCharacterOfPosition(tag.getStart(tree)).line + 1;
      const attr = Object.fromEntries(
        tag.attributes.properties
          .filter(ts.isJsxAttribute)
          .map((a) => [
            a.name.getText(tree),
            a.initializer?.getText(tree) || "",
          ]),
      );
      const classes = attr.className || "";
      if (name === "Card" || /(?:^|[\s"'])card(?:[\s"']|$)/.test(classes)) {
        if (depth) fail(line, "Nested card");
        depth++;
      }
      if (
        /\b(?:rounded(?:-[\w[\].]+)?|gap-[\d[]|p[xytrbl]?-[\d[]|space-[xy]-[\d[])|#[a-fA-F0-9]{3,8}\b/.test(
          classes,
        )
      )
        fail(line, "Use system geometry and colors");
      if (
        attr.style &&
        /borderRadius|padding|gap:|backgroundColor|#[a-fA-F0-9]{3,8}\b/.test(
          attr.style,
        )
      )
        fail(line, "Inline geometry or color");
      if (
        ["Button", "Toggle", "TextField", "Select", "IconButton"].includes(
          name,
        ) &&
        ("className" in attr || "style" in attr)
      )
        fail(line, "Do not override shared controls");
      if (name === "IconButton" && !attr.label)
        fail(line, "IconButton needs a label");
      if (
        ["button", "select", "textarea", "input"].includes(name) &&
        !['"radio"', '"range"', '"file"'].includes(attr.type)
      )
        fail(line, "Use a shared control");
    }
    ts.forEachChild(node, (child) => visit(child, depth));
  }
  visit(tree);
  return errors;
}
if (import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const targets = process.argv.slice(2);
  if (!targets.length) targets.push("studio/App.tsx");
  const errors = targets.flatMap((f) => audit(f, fs.readFileSync(f, "utf8")));
  if (errors.length) {
    console.error(errors.join("\n"));
    process.exitCode = 1;
  } else console.log("Composition lint OK (" + targets.length + " files)");
}
