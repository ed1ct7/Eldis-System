import { type Appearance } from "./theme.js";
export type PresetSection = "theme" | "layout" | "profile";
export interface PresetManifest {
    version: 1;
    kind: "wskit.preset";
    id: string;
    name: string;
    author?: string;
    description?: string;
    compatibility: {
        minWskitVersion: string;
        apps?: string[];
    };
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
    preview?: {
        images?: string[];
        accent?: string;
    };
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
export declare function validatePreset(value: unknown): string[];
export declare function parsePreset(value: unknown): PresetManifest;
export declare function applyPresetPlan(presetInput: PresetManifest | unknown, current: PresetState, selected?: PresetSection[]): PresetApplyPlan;
export declare function rollbackPlan(plan: PresetApplyPlan): Partial<PresetState>;
export declare function applyThemePreset(element: HTMLElement, preset: PresetManifest | unknown): () => void;
