// Pass directly to Playwright page.evaluate(). No page text or screenshots leave the tab.
export function auditRendered({
  scope = "body",
  state,
  actions = [],
  max = 20,
} = {}) {
  const root = document.querySelector(scope);
  if (!root) return [{ rule: "scope-missing" }];
  const issues = [],
    visible = (e) =>
      e.getClientRects().length &&
      getComputedStyle(e).visibility !== "hidden" &&
      !e.closest("[hidden],[inert]"),
    nodes = (sel, r = root) => [...r.querySelectorAll(sel)].filter(visible);
  function report(rule, e) {
    if (issues.length < max)
      issues.push({
        rule,
        tag: e.tagName.toLowerCase(),
        index: [...root.querySelectorAll(e.tagName)].indexOf(e),
      });
  }
  if (document.documentElement.scrollWidth > innerWidth + 2)
    report("page-overflow", root);
  const buttons = "button,[role=button]";
  for (const el of nodes(buttons + ",label,h1,h2,h3,[data-ux-label]")) {
    if (
      (el.scrollWidth > el.clientWidth + 2 ||
        el.scrollHeight > el.clientHeight + 2) &&
      el.clientWidth &&
      getComputedStyle(el).textOverflow !== "ellipsis"
    )
      report("clipped-label", el);
    if (
      el.matches(buttons) &&
      !el.textContent.trim() &&
      !el.getAttribute("aria-label")?.trim() &&
      !el.getAttribute("aria-labelledby") &&
      !el.querySelector("img[alt],svg title")
    )
      report("missing-name", el);
  }
  for (const g of nodes(
    '[role="toolbar"],[role="group"],[data-ux-group],.ws-toolbar',
  )) {
    const items = nodes(buttons, g).filter(
      (b) =>
        b.closest(
          '[role="toolbar"],[role="group"],[data-ux-group],.ws-toolbar',
        ) === g,
    );
    if (
      items.filter(
        (e) =>
          e.matches(
            "[data-variant=primary],[data-ux-primary=true],.btn-primary",
          ) && !e.disabled,
      ).length > 1
    )
      report("competing-primary", g);
    for (const [i, a] of items.entries())
      for (const b of items.slice(i + 1)) {
        const x = a.getBoundingClientRect(),
          y = b.getBoundingClientRect();
        const overlap = Math.min(x.right, y.right) - Math.max(x.left, y.left),
          vertical = Math.min(x.bottom, y.bottom) - Math.max(x.top, y.top);
        if (vertical > 1 && overlap > 1) report("overlapping-controls", b);
        else if (
          vertical > 1 &&
          overlap > -4 &&
          !g.hasAttribute("data-ux-joined")
        )
          report("tight-gap", b);
        if (
          vertical >= Math.min(x.height, y.height) * 0.4 &&
          (Math.abs(x.top + x.height / 2 - y.top - y.height / 2) > 2 ||
            Math.abs(x.height - y.height) > 1 ||
            getComputedStyle(a).borderRadius !==
              getComputedStyle(b).borderRadius)
        )
          report("mixed-geometry", b);
      }
  }
  for (const el of nodes(
    ".card .card,[data-ux-card] [data-ux-card],.ws-section .ws-section",
  ))
    report("nested-surface", el);
  if (state) {
    const known = new Map(actions.map((a) => [a.id, a])),
      live = nodes("[data-ux-action]"),
      groups = new Set();
    for (const el of live) {
      const id = el.getAttribute("data-ux-action"),
        action = known.get(id);
      if (!action || !state.visibleActions.includes(id))
        report("unexpected-action", el);
      if (action?.primary && groups.has(action.group))
        report("competing-primary", el);
      if (action?.primary) groups.add(action.group);
    }
    for (const id of state.visibleActions)
      if (!live.some((el) => el.getAttribute("data-ux-action") === id))
        report("missing-action", root);
    if (
      ["empty", "error"].includes(state.kind) &&
      !nodes("[data-ux-next]").some((el) => el.textContent.trim())
    )
      report("missing-next-step", root);
  }
  return issues;
}
