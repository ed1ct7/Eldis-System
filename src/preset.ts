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
    wallpaper?: string;
    widgets?: Array<"clock" | "media" | "system" | "workspaces" | "weather">;
  };
  profile: {
    name: string;
    behavior: "work" | "game" | "studio" | "quiet" | "custom";
    hotkeys?: string[];
  };
  preview?: { images?: string[]; accent?: string };
  safety: {
    arbitraryCode: false;
    networkPolicy: "none";
    preserveLocalConfig: Array<"network" | "credentials" | "hotkeys" | "profiles" | "app-data">;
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

const topKeys = new Set([
  "version", "kind", "id", "name", "author", "description", "compatibility",
  "theme", "layout", "profile", "preview", "safety",
]);

const isRecord = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === "object" && !Array.isArray(value);

function rejectUnknownKeys(value: unknown, allowed: readonly string[], label: string, errors: string[]) {
  if (!isRecord(value)) return;
  const allowedSet = new Set(allowed);
  for (const key of Object.keys(value)) if (!allowedSet.has(key)) errors.push(`unknown property '${label}.${key}'`);
}

export function validatePreset(value: unknown): string[] {
  const errors: string[] = [];
  if (!isRecord(value)) return ["preset must be an object"];
  for (const key of Object.keys(value)) if (!topKeys.has(key)) errors.push(`unknown property '${key}'`);
  if (value.version !== 1) errors.push("version must be 1");
  if (value.kind !== "wskit.preset") errors.push("kind must be wskit.preset");
  if (typeof value.id !== "string" || !/^[a-z][a-z0-9-]{2,64}$/.test(value.id)) errors.push("id is invalid");
  if (typeof value.name !== "string" || value.name.length < 2) errors.push("name is invalid");
  rejectUnknownKeys(value.compatibility, ["minWskitVersion", "apps"], "compatibility", errors);
  if (!isRecord(value.compatibility) || typeof value.compatibility.minWskitVersion !== "string") errors.push("compatibility.minWskitVersion is required");
  try { parseTheme(value.theme); } catch { errors.push("theme does not match the appearance contract"); }
  rejectUnknownKeys(value.layout, ["panel", "launcher", "dock", "wallpaper", "widgets"], "layout", errors);
  if (!isRecord(value.layout) || !["top", "bottom", "left", "right", "hidden"].includes(String(value.layout.panel)) || !["center", "top", "left", "hidden"].includes(String(value.layout.launcher))) errors.push("layout is invalid");
  rejectUnknownKeys(value.profile, ["name", "behavior", "hotkeys"], "profile", errors);
  if (!isRecord(value.profile) || typeof value.profile.name !== "string" || !["work", "game", "studio", "quiet", "custom"].includes(String(value.profile.behavior))) errors.push("profile is invalid");
  rejectUnknownKeys(value.preview, ["images", "accent"], "preview", errors);
  rejectUnknownKeys(value.safety, ["arbitraryCode", "networkPolicy", "preserveLocalConfig", "rollback"], "safety", errors);
  if (!isRecord(value.safety)) errors.push("safety is required");
  else {
    if (value.safety.arbitraryCode !== false) errors.push("arbitraryCode must be false");
    if (value.safety.networkPolicy !== "none") errors.push("networkPolicy must be none");
    if (value.safety.rollback !== "required") errors.push("rollback must be required");
    if (!Array.isArray(value.safety.preserveLocalConfig)) errors.push("preserveLocalConfig must be an array");
  }
  return errors;
}

export function parsePreset(value: unknown): PresetManifest {
  const parsed = typeof value === "string" ? JSON.parse(value) : value;
  const errors = validatePreset(parsed);
  if (errors.length) throw new Error(`Invalid wskit preset: ${errors.join("; ")}`);
  const result = parsed as PresetManifest;
  return {
    ...result,
    theme: parseTheme(result.theme),
    compatibility: { ...result.compatibility },
    layout: { ...result.layout },
    profile: { ...result.profile, hotkeys: result.profile.hotkeys ? [...result.profile.hotkeys] : undefined },
    safety: { ...result.safety, preserveLocalConfig: [...result.safety.preserveLocalConfig] },
  };
}

export function applyPresetPlan(
  presetInput: PresetManifest | unknown,
  current: PresetState,
  selected: PresetSection[] = ["theme", "layout", "profile"],
): PresetApplyPlan {
  const preset = parsePreset(presetInput);
  const unique = [...new Set(selected)].filter((section): section is PresetSection => ["theme", "layout", "profile"].includes(section));
  const apply: Partial<PresetState> = {};
  const rollback: Partial<PresetState> = {};
  for (const section of unique) {
    (apply as Record<PresetSection, unknown>)[section] = structuredClone(preset[section]);
    (rollback as Record<PresetSection, unknown>)[section] = structuredClone(current[section]);
  }
  return {
    presetId: preset.id,
    selected: unique,
    apply,
    rollback,
    preserveLocalConfig: [...preset.safety.preserveLocalConfig],
    rollbackRequired: true,
    requiresConfirmation: true,
  };
}

export function rollbackPlan(plan: PresetApplyPlan): Partial<PresetState> {
  return structuredClone(plan.rollback);
}

export function applyThemePreset(element: HTMLElement, preset: PresetManifest | unknown) {
  const parsed = parsePreset(preset);
  return applyTheme(element, parsed.theme);
}
