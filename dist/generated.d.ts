export declare const system: {
    readonly version: 1;
    readonly space: readonly [0, 4, 8, 12, 16, 24, 32, 48];
    readonly type: {
        readonly caption: 12;
        readonly body: 14;
        readonly section: 16;
        readonly title: 26;
    };
    readonly metrics: {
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
            readonly canvas: "#131C28";
            readonly paper: "#1D2938";
            readonly rail: "#111D30";
            readonly control: "#253345";
            readonly hover: "#314359";
            readonly text: "#F3F8FF";
            readonly sub: "#BAC9DE";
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
            readonly canvas: "#1C1F25";
            readonly paper: "#24282E";
            readonly rail: "#16181D";
            readonly control: "#2A3039";
            readonly hover: "#343C48";
            readonly text: "#F6F7F9";
            readonly sub: "#C0C7D2";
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
            readonly canvas: "#FCFCFD";
            readonly paper: "#F5F6F9";
            readonly rail: "#EEF1F5";
            readonly control: "#FFFFFF";
            readonly hover: "#E4EAF2";
            readonly text: "#192338";
            readonly sub: "#495970";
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
            readonly canvas: "#000000";
            readonly paper: "#101013";
            readonly rail: "#08080B";
            readonly control: "#15151A";
            readonly hover: "#24242E";
            readonly text: "#F8F9FF";
            readonly sub: "#BFC1D2";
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
            readonly canvas: "#000000";
            readonly paper: "#000000";
            readonly rail: "#000000";
            readonly control: "#000000";
            readonly hover: "#181818";
            readonly text: "#FFFFFF";
            readonly sub: "#FFFFFF";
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
