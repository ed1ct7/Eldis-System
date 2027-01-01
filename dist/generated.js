// Generated from tokens/system.json by npm run generate.
export const system = {
    "version": 1,
    "radii": [
        0,
        4,
        6,
        8
    ],
    "surfaceStyles": [
        "solid",
        "glass",
        "flat",
        "outline"
    ],
    "materials": {
        "panel": {
            "color": "paper",
            "opacity": 80,
            "opaque": "paper"
        },
        "panelVeilTop": {
            "color": "#FFFFFF",
            "opacity": 14,
            "opaque": "paper",
            "light": {
                "color": "#FFFFFF",
                "opacity": 44
            }
        },
        "panelVeilBottom": {
            "color": "#101622",
            "opacity": 28,
            "opaque": "paper",
            "light": {
                "color": "#EBF2FC",
                "opacity": 26
            }
        },
        "panelPillHover": {
            "color": "#FFFFFF",
            "opacity": 13,
            "opaque": "hover",
            "light": {
                "color": "#FFFFFF",
                "opacity": 48
            }
        },
        "panelPillActive": {
            "color": "#FFFFFF",
            "opacity": 19,
            "opaque": "surfaceActive",
            "light": {
                "color": "#FFFFFF",
                "opacity": 68
            }
        },
        "glassRim": {
            "color": "#EBF4FF",
            "opacity": 35,
            "opaque": "outline",
            "light": {
                "color": "#FFFFFF",
                "opacity": 80
            }
        },
        "panelBackdropTop": {
            "color": "canvas",
            "opacity": 30,
            "opaque": "canvas",
            "light": {
                "color": "canvas",
                "opacity": 44
            }
        },
        "panelBackdropBottom": {
            "color": "canvas",
            "opacity": 38,
            "opaque": "canvas",
            "light": {
                "color": "canvas",
                "opacity": 52
            }
        },
        "launcherTop": {
            "color": "canvas",
            "opacity": 85,
            "opaque": "canvas",
            "light": {
                "color": "canvas",
                "opacity": 86
            }
        },
        "launcherBottom": {
            "color": "canvas",
            "opacity": 89,
            "opaque": "canvas",
            "light": {
                "color": "canvas",
                "opacity": 90
            }
        },
        "launcherLight": {
            "color": "#FFFFFF",
            "opacity": 3,
            "opaque": "canvas"
        },
        "launcherShade": {
            "color": "#000000",
            "opacity": 12,
            "opaque": "canvas"
        },
        "popupTop": {
            "color": "paper",
            "opacity": 88,
            "opaque": "paper"
        },
        "popupBottom": {
            "color": "paper",
            "opacity": 92,
            "opaque": "paper"
        },
        "chip": {
            "color": "paper",
            "opacity": 78,
            "opaque": "paper",
            "light": {
                "color": "paper",
                "opacity": 80
            }
        },
        "chipHover": {
            "color": "hover",
            "opacity": 86,
            "opaque": "hover",
            "light": {
                "color": "hover",
                "opacity": 88
            }
        },
        "chipActive": {
            "color": "surfaceActive",
            "opacity": 92,
            "opaque": "surfaceActive",
            "light": {
                "color": "surfaceActive",
                "opacity": 94
            }
        },
        "glassEdge": {
            "color": "edge",
            "opacity": 38,
            "opaque": "edge",
            "light": {
                "color": "edge",
                "opacity": 48
            }
        },
        "accentEdge": {
            "color": "accent",
            "opacity": 86,
            "opaque": "accent",
            "light": {
                "color": "accent",
                "opacity": 90
            }
        },
        "navigation": {
            "color": "rail",
            "opacity": 75,
            "opaque": "rail",
            "outline": "canvas"
        },
        "header": {
            "color": "rail",
            "opacity": 75,
            "opaque": "rail",
            "outline": "canvas"
        },
        "content": {
            "color": "canvas",
            "opacity": 100,
            "opaque": "canvas"
        },
        "search": {
            "color": "control",
            "opacity": 100,
            "opaque": "control",
            "outline": "canvas"
        },
        "hover": {
            "color": "hover",
            "opacity": 100,
            "opaque": "hover"
        },
        "active": {
            "color": "surfaceActive",
            "opacity": 100,
            "opaque": "surfaceActive"
        },
        "pressed": {
            "color": "surfaceActive",
            "opacity": 100,
            "opaque": "surfaceActive"
        },
        "focus": {
            "color": "accent",
            "opacity": 100,
            "opaque": "accent"
        },
        "highlight": {
            "color": "text",
            "opacity": 5,
            "opaque": "edge"
        },
        "stroke": {
            "color": "outline",
            "opacity": 100,
            "opaque": "outline"
        }
    },
    "space": [
        0,
        4,
        8,
        12,
        16,
        24,
        32,
        48
    ],
    "type": {
        "caption": 12,
        "body": 14,
        "section": 16,
        "title": 26
    },
    "statusMarkers": {
        "info": "",
        "busy": "…",
        "success": "✓",
        "error": "!"
    },
    "metrics": {
        "statusHeight": 22,
        "small": 28,
        "large": 44,
        "icon": 16,
        "panelRadius": 12,
        "stroke": 1,
        "focus": 2,
        "fast": 120,
        "normal": 180,
        "slow": 250
    },
    "density": {
        "normal": {
            "control": 34,
            "row": 56,
            "gutter": 24,
            "gap": 8,
            "inline": 12
        },
        "compact": {
            "control": 28,
            "row": 44,
            "gutter": 16,
            "gap": 8,
            "inline": 8
        }
    },
    "accents": {
        "aqua": {
            "dark": "#67E5D2",
            "light": "#006B62"
        },
        "blue": {
            "dark": "#8BB9FF",
            "light": "#1559B3"
        },
        "violet": {
            "dark": "#BBA2FF",
            "light": "#6743B3"
        },
        "amber": {
            "dark": "#FFC876",
            "light": "#854A04"
        },
        "rose": {
            "dark": "#FF9DB8",
            "light": "#A42C5D"
        }
    },
    "presets": {
        "glass": {
            "name": "Стекло",
            "light": false,
            "glass": true,
            "surfaceStyle": "glass",
            "canvas": "#131C28",
            "paper": "#1D2938",
            "rail": "#111D30",
            "control": "#253345",
            "hover": "#314359",
            "surfaceActive": "#21374A",
            "text": "#F3F8FF",
            "sub": "#BAC9DE",
            "textDisabled": "#7E91AA",
            "edge": "#344256",
            "outline": "#778BA5",
            "ok": "#73E2AD",
            "warn": "#FFD085",
            "danger": "#FF9B9F",
            "defaultAccent": "aqua"
        },
        "graphite": {
            "name": "Графит",
            "light": false,
            "glass": false,
            "surfaceStyle": "solid",
            "canvas": "#1C1F25",
            "paper": "#24282E",
            "rail": "#16181D",
            "control": "#2A3039",
            "hover": "#343C48",
            "surfaceActive": "#243242",
            "text": "#F6F7F9",
            "sub": "#C0C7D2",
            "textDisabled": "#6A7588",
            "edge": "#3B404A",
            "outline": "#858D9C",
            "ok": "#75DEAA",
            "warn": "#FFCA7A",
            "danger": "#FF9DA5",
            "defaultAccent": "blue"
        },
        "porcelain": {
            "name": "Фарфор",
            "light": true,
            "glass": false,
            "surfaceStyle": "solid",
            "canvas": "#FCFCFD",
            "paper": "#F5F6F9",
            "rail": "#EEF1F5",
            "control": "#FFFFFF",
            "hover": "#E4EAF2",
            "surfaceActive": "#D4E9E7",
            "text": "#192338",
            "sub": "#495970",
            "textDisabled": "#6B7688",
            "edge": "#D7DFE7",
            "outline": "#728199",
            "ok": "#086744",
            "warn": "#834800",
            "danger": "#B0203D",
            "defaultAccent": "blue"
        },
        "oled": {
            "name": "OLED",
            "light": false,
            "glass": false,
            "surfaceStyle": "flat",
            "canvas": "#000000",
            "paper": "#101013",
            "rail": "#08080B",
            "control": "#15151A",
            "hover": "#24242E",
            "surfaceActive": "#1B1F2E",
            "text": "#F8F9FF",
            "sub": "#BFC1D2",
            "textDisabled": "#6F738A",
            "edge": "#303039",
            "outline": "#828698",
            "ok": "#70E8A6",
            "warn": "#FFCF82",
            "danger": "#FF9FAC",
            "defaultAccent": "violet"
        },
        "contrast": {
            "name": "Контраст",
            "light": false,
            "glass": false,
            "surfaceStyle": "outline",
            "canvas": "#000000",
            "paper": "#000000",
            "rail": "#000000",
            "control": "#000000",
            "hover": "#181818",
            "surfaceActive": "#262626",
            "text": "#FFFFFF",
            "sub": "#FFFFFF",
            "textDisabled": "#B8B8B8",
            "edge": "#FFFFFF",
            "outline": "#FFFFFF",
            "ok": "#A2FFB8",
            "warn": "#FFFF88",
            "danger": "#FFABAB",
            "defaultAccent": "amber"
        }
    },
    "defaults": {
        "version": 1,
        "preset": "glass",
        "density": "normal",
        "accent": "auto",
        "radius": 6,
        "blur": 28,
        "transparency": true,
        "motion": true
    }
};
