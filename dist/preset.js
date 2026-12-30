import { applyTheme, parseTheme } from "./theme.js";
const topKeys = new Set([
    "version", "kind", "id", "name", "author", "description", "compatibility",
    "theme", "layout", "profile", "preview", "safety",
]);
const isRecord = (value) => !!value && typeof value === "object" && !Array.isArray(value);
function rejectUnknownKeys(value, allowed, label, errors) {
    if (!isRecord(value))
        return;
    const allowedSet = new Set(allowed);
    for (const key of Object.keys(value))
        if (!allowedSet.has(key))
            errors.push(`unknown property '${label}.${key}'`);
}
export function validatePreset(value) {
    const errors = [];
    if (!isRecord(value))
        return ["preset must be an object"];
    for (const key of Object.keys(value))
        if (!topKeys.has(key))
            errors.push(`unknown property '${key}'`);
    if (value.version !== 1)
        errors.push("version must be 1");
    if (value.kind !== "wskit.preset")
        errors.push("kind must be wskit.preset");
    if (typeof value.id !== "string" || !/^[a-z][a-z0-9-]{2,64}$/.test(value.id))
        errors.push("id is invalid");
    if (typeof value.name !== "string" || value.name.length < 2)
        errors.push("name is invalid");
    rejectUnknownKeys(value.compatibility, ["minWskitVersion", "apps"], "compatibility", errors);
    if (!isRecord(value.compatibility) || typeof value.compatibility.minWskitVersion !== "string")
        errors.push("compatibility.minWskitVersion is required");
    try {
        parseTheme(value.theme);
    }
    catch {
        errors.push("theme does not match the appearance contract");
    }
    rejectUnknownKeys(value.layout, ["panel", "launcher", "dock", "wallpaper", "widgets"], "layout", errors);
    if (!isRecord(value.layout) || !["top", "bottom", "left", "right", "hidden"].includes(String(value.layout.panel)) || !["center", "top", "left", "hidden"].includes(String(value.layout.launcher)))
        errors.push("layout is invalid");
    rejectUnknownKeys(value.profile, ["name", "behavior", "hotkeys"], "profile", errors);
    if (!isRecord(value.profile) || typeof value.profile.name !== "string" || !["work", "game", "studio", "quiet", "custom"].includes(String(value.profile.behavior)))
        errors.push("profile is invalid");
    rejectUnknownKeys(value.preview, ["images", "accent"], "preview", errors);
    rejectUnknownKeys(value.safety, ["arbitraryCode", "networkPolicy", "preserveLocalConfig", "rollback"], "safety", errors);
    if (!isRecord(value.safety))
        errors.push("safety is required");
    else {
        if (value.safety.arbitraryCode !== false)
            errors.push("arbitraryCode must be false");
        if (value.safety.networkPolicy !== "none")
            errors.push("networkPolicy must be none");
        if (value.safety.rollback !== "required")
            errors.push("rollback must be required");
        if (!Array.isArray(value.safety.preserveLocalConfig))
            errors.push("preserveLocalConfig must be an array");
    }
    return errors;
}
export function parsePreset(value) {
    const parsed = typeof value === "string" ? JSON.parse(value) : value;
    const errors = validatePreset(parsed);
    if (errors.length)
        throw new Error(`Invalid wskit preset: ${errors.join("; ")}`);
    const result = parsed;
    return {
        ...result,
        theme: parseTheme(result.theme),
        compatibility: { ...result.compatibility },
        layout: { ...result.layout },
        profile: { ...result.profile, hotkeys: result.profile.hotkeys ? [...result.profile.hotkeys] : undefined },
        safety: { ...result.safety, preserveLocalConfig: [...result.safety.preserveLocalConfig] },
    };
}
export function applyPresetPlan(presetInput, current, selected = ["theme", "layout", "profile"]) {
    const preset = parsePreset(presetInput);
    const unique = [...new Set(selected)].filter((section) => ["theme", "layout", "profile"].includes(section));
    const apply = {};
    const rollback = {};
    for (const section of unique) {
        apply[section] = structuredClone(preset[section]);
        rollback[section] = structuredClone(current[section]);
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
export function rollbackPlan(plan) {
    return structuredClone(plan.rollback);
}
export function applyThemePreset(element, preset) {
    const parsed = parsePreset(preset);
    return applyTheme(element, parsed.theme);
}
