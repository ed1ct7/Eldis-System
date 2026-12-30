import { applyTheme, parseTheme, type Appearance } from "./theme.js";

export type PresetSection = "theme" | "layout" | "profile";
export interface PresetManifest {
  version: 1;
  kind: "wskit.preset";
  id: string;
  name: string;
  author?: string;
  description?: string;
  compatibility: { minWskitVersion: string; apps?: string[] };
  theme: Appearance;
  layout: {
    panel: "top" | "bottom" | "left" | "right" | "hidden";
    launcher: "center" | "top" | "left" | "hidden";
    dock?: "none" | "bottom" | "left" | "right";
    wallpaper?: "aurora" | "dusk" | "linen" | "midnight" | "solid";
    widgets?: Array<"clock" | "media" | "system" | "workspaces" | "weather">;
  };
  profile: {
    name: string;
    behavior: "work" | "game" | "studio" | "quiet" | "custom";
  };
  preview?: { accent?: string };
  safety: {
    arbitraryCode: false;
    networkPolicy: "none";
    preserveLocalConfig: Array<
      "network" | "credentials" | "hotkeys" | "profiles" | "app-data"
    >;
    rollback: "required";
  };
}

export interface PresetState {
  theme: Appearance;
  layout: PresetManifest["layout"];
  profile: PresetManifest["profile"];
}

export interface PresetApplyPlan {
  presetId: string;
  selected: PresetSection[];
  apply: Partial<PresetState>;
  rollback: Partial<PresetState>;
  preserveLocalConfig: PresetManifest["safety"]["preserveLocalConfig"];
  rollbackRequired: true;
  requiresConfirmation: true;
}

import checkManifest from "./preset-check.js";
export const studioVersion = "0.3.0";
export const manifestLimit = 16384;
const sections: PresetSection[] = ["theme", "layout", "profile"];
const protectedKeys: PresetManifest["safety"]["preserveLocalConfig"] = [
  "network",
  "credentials",
  "hotkeys",
  "profiles",
  "app-data",
];

