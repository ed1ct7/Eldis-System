import { system } from "./generated.js";
export { system };
export type Preset = keyof typeof system.presets;
export type Accent = keyof typeof system.accents | "auto";
export type Density = keyof typeof system.density;
export interface Appearance {
  version: 1;
  preset: Preset;
  density: Density;
  accent: Accent;
  radius: 4 | 6 | 8;
  blur: number;
  transparency: boolean;
  motion: boolean;
}
export const defaults: Readonly<Appearance> = Object.freeze({
  ...system.defaults,
});
export function parseTheme(value: unknown): Appearance {
  const t = typeof value === "string" ? JSON.parse(value) : value;
  if (
    !t ||
    typeof t !== "object" ||
    Array.isArray(t) ||
    Object.keys(t).length !== Object.keys(defaults).length ||
    !Object.keys(defaults).every((k) => Object.hasOwn(t, k))
  )
    throw Error("Неверный набор параметров темы");
  if (
    t.version !== 1 ||
    typeof t.preset !== "string" ||
    !Object.hasOwn(system.presets, t.preset) ||
    typeof t.density !== "string" ||
    !Object.hasOwn(system.density, t.density) ||
    typeof t.accent !== "string" ||
    (t.accent !== "auto" && !Object.hasOwn(system.accents, t.accent)) ||
    ![4, 6, 8].includes(t.radius) ||
    !Number.isInteger(t.blur) ||
    t.blur < 0 ||
    t.blur > 48 ||
    typeof t.transparency !== "boolean" ||
    typeof t.motion !== "boolean"
  )
    throw Error("Неподдерживаемая версия или значение в теме");
  return { ...t };
}
export function resolve(
  t: Appearance,
  env: {
    forcedColors?: boolean;
    reduceTransparency?: boolean;
    reduceMotion?: boolean;
  } = {},
) {
  const x = parseTheme(t),
    id = env.forcedColors ? "contrast" : x.preset;
  const p = system.presets[id],
    accent =
      x.accent === "auto" || id === "contrast" ? p.defaultAccent : x.accent;
  const color = system.accents[accent][p.light ? "light" : "dark"];
  return {
    preset: id,
    palette: p,
    accent: color,
    onAccent: p.light ? "#FFFFFF" : "#091320",
    metrics: system.density[x.density],
    glass: p.glass && x.transparency && x.blur > 0 && !env.reduceTransparency,
    motion: x.motion && !env.reduceMotion && id !== "contrast",
  };
}
export function attributes(input: Appearance) {
  const t = parseTheme(input),
    effective = resolve(t);
  return {
    "data-ws-preset": t.preset,
    "data-ws-density": t.density,
    "data-ws-radius": t.radius,
    "data-ws-accent": t.accent,
    "data-ws-blur": t.blur,
    "data-ws-material": effective.glass ? "glass" : "solid",
    "data-ws-motion": effective.motion ? "on" : "off",
  } as const;
}
export function applyTheme(element: HTMLElement, t: Appearance) {
  const previous = new Map<string, string | null>();
  for (const [k, v] of Object.entries(attributes(t))) {
    previous.set(k, element.getAttribute(k));
    element.setAttribute(k, String(v));
  }
  return () =>
    previous.forEach((v, k) =>
      v === null ? element.removeAttribute(k) : element.setAttribute(k, v),
    );
}
export function contrast(a: string, b: string) {
  const l = (s: string) => {
    if (!/^#[a-f0-9]{6}$/i.test(s)) throw Error("Expected #RRGGBB");
    const [r, g, b] = [1, 3, 5]
      .map((i) => parseInt(s.slice(i, i + 2), 16) / 255)
      .map((v) =>
        v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4),
      );
    return r * 0.2126 + g * 0.7152 + b * 0.0722;
  };
  const x = l(a),
    y = l(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
