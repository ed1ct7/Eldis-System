// Generated from tokens/system.json by npm run generate.
#[derive(serde::Serialize, serde::Deserialize, Debug, Clone, Copy, PartialEq, Eq)]
#[serde(rename_all = "lowercase")]
pub enum Preset {
    Glass,
    Graphite,
    Porcelain,
    Oled,
    Contrast,
}
#[derive(serde::Serialize, serde::Deserialize, Debug, Clone, Copy, PartialEq, Eq)]
#[serde(rename_all = "lowercase")]
pub enum Accent {
    Auto,
    Aqua,
    Blue,
    Violet,
    Amber,
    Rose,
}
#[derive(serde::Serialize, serde::Deserialize, Debug, Clone, Copy, PartialEq, Eq)]
#[serde(rename_all = "lowercase")]
pub enum Density {
    Normal,
    Compact,
}
#[derive(serde::Serialize, serde::Deserialize, Debug, Clone, Copy, PartialEq, Eq)]
#[serde(rename_all = "lowercase")]
pub enum SurfaceStyle {
    Solid,
    Glass,
    Flat,
    Outline,
}
#[derive(serde::Serialize, serde::Deserialize, Debug, Clone, Copy, PartialEq, Eq)]
#[serde(rename_all = "camelCase")]
pub enum MaterialRole {
    Panel,
    PanelVeilTop,
    PanelVeilBottom,
    PanelPillHover,
    PanelPillActive,
    GlassRim,
    PanelBackdropTop,
    PanelBackdropBottom,
    LauncherTop,
    LauncherBottom,
    LauncherLight,
    LauncherShade,
    PopupTop,
    PopupBottom,
    Chip,
    ChipHover,
    ChipActive,
    GlassEdge,
    AccentEdge,
    Navigation,
    Header,
    Content,
    Search,
    Hover,
    Active,
    Pressed,
    Focus,
    Highlight,
    Stroke,
}
impl MaterialRole {
    pub const ALL: [Self; 29] = [
        Self::Panel,
        Self::PanelVeilTop,
        Self::PanelVeilBottom,
        Self::PanelPillHover,
        Self::PanelPillActive,
        Self::GlassRim,
        Self::PanelBackdropTop,
        Self::PanelBackdropBottom,
        Self::LauncherTop,
        Self::LauncherBottom,
        Self::LauncherLight,
        Self::LauncherShade,
        Self::PopupTop,
        Self::PopupBottom,
        Self::Chip,
        Self::ChipHover,
        Self::ChipActive,
        Self::GlassEdge,
        Self::AccentEdge,
        Self::Navigation,
        Self::Header,
        Self::Content,
        Self::Search,
        Self::Hover,
        Self::Active,
        Self::Pressed,
        Self::Focus,
        Self::Highlight,
        Self::Stroke,
    ];
}
impl Theme {
    pub fn layer(self, role: MaterialRole) -> MaterialLayer {
        let p = self.palette;
        let ((color, opacity), opaque) = match role {
            MaterialRole::Panel => ((p.paper, 80), p.paper),
            MaterialRole::PanelVeilTop => (
                if p.light {
                    (Color(0xFFFFFF), 44)
                } else {
                    (Color(0xFFFFFF), 14)
                },
                p.paper,
            ),
            MaterialRole::PanelVeilBottom => (
                if p.light {
                    (Color(0xEBF2FC), 26)
                } else {
                    (Color(0x101622), 28)
                },
                p.paper,
            ),
            MaterialRole::PanelPillHover => (
                if p.light {
                    (Color(0xFFFFFF), 48)
                } else {
                    (Color(0xFFFFFF), 13)
                },
                p.hover,
            ),
            MaterialRole::PanelPillActive => (
                if p.light {
                    (Color(0xFFFFFF), 68)
                } else {
                    (Color(0xFFFFFF), 19)
                },
                p.surface_active,
            ),
            MaterialRole::GlassRim => (
                if p.light {
                    (Color(0xFFFFFF), 80)
                } else {
                    (Color(0xEBF4FF), 35)
                },
                p.outline,
            ),
            MaterialRole::PanelBackdropTop => (
                if p.light {
                    (p.canvas, 44)
                } else {
                    (p.canvas, 30)
                },
                p.canvas,
            ),
            MaterialRole::PanelBackdropBottom => (
                if p.light {
                    (p.canvas, 52)
                } else {
                    (p.canvas, 38)
                },
                p.canvas,
            ),
            MaterialRole::LauncherTop => (
                if p.light {
                    (p.canvas, 86)
                } else {
                    (p.canvas, 85)
                },
                p.canvas,
            ),
            MaterialRole::LauncherBottom => (
                if p.light {
                    (p.canvas, 90)
                } else {
                    (p.canvas, 89)
                },
                p.canvas,
            ),
            MaterialRole::LauncherLight => ((Color(0xFFFFFF), 3), p.canvas),
            MaterialRole::LauncherShade => ((Color(0x000000), 12), p.canvas),
            MaterialRole::PopupTop => ((p.paper, 88), p.paper),
            MaterialRole::PopupBottom => ((p.paper, 92), p.paper),
            MaterialRole::Chip => (
                if p.light {
                    (p.paper, 80)
                } else {
                    (p.paper, 78)
                },
                p.paper,
            ),
            MaterialRole::ChipHover => (
                if p.light {
                    (p.hover, 88)
                } else {
                    (p.hover, 86)
                },
                p.hover,
            ),
            MaterialRole::ChipActive => (
                if p.light {
                    (p.surface_active, 94)
                } else {
                    (p.surface_active, 92)
                },
                p.surface_active,
            ),
            MaterialRole::GlassEdge => (if p.light { (p.edge, 48) } else { (p.edge, 38) }, p.edge),
            MaterialRole::AccentEdge => (
                if p.light {
                    (p.accent, 90)
                } else {
                    (p.accent, 86)
                },
                p.accent,
            ),
            MaterialRole::Navigation => (
                (p.rail, 75),
                if self.surface_style == SurfaceStyle::Outline {
                    p.canvas
                } else {
                    p.rail
                },
            ),
            MaterialRole::Header => (
                (p.rail, 75),
                if self.surface_style == SurfaceStyle::Outline {
                    p.canvas
                } else {
                    p.rail
                },
            ),
            MaterialRole::Content => ((p.canvas, 100), p.canvas),
            MaterialRole::Search => (
                (p.control, 100),
                if self.surface_style == SurfaceStyle::Outline {
                    p.canvas
                } else {
                    p.control
                },
            ),
            MaterialRole::Hover => ((p.hover, 100), p.hover),
            MaterialRole::Active => ((p.surface_active, 100), p.surface_active),
            MaterialRole::Pressed => ((p.surface_active, 100), p.surface_active),
            MaterialRole::Focus => ((p.accent, 100), p.accent),
            MaterialRole::Highlight => ((p.text, 5), p.edge),
            MaterialRole::Stroke => ((p.outline, 100), p.outline),
        };
        if matches!(self.material, Material::Glass { .. }) {
            MaterialLayer {
                color,
                opacity,
                opaque,
            }
        } else {
            MaterialLayer {
                color: opaque,
                opacity: 100,
                opaque,
            }
        }
    }
}
#[derive(serde::Serialize, serde::Deserialize, Debug, Clone, Copy, PartialEq, Eq)]
#[serde(rename_all = "lowercase")]
pub enum ShortStatus {
    Info,
    Busy,
    Success,
    Error,
}
impl ShortStatus {
    pub const ALL: [Self; 4] = [Self::Info, Self::Busy, Self::Success, Self::Error];
    pub const fn marker(self) -> &'static str {
        match self {
            Self::Info => "",
            Self::Busy => "…",
            Self::Success => "✓",
            Self::Error => "!",
        }
    }
}
impl Default for Appearance {
    fn default() -> Self {
        Self {
            version: 1,
            preset: Preset::Glass,
            density: Density::Normal,
            accent: Accent::Auto,
            radius: 6,
            blur: 28,
            transparency: true,
            motion: true,
            surface_style: None,
            palette_overrides: None,
        }
    }
}
impl Density {
    pub const fn metrics(self) -> Metrics {
        match self {
            Self::Normal => Metrics {
                control: 34,
                row: 56,
                gutter: 24,
                gap: 8,
                inline: 12,
            },
            Self::Compact => Metrics {
                control: 28,
                row: 44,
                gutter: 16,
                gap: 8,
                inline: 8,
            },
        }
    }
}
impl Preset {
    pub const fn default_surface_style(self) -> SurfaceStyle {
        match self {
            Self::Glass => SurfaceStyle::Glass,
            Self::Graphite => SurfaceStyle::Solid,
            Self::Porcelain => SurfaceStyle::Solid,
            Self::Oled => SurfaceStyle::Flat,
            Self::Contrast => SurfaceStyle::Outline,
        }
    }
    pub const fn colors(self, accent: Accent) -> Palette {
        match self {
            Self::Glass => Palette {
                canvas: Color(0x131C28),
                paper: Color(0x1D2938),
                rail: Color(0x111D30),
                control: Color(0x253345),
                hover: Color(0x314359),
                surface_active: Color(0x21374A),
                text: Color(0xF3F8FF),
                sub: Color(0xBAC9DE),
                text_disabled: Color(0x7E91AA),
                edge: Color(0x344256),
                outline: Color(0x778BA5),
                ok: Color(0x73E2AD),
                warn: Color(0xFFD085),
                danger: Color(0xFF9B9F),
                light: false,
                glass: true,
                on_accent: Color(0x091320),
                accent: match accent {
                    Accent::Auto => Color(0x67E5D2),
                    Accent::Aqua => Color(0x67E5D2),
                    Accent::Blue => Color(0x8BB9FF),
                    Accent::Violet => Color(0xBBA2FF),
                    Accent::Amber => Color(0xFFC876),
                    Accent::Rose => Color(0xFF9DB8),
                },
            },
            Self::Graphite => Palette {
                canvas: Color(0x1C1F25),
                paper: Color(0x24282E),
                rail: Color(0x16181D),
                control: Color(0x2A3039),
                hover: Color(0x343C48),
                surface_active: Color(0x243242),
                text: Color(0xF6F7F9),
                sub: Color(0xC0C7D2),
                text_disabled: Color(0x6A7588),
                edge: Color(0x3B404A),
                outline: Color(0x858D9C),
                ok: Color(0x75DEAA),
                warn: Color(0xFFCA7A),
                danger: Color(0xFF9DA5),
                light: false,
                glass: false,
                on_accent: Color(0x091320),
                accent: match accent {
                    Accent::Auto => Color(0x8BB9FF),
                    Accent::Aqua => Color(0x67E5D2),
                    Accent::Blue => Color(0x8BB9FF),
                    Accent::Violet => Color(0xBBA2FF),
                    Accent::Amber => Color(0xFFC876),
                    Accent::Rose => Color(0xFF9DB8),
                },
            },
            Self::Porcelain => Palette {
                canvas: Color(0xFCFCFD),
                paper: Color(0xF5F6F9),
                rail: Color(0xEEF1F5),
                control: Color(0xFFFFFF),
                hover: Color(0xE4EAF2),
                surface_active: Color(0xD4E9E7),
                text: Color(0x192338),
                sub: Color(0x495970),
                text_disabled: Color(0x6B7688),
                edge: Color(0xD7DFE7),
                outline: Color(0x728199),
                ok: Color(0x086744),
                warn: Color(0x834800),
                danger: Color(0xB0203D),
                light: true,
                glass: false,
                on_accent: Color(0xFFFFFF),
                accent: match accent {
                    Accent::Auto => Color(0x1559B3),
                    Accent::Aqua => Color(0x006B62),
                    Accent::Blue => Color(0x1559B3),
                    Accent::Violet => Color(0x6743B3),
                    Accent::Amber => Color(0x854A04),
                    Accent::Rose => Color(0xA42C5D),
                },
            },
            Self::Oled => Palette {
                canvas: Color(0x000000),
                paper: Color(0x101013),
                rail: Color(0x08080B),
                control: Color(0x15151A),
                hover: Color(0x24242E),
                surface_active: Color(0x1B1F2E),
                text: Color(0xF8F9FF),
                sub: Color(0xBFC1D2),
                text_disabled: Color(0x6F738A),
                edge: Color(0x303039),
                outline: Color(0x828698),
                ok: Color(0x70E8A6),
                warn: Color(0xFFCF82),
                danger: Color(0xFF9FAC),
                light: false,
                glass: false,
                on_accent: Color(0x091320),
                accent: match accent {
                    Accent::Auto => Color(0xBBA2FF),
                    Accent::Aqua => Color(0x67E5D2),
                    Accent::Blue => Color(0x8BB9FF),
                    Accent::Violet => Color(0xBBA2FF),
                    Accent::Amber => Color(0xFFC876),
                    Accent::Rose => Color(0xFF9DB8),
                },
            },
            Self::Contrast => Palette {
                canvas: Color(0x000000),
                paper: Color(0x000000),
                rail: Color(0x000000),
                control: Color(0x000000),
                hover: Color(0x181818),
                surface_active: Color(0x262626),
                text: Color(0xFFFFFF),
                sub: Color(0xFFFFFF),
                text_disabled: Color(0xB8B8B8),
                edge: Color(0xFFFFFF),
                outline: Color(0xFFFFFF),
                ok: Color(0xA2FFB8),
                warn: Color(0xFFFF88),
                danger: Color(0xFFABAB),
                light: false,
                glass: false,
                on_accent: Color(0x091320),
                accent: Color(0xFFC876),
            },
        }
    }
}
pub const RADII: [u8; 4] = [0, 4, 6, 8];
pub const SPACE: [u16; 8] = [0, 4, 8, 12, 16, 24, 32, 48];
pub const CAPTION: u16 = 12;
pub const BODY: u16 = 14;
pub const SECTION: u16 = 16;
pub const TITLE: u16 = 26;
pub const STATUS_HEIGHT: u16 = 22;
pub const SMALL: u16 = 28;
pub const LARGE: u16 = 44;
pub const ICON: u16 = 16;
pub const PANEL_RADIUS: u16 = 12;
pub const STROKE: u16 = 1;
pub const FOCUS: u16 = 2;
pub const FAST: u16 = 120;
pub const NORMAL: u16 = 180;
pub const SLOW: u16 = 250;
