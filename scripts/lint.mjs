import ts from "typescript";
import fs from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
export function audit(file, source) {
  const errors = [];
  function fail(line, reason) {
    errors.push(file + ":" + line + " " + reason);
  }
  if (/\.s?css$/i.test(file)) {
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
  const handlersByFunction = new Map();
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

      if (
        ["Button", "button"].includes(name) &&
        ts.isJsxElement(node) &&
        attr.onClick
      ) {
        const match = attr.onClick.match(
          /^\{\s*(?:\(\s*\)\s*=>\s*(?:void\s+)?)?([\w$.]+)(?:\(\s*\))?\s*\}$/,
        );
        const label = node.children
          .filter(ts.isJsxText)
          .map((c) => c.text.trim())
          .join("");
        if (match && label) {
          let parent = node.parent;
          while (parent && !ts.isFunctionLike(parent)) parent = parent.parent;
          const key = (parent?.pos ?? 0) + "/" + match[1];
          const prior = handlersByFunction.get(key);
          if (prior && prior.label !== label)
            fail(
              line,
              "Review repeated action with different labels (also line " +
                prior.line +
                ")",
            );
          else handlersByFunction.set(key, { label, line });
        }
      }
      const classes = attr.className || "";
      const at = (key) => {
        const prop = tag.attributes.properties.find(
          (p) => ts.isJsxAttribute(p) && p.name.getText(tree) === key,
        );
        return prop
          ? tree.getLineAndCharacterOfPosition(prop.getStart(tree)).line + 1
          : line;
      };
      if (["Toolbar", "ButtonGroup"].includes(name) && ts.isJsxElement(node)) {
        let primary = 0;
        const handlers = new Set();
        for (const child of node.children) {
          if (!ts.isJsxElement(child) && !ts.isJsxSelfClosingElement(child))
            continue;
          const el = ts.isJsxElement(child) ? child.openingElement : child;
          if (!/^(?:Button|IconButton|button)$/.test(el.tagName.getText(tree)))
            continue;
          const pos =
            tree.getLineAndCharacterOfPosition(el.getStart(tree)).line + 1;
          const attr = Object.fromEntries(
            el.attributes.properties
              .filter(ts.isJsxAttribute)
              .map((a) => [a.name.getText(tree), a.initializer?.getText(tree)]),
          );
          if (/^["']primary["']$/.test(attr.variant) && ++primary > 1)
            fail(pos, "Competing primary actions");
          if (
            /^[{][A-Za-z0-9_$.]+[}]$/.test(attr.onClick) &&
            handlers.has(attr.onClick)
          )
            fail(pos, "Duplicate action handler");
          handlers.add(attr.onClick);
        }
      }
      if (name === "Card" || /(?:^|[\s"'])card(?:[\s"']|$)/.test(classes)) {
        if (depth) fail(line, "Nested card");
        depth++;
      }
      if (
        /\b(?:rounded(?:-[\w[\].]+)?|gap-[\d[]|p[xytrbl]?-[\d[]|space-[xy]-[\d[])|#[a-fA-F0-9]{3,8}\b/.test(
          classes,
        )
      )
        fail(at("className"), "Use system geometry and colors");
      if (
        attr.style &&
        !(
          name === "span" &&
          /^\{\{\s*backgroundColor:\s*[\w.]+\s*,?\s*\}\}$/.test(attr.style)
        ) &&
        /borderRadius|padding|gap:|backgroundColor|#[a-fA-F0-9]{3,8}\b/.test(
          attr.style,
        )
      )
        fail(at("style"), "Inline geometry or color");
      if (
        ["Button", "Toggle", "TextField", "Select", "IconButton"].includes(
          name,
        ) &&
        ("className" in attr || "style" in attr)
      )
        fail(
          at("className" in attr ? "className" : "style"),
          "Do not override shared controls",
        );
      if (
        name === "IconButton" &&
        ![attr.label, attr["aria-label"], attr["aria-labelledby"]].some(
          (v) => v && !/^(?:["\x27]\s*["\x27]|\{(?:undefined|null)\})$/.test(v),
        )
      )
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
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  const targets = process.argv.slice(2);
  if (!targets.length) targets.push("studio/App.tsx");
  const errors = targets.flatMap((f) => audit(f, fs.readFileSync(f, "utf8")));
  if (errors.length) {
    console.error(errors.join("\n"));
    process.exitCode = 1;
  } else console.log("Composition lint OK (" + targets.length + " files)");
}