export function validatePreset(value: unknown): string[] {
  if (!checkManifest(value))
    return [
      "Проверьте поля и версию пресета. Допустим только формат wskit.preset v1.",
    ];
  return [];
}
export function parsePreset(input: unknown): PresetManifest {
  const raw = typeof input === "string" ? input : JSON.stringify(input);
  if (!raw || new TextEncoder().encode(raw).length > manifestLimit)
    throw Error("Максимальный размер пресета — 16 КиБ.");
  const value = JSON.parse(raw);
  const errors = validatePreset(value);
  if (errors.length) throw Error(errors[0]);
  return value;
}
export function supportsPreset(
  manifest: PresetManifest,
  version: string,
  app = "wskit",
) {
  if (!/^(0|[1-9][0-9]{0,5})([.](0|[1-9][0-9]{0,5})){2}$/.test(version))
    return false;
  const { minWskitVersion, apps } = manifest.compatibility;
  if (apps && !apps.includes(app)) return false;
  const current = version.split(".").map(Number);
  for (const [i, n] of minWskitVersion.split(".").map(Number).entries()) {
    if (n !== current[i]) return current[i] > n;
  }
  return true;
}
export function createPreset(
  id: string,
  name: string,
  current: PresetState,
): PresetManifest {
  return parsePreset({
    version: 1,
    kind: "wskit.preset",
    id,
    name,
    compatibility: { minWskitVersion: "0.1.0", apps: ["wskit"] },
    theme: parseTheme(current.theme),
    layout: current.layout,
    profile: current.profile,
    safety: {
      arbitraryCode: false,
      networkPolicy: "none",
      preserveLocalConfig: protectedKeys,
      rollback: "required",
    },
  });
}
export function applyPresetPlan(
  input: unknown,
  current: PresetState,
  selected: PresetSection[] = ["theme"],
  version = studioVersion,
): PresetApplyPlan {
  const preset = parsePreset(input);
  if (!supportsPreset(preset, version))
    throw Error("Пресет несовместим с этой версией wskit.");
  if (!selected.length || selected.some((s) => !sections.includes(s)))
    throw Error("Выберите разделы пресета.");
  const unique = [...new Set(selected)];
  const pick = (source: PresetState): Partial<PresetState> =>
    Object.fromEntries(
      unique.map((key) => [key, structuredClone(source[key])]),
    );
  return {
    presetId: preset.id,
    selected: unique,
    apply: pick(preset),
    rollback: pick(current),
    preserveLocalConfig: [...protectedKeys],
    rollbackRequired: true,
    requiresConfirmation: true,
  };
}
export function rollbackPlan(plan: PresetApplyPlan) {
  return structuredClone(plan.rollback);
}
export function applyThemePreset(
  element: HTMLElement,
  input: unknown,
  version = studioVersion,
) {
  const preset = parsePreset(input);
  if (!supportsPreset(preset, version)) throw Error("Несовместимый пресет");
  return applyTheme(element, preset.theme);
}
export interface PresetLibrary {
  version: 1;
  current: PresetState;
  items: PresetManifest[];
  undo?: { previous: PresetState; selected: PresetSection[] };
}
export function openLibrary(text: string): PresetLibrary {
  const data = JSON.parse(text);
  if (
    data?.version !== 1 ||
    !Array.isArray(data.items) ||
    data.items.length > 50
  )
    throw Error("Неверная версия библиотеки.");
  const items: PresetManifest[] = data.items.map((item: unknown) =>
    parsePreset(item),
  );
  if (new Set(items.map((item) => item.id)).size !== items.length)
    throw Error("Повтор ID пресета.");
  const state = (value: PresetState) => {
    const { theme, layout, profile } = createPreset(
      "local",
      "Локальный",
      value,
    );
    return { theme, layout, profile };
  };
  const result: PresetLibrary = {
    version: 1,
    current: state(data.current),
    items,
  };
  if (data.undo) {
    const { selected, previous } = data.undo;
    if (
      !Array.isArray(selected) ||
      !selected.length ||
      selected.some((s) => !sections.includes(s))
    )
      throw Error("Неверная точка отката.");
    result.undo = { selected, previous: state(previous) };
  }
  return result;
}
export function addPreset(lib: PresetLibrary, input: unknown): PresetLibrary {
  const item = parsePreset(input);
  if (lib.items.length >= 50)
    throw Error("В библиотеке уже 50 пресетов. Удалите ненужный и повторите.");
  if (lib.items.some((m) => m.id === item.id))
    throw Error("Этот ID уже есть в библиотеке. Выберите другой файл.");
  return { ...lib, items: [...lib.items, item] };
}
export function previewPreset(
  lib: PresetLibrary,
  id: string,
  selected: PresetSection[],
  version = studioVersion,
) {
  const item = lib.items.find((m) => m.id === id);
  if (!item) throw Error("Пресет не найден");
  const plan = applyPresetPlan(item, lib.current, selected, version);
  return { ...lib.current, ...plan.apply };
}
export function sameSettings(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (
    !a ||
    !b ||
    typeof a !== "object" ||
    typeof b !== "object" ||
    Array.isArray(a) !== Array.isArray(b)
  )
    return false;
  return (
    Object.keys(a).length === Object.keys(b).length &&
    Object.entries(a).every(
      ([k, v]) =>
        Object.hasOwn(b, k) &&
        sameSettings(v, (b as Record<string, unknown>)[k]),
    )
  );
}
export function commitPreset(
  lib: PresetLibrary,
  id: string,
  selected: PresetSection[],
  version = studioVersion,
): PresetLibrary {
  const current = previewPreset(lib, id, selected, version);
  if (sameSettings(current, lib.current)) return lib;
  return {
    ...lib,
    current,
    undo: { previous: structuredClone(lib.current), selected: [...selected] },
  };
}
export function undoPreset(lib: PresetLibrary): PresetLibrary {
  if (!lib.undo) throw Error("Нет сохранённого состояния для отката.");
  const { undo, ...next } = lib;
  const patch = Object.fromEntries(
    undo.selected.map((k) => [k, structuredClone(undo.previous[k])]),
  );
  return { ...next, current: { ...lib.current, ...patch } };
}
