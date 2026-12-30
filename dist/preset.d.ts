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
        wallpaper?: "aurora" | "dusk" | "linen" | "midnight" | "solid";
        widgets?: Array<"clock" | "media" | "system" | "workspaces" | "weather">;
    };
    profile: {
        name: string;
        behavior: "work" | "game" | "studio" | "quiet" | "custom";
    };
    preview?: {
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
export declare const studioVersion = "0.2.0";
export declare const manifestLimit = 16384;
export declare function validatePreset(value: unknown): string[];
export declare function parsePreset(input: unknown): PresetManifest;
export declare function supportsPreset(manifest: PresetManifest, version: string, app?: string): boolean;
export declare function createPreset(id: string, name: string, current: PresetState): PresetManifest;
export declare function applyPresetPlan(input: unknown, current: PresetState, selected?: PresetSection[], version?: string): PresetApplyPlan;
export declare function rollbackPlan(plan: PresetApplyPlan): Partial<PresetState>;
export declare function applyThemePreset(element: HTMLElement, input: unknown, version?: string): () => void;
export interface PresetLibrary {
    version: 1;
    current: PresetState;
    items: PresetManifest[];
    undo?: {
        previous: PresetState;
        selected: PresetSection[];
    };
}
export declare function openLibrary(text: string): PresetLibrary;
export declare function addPreset(lib: PresetLibrary, input: unknown): PresetLibrary;
export declare function previewPreset(lib: PresetLibrary, id: string, selected: PresetSection[], version?: string): {
    theme: Appearance;
    layout: PresetManifest["layout"];
    profile: PresetManifest["profile"];
};
export declare function sameSettings(a: unknown, b: unknown): boolean;
export declare function commitPreset(lib: PresetLibrary, id: string, selected: PresetSection[], version?: string): PresetLibrary;
export declare function undoPreset(lib: PresetLibrary): PresetLibrary;
