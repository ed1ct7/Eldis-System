import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ShortStatus, system } from "../dist/index.js";

test("ShortStatus announces text, keeping state markers decorative", () => {
  const render = (state, message) =>
    renderToStaticMarkup(createElement(ShortStatus, { state, message }));
  const cases = { info: "", busy: "…", success: "✓", error: "!" };
  assert.deepEqual(system.statusMarkers, cases);
  for (const [state, marker] of Object.entries(cases)) {
    const html = render(state, "Результат");
    assert.match(html, /role="status" aria-atomic="true"/);
    assert.ok(html.endsWith("Результат</div>"));
    if (marker)
      assert.ok(html.includes(`<span aria-hidden="true">${marker} </span>`));
    assert.ok(!render(state, "").includes("<span"));
  }
});
