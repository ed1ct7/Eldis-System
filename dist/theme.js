import { system } from "./generated.js";
export { system };
const overrideCssVar = {
    canvas: "--ws-canvas",
    paper: "--ws-paper",
    rail: "--ws-rail",
    control: "--ws-control-bg",
    hover: "--ws-hover",
    surfaceActive: "--ws-surface-active",
    text: "--ws-text",
    sub: "--ws-sub",
    textDisabled: "--ws-text-disabled",
    edge: "--ws-edge",
    outline: "--ws-outline",
    ok: "--ws-ok",
    warn: "--ws-warn",
    danger: "--ws-danger",
    accent: "--ws-accent",
    onAccent: "--ws-on-accent",
};
export const defaults = Object.freeze({
    ...system.defaults,
});
const optionalKeys = ["surfaceStyle", "paletteOverrides"];
const hexRe = /^#[0-9a-f]{6}$/i;
const validStyles = new Set(system.surfaceStyles);
const validRadii = new Set(system.radii);
export function parseTheme(value) {
    const t = typeof value === "string" ? JSON.parse(value) : value;
    const requiredKeys = Object.keys(defaults);
    const allowed = new Set([...requiredKeys, ...optionalKeys]);
    if (!t ||
        typeof t !== "object" ||
        Array.isArray(t) ||
        !requiredKeys.every((k) => Object.hasOwn(t, k)) ||
        !Object.keys(t).every((k) => allowed.has(k)))
        throw Error("Неверный набор параметров темы");
    if (t.version !== 1 ||
        typeof t.preset !== "string" ||
        !Object.hasOwn(system.presets, t.preset) ||
        typeof t.density !== "string" ||
        !Object.hasOwn(system.density, t.density) ||
        typeof t.accent !== "string" ||
        (t.accent !== "auto" && !Object.hasOwn(system.accents, t.accent)) ||
        typeof t.radius !== "number" ||
        !validRadii.has(t.radius) ||
        !Number.isInteger(t.blur) ||
        t.blur < 0 ||
        t.blur > 48 ||
        typeof t.transparency !== "boolean" ||
        typeof t.motion !== "boolean")
        throw Error("Неподдерживаемая версия или значение в теме");
    const out = {
        version: 1,
        preset: t.preset,
        density: t.density,
        accent: t.accent,
        radius: t.radius,
        blur: t.blur,
        transparency: t.transparency,
        motion: t.motion,
    };
    if (Object.hasOwn(t, "surfaceStyle")) {
        if (typeof t.surfaceStyle !== "string" || !validStyles.has(t.surfaceStyle))
            throw Error("Неподдерживаемая версия или значение в теме");
        out.surfaceStyle = t.surfaceStyle;
    }
    if (Object.hasOwn(t, "paletteOverrides")) {
        const raw = t.paletteOverrides;
        if (!raw || typeof raw !== "object" || Array.isArray(raw))
            throw Error("Неподдерживаемая версия или значение в теме");
        const overrides = {};
        for (const [k, v] of Object.entries(raw)) {
            if (!Object.hasOwn(overrideCssVar, k) ||
                typeof v !== "string" ||
                !hexRe.test(v))
                throw Error("Неподдерживаемая версия или значение в теме");
            overrides[k] = v;
        }
        out.paletteOverrides = overrides;
    }
    return out;
}
export function resolve(t, env = {}) {
    const x = parseTheme(t), id = env.forcedColors ? "contrast" : x.preset;
    const base = system.presets[id], accentKey = x.accent === "auto" || id === "contrast" ? base.defaultAccent : x.accent;
    const baseAccent = system.accents[accentKey][base.light ? "light" : "dark"];
    const baseOnAccent = base.light ? "#FFFFFF" : "#091320";
    const surfaceStyle = env.forcedColors
        ? base.surfaceStyle
        : (x.surfaceStyle ?? base.surfaceStyle);
    const overrides = env.forcedColors ? undefined : x.paletteOverrides;
    const palette = overrides
        ? {
            ...base,
            ...(overrides.canvas ? { canvas: overrides.canvas } : {}),
            ...(overrides.paper ? { paper: overrides.paper } : {}),
            ...(overrides.rail ? { rail: overrides.rail } : {}),
            ...(overrides.control ? { control: overrides.control } : {}),
            ...(overrides.hover ? { hover: overrides.hover } : {}),
            ...(overrides.surfaceActive
                ? { surfaceActive: overrides.surfaceActive }
                : {}),
            ...(overrides.text ? { text: overrides.text } : {}),
            ...(overrides.sub ? { sub: overrides.sub } : {}),
            ...(overrides.textDisabled
                ? { textDisabled: overrides.textDisabled }
                : {}),
            ...(overrides.edge ? { edge: overrides.edge } : {}),
            ...(overrides.outline ? { outline: overrides.outline } : {}),
            ...(overrides.ok ? { ok: overrides.ok } : {}),
            ...(overrides.warn ? { warn: overrides.warn } : {}),
            ...(overrides.danger ? { danger: overrides.danger } : {}),
        }
        : base;
    const glass = !env.forcedColors &&
        surfaceStyle === "glass" &&
        x.transparency &&
        x.blur > 0 &&
        !env.reduceTransparency;
    const colors = { ...palette, accent: overrides?.accent ?? baseAccent };
    const layers = {};
    for (const role of Object.keys(system.materials)) {
        const token = system.materials[role];
        const opaque = colors[surfaceStyle === "outline" && "outline" in token
            ? token.outline
            : token.opaque];
        const { color, opacity } = palette.light && "light" in token ? token.light : token;
        layers[role] = glass
            ? {
                color: color.startsWith("#")
                    ? color
                    : colors[color],
                opacity,
                opaque,
            }
            : { color: opaque, opacity: 100, opaque };
    }
    return {
        layers,
        preset: id,
        palette,
        accent: overrides?.accent ?? baseAccent,
        onAccent: overrides?.onAccent ?? baseOnAccent,
        metrics: system.density[x.density],
        surfaceStyle,
        material: env.forcedColors
            ? "system-contrast"
            : glass
                ? "glass"
                : "solid",
        glass,
        motion: x.motion && !env.reduceMotion && id !== "contrast",
    };
}
export function overrideVars(input) {
    const t = parseTheme(input);
    if (!t.paletteOverrides)
        return undefined;
    const entries = Object.entries(t.paletteOverrides).map(([k, v]) => [
        overrideCssVar[k],
        v,
    ]);
    return entries.length ? Object.fromEntries(entries) : undefined;
}
export function attributes(input) {
    const t = parseTheme(input), effective = resolve(t);
    return {
        "data-ws-preset": t.preset,
        "data-ws-density": t.density,
        "data-ws-radius": t.radius,
        "data-ws-accent": t.accent,
        "data-ws-blur": t.blur,
        "data-ws-material": effective.glass ? "glass" : "solid",
        "data-ws-surface": effective.surfaceStyle,
        "data-ws-motion": effective.motion ? "on" : "off",
    };
}
export function applyTheme(element, t) {
    const parsed = parseTheme(t);
    const previous = new Map();
    for (const [k, v] of Object.entries(attributes(parsed))) {
        previous.set(k, element.getAttribute(k));
        element.setAttribute(k, String(v));
    }
    const previousVars = new Map();
    const forced = typeof window !== "undefined" &&
        typeof window.matchMedia === "function" &&
        window.matchMedia("(forced-colors: active)").matches;
    const vars = forced ? undefined : overrideVars(parsed);
    for (const cssVar of Object.values(overrideCssVar)) {
        const prev = element.style.getPropertyValue(cssVar);
        const next = vars?.[cssVar];
        if (prev || next) {
            previousVars.set(cssVar, prev);
            if (next)
                element.style.setProperty(cssVar, next);
            else
                element.style.removeProperty(cssVar);
        }
    }
    return () => {
        previous.forEach((v, k) => v === null ? element.removeAttribute(k) : element.setAttribute(k, v));
        previousVars.forEach((v, k) => v ? element.style.setProperty(k, v) : element.style.removeProperty(k));
    };
}
export function contrast(a, b) {
    const l = (s) => {
        if (!/^#[a-f0-9]{6}$/i.test(s))
            throw Error("Expected #RRGGBB");
        const [r, g, b] = [1, 3, 5]
            .map((i) => parseInt(s.slice(i, i + 2), 16) / 255)
            .map((v) => v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
        return r * 0.2126 + g * 0.7152 + b * 0.0722;
    };
    const x = l(a), y = l(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
