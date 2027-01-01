export declare const system: {
    readonly version: 1;
    readonly radii: readonly [0, 4, 6, 8];
    readonly surfaceStyles: readonly ["solid", "glass", "flat", "outline"];
    readonly materials: {
        readonly panel: {
            readonly color: "paper";
            readonly opacity: 80;
            readonly opaque: "paper";
        };
        readonly panelVeilTop: {
            readonly color: "#FFFFFF";
            readonly opacity: 14;
            readonly opaque: "paper";
            readonly light: {
                readonly color: "#FFFFFF";
                readonly opacity: 44;
            };
        };
        readonly panelVeilBottom: {
            readonly color: "#101622";
            readonly opacity: 28;
            readonly opaque: "paper";
            readonly light: {
                readonly color: "#EBF2FC";
                readonly opacity: 26;
            };
        };
        readonly panelPillHover: {
            readonly color: "#FFFFFF";
            readonly opacity: 13;
            readonly opaque: "hover";
            readonly light: {
                readonly color: "#FFFFFF";
                readonly opacity: 48;
            };
        };
        readonly panelPillActive: {
            readonly color: "#FFFFFF";
            readonly opacity: 19;
            readonly opaque: "surfaceActive";
            readonly light: {
                readonly color: "#FFFFFF";
                readonly opacity: 68;
            };
        };
        readonly glassRim: {
            readonly color: "#EBF4FF";
            readonly opacity: 35;
            readonly opaque: "outline";
            readonly light: {
                readonly color: "#FFFFFF";
                readonly opacity: 80;
            };
        };
        readonly panelBackdropTop: {
            readonly color: "canvas";
            readonly opacity: 30;
            readonly opaque: "canvas";
            readonly light: {
                readonly color: "canvas";
                readonly opacity: 44;
            };
        };
        readonly panelBackdropBottom: {
            readonly color: "canvas";
            readonly opacity: 38;
            readonly opaque: "canvas";
            readonly light: {
                readonly color: "canvas";
                readonly opacity: 52;
            };
        };
        readonly launcherTop: {
            readonly color: "canvas";
            readonly opacity: 85;
            readonly opaque: "canvas";
            readonly light: {
                readonly color: "canvas";
                readonly opacity: 86;
            };
        };
        readonly launcherBottom: {
            readonly color: "canvas";
            readonly opacity: 89;
            readonly opaque: "canvas";
            readonly light: {
                readonly color: "canvas";
                readonly opacity: 90;
            };
        };
        readonly launcherLight: {
            readonly color: "#FFFFFF";
            readonly opacity: 3;
            readonly opaque: "canvas";
        };
        readonly launcherShade: {
            readonly color: "#000000";
            readonly opacity: 12;
            readonly opaque: "canvas";
        };
        readonly popupTop: {
            readonly color: "paper";
            readonly opacity: 88;
            readonly opaque: "paper";
        };
        readonly popupBottom: {
            readonly color: "paper";
            readonly opacity: 92;
            readonly opaque: "paper";
        };
        readonly chip: {
            readonly color: "paper";
            readonly opacity: 78;
            readonly opaque: "paper";
            readonly light: {
                readonly color: "paper";
                readonly opacity: 80;
            };
        };
        readonly chipHover: {
            readonly color: "hover";
            readonly opacity: 86;
            readonly opaque: "hover";
            readonly light: {
                readonly color: "hover";
                readonly opacity: 88;
            };
        };
        readonly chipActive: {
            readonly color: "surfaceActive";
            readonly opacity: 92;
            readonly opaque: "surfaceActive";
            readonly light: {
                readonly color: "surfaceActive";
                readonly opacity: 94;
            };
        };
        readonly glassEdge: {
            readonly color: "edge";
            readonly opacity: 38;
            readonly opaque: "edge";
            readonly light: {
                readonly color: "edge";
                readonly opacity: 48;
            };
        };
        readonly accentEdge: {
            readonly color: "accent";
            readonly opacity: 86;
            readonly opaque: "accent";
            readonly light: {
                readonly color: "accent";
                readonly opacity: 90;
            };
        };
        readonly navigation: {
            readonly color: "rail";
            readonly opacity: 75;
            readonly opaque: "rail";
            readonly outline: "canvas";
        };
        readonly header: {
            readonly color: "rail";
            readonly opacity: 75;
            readonly opaque: "rail";
            readonly outline: "canvas";
        };
        readonly content: {
            readonly color: "canvas";
            readonly opacity: 100;
            readonly opaque: "canvas";
        };
        readonly search: {
            readonly color: "control";
            readonly opacity: 100;
            readonly opaque: "control";
            readonly outline: "canvas";
        };
        readonly hover: {
            readonly color: "hover";
            readonly opacity: 100;
            readonly opaque: "hover";
        };
        readonly active: {
            readonly color: "surfaceActive";
            readonly opacity: 100;
            readonly opaque: "surfaceActive";
        };
        readonly pressed: {
            readonly color: "surfaceActive";
            readonly opacity: 100;
            readonly opaque: "surfaceActive";
        };
        readonly focus: {
            readonly color: "accent";
            readonly opacity: 100;
            readonly opaque: "accent";
        };
        readonly highlight: {
            readonly color: "text";
            readonly opacity: 5;
            readonly opaque: "edge";
        };
        readonly stroke: {
            readonly color: "outline";
            readonly opacity: 100;
            readonly opaque: "outline";
        };
    };
    readonly space: readonly [0, 4, 8, 12, 16, 24, 32, 48];
    readonly type: {
        readonly caption: 12;
        readonly body: 14;
        readonly section: 16;
        readonly title: 26;
    };
    readonly statusMarkers: {
        readonly info: "";
        readonly busy: "…";
        readonly success: "✓";
        readonly error: "!";
    };
    readonly metrics: {
        readonly statusHeight: 22;
        readonly small: 28;
        readonly large: 44;
        readonly icon: 16;
        readonly panelRadius: 12;
        readonly stroke: 1;
        readonly focus: 2;
        readonly fast: 120;
        readonly normal: 180;
        readonly slow: 250;
    };
    readonly density: {
        readonly normal: {
            readonly control: 34;
            readonly row: 56;
            readonly gutter: 24;
            readonly gap: 8;
            readonly inline: 12;
        };
        readonly compact: {
            readonly control: 28;
            readonly row: 44;
            readonly gutter: 16;
            readonly gap: 8;
            readonly inline: 8;
        };
    };
    readonly accents: {
        readonly aqua: {
            readonly dark: "#67E5D2";
            readonly light: "#006B62";
        };
        readonly blue: {
            readonly dark: "#8BB9FF";
            readonly light: "#1559B3";
        };
        readonly violet: {
            readonly dark: "#BBA2FF";
            readonly light: "#6743B3";
        };
        readonly amber: {
            readonly dark: "#FFC876";
            readonly light: "#854A04";
        };
        readonly rose: {
            readonly dark: "#FF9DB8";
            readonly light: "#A42C5D";
        };
    };
    readonly presets: {
        readonly glass: {
            readonly name: "Стекло";
            readonly light: false;
            readonly glass: true;
            readonly surfaceStyle: "glass";
            readonly canvas: "#131C28";
            readonly paper: "#1D2938";
            readonly rail: "#111D30";
            readonly control: "#253345";
            readonly hover: "#314359";
            readonly surfaceActive: "#21374A";
            readonly text: "#F3F8FF";
            readonly sub: "#BAC9DE";
            readonly textDisabled: "#7E91AA";
            readonly edge: "#344256";
            readonly outline: "#778BA5";
            readonly ok: "#73E2AD";
            readonly warn: "#FFD085";
            readonly danger: "#FF9B9F";
            readonly defaultAccent: "aqua";
        };
        readonly graphite: {
            readonly name: "Графит";
            readonly light: false;
            readonly glass: false;
            readonly surfaceStyle: "solid";
            readonly canvas: "#1C1F25";
            readonly paper: "#24282E";
            readonly rail: "#16181D";
            readonly control: "#2A3039";
            readonly hover: "#343C48";
            readonly surfaceActive: "#243242";
            readonly text: "#F6F7F9";
            readonly sub: "#C0C7D2";
            readonly textDisabled: "#6A7588";
            readonly edge: "#3B404A";
            readonly outline: "#858D9C";
            readonly ok: "#75DEAA";
            readonly warn: "#FFCA7A";
            readonly danger: "#FF9DA5";
            readonly defaultAccent: "blue";
        };
        readonly porcelain: {
            readonly name: "Фарфор";
            readonly light: true;
            readonly glass: false;
            readonly surfaceStyle: "solid";
            readonly canvas: "#FCFCFD";
            readonly paper: "#F5F6F9";
            readonly rail: "#EEF1F5";
            readonly control: "#FFFFFF";
            readonly hover: "#E4EAF2";
            readonly surfaceActive: "#D4E9E7";
            readonly text: "#192338";
            readonly sub: "#495970";
            readonly textDisabled: "#6B7688";
            readonly edge: "#D7DFE7";
            readonly outline: "#728199";
            readonly ok: "#086744";
            readonly warn: "#834800";
            readonly danger: "#B0203D";
            readonly defaultAccent: "blue";
        };
        readonly oled: {
            readonly name: "OLED";
            readonly light: false;
            readonly glass: false;
            readonly surfaceStyle: "flat";
            readonly canvas: "#000000";
            readonly paper: "#101013";
            readonly rail: "#08080B";
            readonly control: "#15151A";
            readonly hover: "#24242E";
            readonly surfaceActive: "#1B1F2E";
            readonly text: "#F8F9FF";
            readonly sub: "#BFC1D2";
            readonly textDisabled: "#6F738A";
            readonly edge: "#303039";
            readonly outline: "#828698";
            readonly ok: "#70E8A6";
            readonly warn: "#FFCF82";
            readonly danger: "#FF9FAC";
            readonly defaultAccent: "violet";
        };
        readonly contrast: {
            readonly name: "Контраст";
            readonly light: false;
            readonly glass: false;
            readonly surfaceStyle: "outline";
            readonly canvas: "#000000";
            readonly paper: "#000000";
            readonly rail: "#000000";
            readonly control: "#000000";
            readonly hover: "#181818";
            readonly surfaceActive: "#262626";
            readonly text: "#FFFFFF";
            readonly sub: "#FFFFFF";
            readonly textDisabled: "#B8B8B8";
            readonly edge: "#FFFFFF";
            readonly outline: "#FFFFFF";
            readonly ok: "#A2FFB8";
            readonly warn: "#FFFF88";
            readonly danger: "#FFABAB";
            readonly defaultAccent: "amber";
        };
    };
    readonly defaults: {
        readonly version: 1;
        readonly preset: "glass";
        readonly density: "normal";
        readonly accent: "auto";
        readonly radius: 6;
        readonly blur: 28;
        readonly transparency: true;
        readonly motion: true;
    };
};
