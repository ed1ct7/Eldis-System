//! Renderer-neutral geometry for Win32, GDI and Direct2D. No WebView or background service.
#![forbid(unsafe_code)]
pub mod storage;
use serde::{Deserialize, Serialize};
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct Color(pub u32);
impl Color {
    pub const fn rgb(self) -> (u8, u8, u8) {
        ((self.0 >> 16) as u8, (self.0 >> 8) as u8, self.0 as u8)
    }
    pub const fn colorref(self) -> u32 {
        let (r, g, b) = self.rgb();
        r as u32 | ((g as u32) << 8) | ((b as u32) << 16)
    }
}
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct Palette {
    pub canvas: Color,
    pub paper: Color,
    pub rail: Color,
    pub control: Color,
    pub hover: Color,
    pub surface_active: Color,
    pub text: Color,
    pub sub: Color,
    pub text_disabled: Color,
    pub edge: Color,
    pub outline: Color,
    pub ok: Color,
    pub warn: Color,
    pub danger: Color,
    pub accent: Color,
    pub on_accent: Color,
    pub glass: bool,
    pub light: bool,
}
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct HexColor(pub Color);
impl Serialize for HexColor {
    fn serialize<S: serde::Serializer>(&self, serializer: S) -> Result<S::Ok, S::Error> {
        serializer.serialize_str(&format!("#{:06X}", self.0.0 & 0x00FF_FFFF))
    }
}
impl<'de> Deserialize<'de> for HexColor {
    fn deserialize<D: serde::Deserializer<'de>>(deserializer: D) -> Result<Self, D::Error> {
        let s = String::deserialize(deserializer)?;
        let bytes = s.as_bytes();
        if bytes.len() != 7 || bytes[0] != b'#' || !bytes[1..].iter().all(|b| b.is_ascii_hexdigit())
        {
            return Err(serde::de::Error::custom("Expected #RRGGBB hex color"));
        }
        let val = u32::from_str_radix(&s[1..], 16).map_err(serde::de::Error::custom)?;
        Ok(Self(Color(val)))
    }
}
fn reject_null<'de, D, T>(deserializer: D) -> Result<Option<T>, D::Error>
where
    D: serde::Deserializer<'de>,
    T: Deserialize<'de>,
{
    T::deserialize(deserializer).map(Some)
}
#[derive(Serialize, Deserialize, Clone, Copy, Debug, Default, PartialEq, Eq)]
#[serde(deny_unknown_fields)]
pub struct PaletteOverrides {
    #[serde(
        default,
        skip_serializing_if = "Option::is_none",
        deserialize_with = "reject_null"
    )]
    pub canvas: Option<HexColor>,
    #[serde(
        default,
        skip_serializing_if = "Option::is_none",
        deserialize_with = "reject_null"
    )]
    pub paper: Option<HexColor>,
    #[serde(
        default,
        skip_serializing_if = "Option::is_none",
        deserialize_with = "reject_null"
    )]
    pub rail: Option<HexColor>,
    #[serde(
        default,
        skip_serializing_if = "Option::is_none",
        deserialize_with = "reject_null"
    )]
    pub control: Option<HexColor>,
    #[serde(
        default,
        skip_serializing_if = "Option::is_none",
        deserialize_with = "reject_null"
    )]
    pub hover: Option<HexColor>,
    #[serde(
        default,
        rename = "surfaceActive",
        skip_serializing_if = "Option::is_none",
        deserialize_with = "reject_null"
    )]
    pub surface_active: Option<HexColor>,
    #[serde(
        default,
        skip_serializing_if = "Option::is_none",
        deserialize_with = "reject_null"
    )]
    pub text: Option<HexColor>,
    #[serde(
        default,
        skip_serializing_if = "Option::is_none",
        deserialize_with = "reject_null"
    )]
    pub sub: Option<HexColor>,
    #[serde(
        default,
        rename = "textDisabled",
        skip_serializing_if = "Option::is_none",
        deserialize_with = "reject_null"
    )]
    pub text_disabled: Option<HexColor>,
    #[serde(
        default,
        skip_serializing_if = "Option::is_none",
        deserialize_with = "reject_null"
    )]
    pub edge: Option<HexColor>,
    #[serde(
        default,
        skip_serializing_if = "Option::is_none",
        deserialize_with = "reject_null"
    )]
    pub outline: Option<HexColor>,
    #[serde(
        default,
        skip_serializing_if = "Option::is_none",
        deserialize_with = "reject_null"
    )]
    pub ok: Option<HexColor>,
    #[serde(
        default,
        skip_serializing_if = "Option::is_none",
        deserialize_with = "reject_null"
    )]
    pub warn: Option<HexColor>,
    #[serde(
        default,
        skip_serializing_if = "Option::is_none",
        deserialize_with = "reject_null"
    )]
    pub danger: Option<HexColor>,
    #[serde(
        default,
        skip_serializing_if = "Option::is_none",
        deserialize_with = "reject_null"
    )]
    pub accent: Option<HexColor>,
    #[serde(
        default,
        rename = "onAccent",
        skip_serializing_if = "Option::is_none",
        deserialize_with = "reject_null"
    )]
    pub on_accent: Option<HexColor>,
}
impl PaletteOverrides {
    pub const fn apply(self, mut p: Palette) -> Palette {
        if let Some(c) = self.canvas {
            p.canvas = c.0;
        }
        if let Some(c) = self.paper {
            p.paper = c.0;
        }
        if let Some(c) = self.rail {
            p.rail = c.0;
        }
        if let Some(c) = self.control {
            p.control = c.0;
        }
        if let Some(c) = self.hover {
            p.hover = c.0;
        }
        if let Some(c) = self.surface_active {
            p.surface_active = c.0;
        }
        if let Some(c) = self.text {
            p.text = c.0;
        }
        if let Some(c) = self.sub {
            p.sub = c.0;
        }
        if let Some(c) = self.text_disabled {
            p.text_disabled = c.0;
        }
        if let Some(c) = self.edge {
            p.edge = c.0;
        }
        if let Some(c) = self.outline {
            p.outline = c.0;
        }
        if let Some(c) = self.ok {
            p.ok = c.0;
        }
        if let Some(c) = self.warn {
            p.warn = c.0;
        }
        if let Some(c) = self.danger {
            p.danger = c.0;
        }
        if let Some(c) = self.accent {
            p.accent = c.0;
        }
        if let Some(c) = self.on_accent {
            p.on_accent = c.0;
        }
        p
    }
}
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct Metrics {
    pub control: u16,
    pub row: u16,
    pub gutter: u16,
    pub gap: u16,
    pub inline: u16,
}
#[derive(Serialize, Deserialize, Clone, Copy, Debug, PartialEq, Eq)]
#[serde(deny_unknown_fields)]
pub struct Appearance {
    pub version: u8,
    pub preset: Preset,
    pub density: Density,
    pub accent: Accent,
    pub radius: u8,
    pub blur: u8,
    pub transparency: bool,
    pub motion: bool,
    #[serde(
        default,
        rename = "surfaceStyle",
        skip_serializing_if = "Option::is_none",
        deserialize_with = "reject_null"
    )]
    pub surface_style: Option<SurfaceStyle>,
    #[serde(
        default,
        rename = "paletteOverrides",
        skip_serializing_if = "Option::is_none",
        deserialize_with = "reject_null"
    )]
    pub palette_overrides: Option<PaletteOverrides>,
}
include!("generated.rs");

/// Non-interactive, polite status on an opaque control surface. Keep the
/// complete localized message for accessibility even if painting clips it.
impl ShortStatus {
    pub const fn geometry(self) -> Geometry {
        Geometry {
            height: STATUS_HEIGHT,
            inset: SPACE[1],
            radius: 0,
        }
    }

    pub fn caption(self, message: &str) -> std::borrow::Cow<'_, str> {
        if self.marker().is_empty() || message.is_empty() {
            message.into()
        } else {
            format!("{} {message}", self.marker()).into()
        }
    }
}
#[derive(Default, Debug, Clone, Copy)]
pub struct Environment {
    pub high_contrast: Option<Palette>,
    pub supports_blur: bool,
    pub reduce_transparency: bool,
    pub reduce_motion: bool,
}
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Material {
    Solid,
    Glass { blur: u8 },
    SystemContrast,
}
/// Straight RGB and opacity in percent. Use opaque for a non-composited target.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct MaterialLayer {
    pub color: Color,
    pub opacity: u8,
    pub opaque: Color,
}

#[derive(Debug, Clone, Copy)]
pub struct Theme {
    pub preset: Preset,
    pub palette: Palette,
    pub metrics: Metrics,
    pub radius: u8,
    pub surface_style: SurfaceStyle,
    pub material: Material,
    pub motion: bool,
}
impl Appearance {
    pub fn parse(json: &str) -> Result<Self, String> {
        let x: Self = serde_json::from_str(json).map_err(|e| e.to_string())?;
        x.validate()?;
        Ok(x)
    }
    pub fn validate(&self) -> Result<(), String> {
        if self.version != 1 || !matches!(self.radius, 0 | 4 | 6 | 8) || self.blur > 48 {
            Err("Unsupported appearance version, radius or blur".to_owned())
        } else {
            Ok(())
        }
    }
    pub fn resolve(&self, env: Environment) -> Result<Theme, String> {
        self.validate()?;
        let is_hc = env.high_contrast.is_some();
        let preset = if is_hc { Preset::Contrast } else { self.preset };
        let surface_style = if is_hc {
            Preset::Contrast.default_surface_style()
        } else {
            self.surface_style
                .unwrap_or_else(|| self.preset.default_surface_style())
        };
        let palette = if let Some(hc) = env.high_contrast {
            hc
        } else {
            let base = self.preset.colors(self.accent);
            match self.palette_overrides {
                Some(overrides) => overrides.apply(base),
                None => base,
            }
        };
        let material = if is_hc {
            Material::SystemContrast
        } else if self.transparency
            && surface_style == SurfaceStyle::Glass
            && self.blur > 0
            && env.supports_blur
            && !env.reduce_transparency
        {
            Material::Glass { blur: self.blur }
        } else {
            Material::Solid
        };
        Ok(Theme {
            preset,
            palette,
            metrics: self.density.metrics(),
            radius: self.radius,
            surface_style,
            material,
            motion: self.motion && !env.reduce_motion && !is_hc && self.preset != Preset::Contrast,
        })
    }
}
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Control {
    Button,
    IconButton,
    Input,
    Select,
    Toggle,
    MenuItem,
    Dialog,
}
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct Geometry {
    pub height: u16,
    pub radius: u16,
    pub inset: u16,
}
impl Geometry {
    /// Logical DIPs at 96dpi. A dialog has content-driven height.
    pub fn gdi_ellipse(self, dpi: u32) -> i32 {
        if self.radius == 0 {
            0
        } else {
            px(self.radius * 2, dpi)
        }
    }
    pub fn d2d_radius(self) -> f32 {
        if self.radius == 0 {
            0.0
        } else {
            self.radius as f32
        }
    }
}
pub fn px(dip: u16, dpi: u32) -> i32 {
    let dpi = dpi.max(96);
    ((u64::from(dip) * u64::from(dpi) + 48) / 96).min(i32::MAX as u64) as i32
}
#[derive(Debug, Clone, Copy)]
pub enum State {
    Normal,
    Hover,
    Pressed,
    Disabled,
    Focused,
}
#[derive(Debug, Clone, Copy)]
pub struct Paint {
    pub background: Color,
    pub foreground: Color,
    pub border: Color,
    pub ring: Option<Color>,
}
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct Rect {
    pub x: i32,
    pub y: i32,
    pub w: i32,
    pub h: i32,
}
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct Row {
    pub label: Rect,
    pub field: Rect,
    pub height: i32,
}
impl Theme {
    pub fn geometry(self, c: Control) -> Geometry {
        let h = self.metrics.control;
        let r = self.radius as u16;
        let (height, radius, inset) = match c {
            Control::Toggle => (20, 10, 3),
            Control::Dialog => (0, PANEL_RADIUS, self.metrics.gutter),
            Control::IconButton => (h, r, 0),
            _ => (h, r, self.metrics.inline),
        };
        Geometry {
            height,
            radius,
            inset,
        }
    }
    pub fn paint(self, primary: bool, state: State) -> Paint {
        let p = self.palette;
        let (background, foreground, border) = match state {
            State::Disabled => (p.paper, p.text_disabled, p.edge),
            State::Pressed if primary => (p.accent, p.on_accent, p.accent),
            State::Pressed => (
                self.layer(MaterialRole::Pressed).color,
                p.text,
                self.layer(MaterialRole::Stroke).color,
            ),
            State::Hover if primary => (p.accent, p.on_accent, p.text),
            State::Hover => (
                self.layer(MaterialRole::Hover).color,
                p.text,
                self.layer(MaterialRole::Stroke).color,
            ),
            _ if primary => (p.accent, p.on_accent, p.accent),
            _ => (p.control, p.text, p.outline),
        };
        Paint {
            background,
            foreground,
            border,
            ring: matches!(state, State::Focused).then_some(self.layer(MaterialRole::Focus).color),
        }
    }
    /// Dimensions in DIPs. Supply measured label size so larger fonts and translations can wrap.
    pub fn settings_row(self, width: u16, label_width: u16, label_height: u16) -> Row {
        let m = self.metrics;
        let w = i32::from(width);
        let h = i32::from(m.control);
        let lh = i32::from(label_height);
        let gap = i32::from(m.gap);
        let fw = (w * 42 / 100).clamp(160, 280).min(w);
        if w < 420 || w - fw - 2 * gap < i32::from(label_width) {
            return Row {
                label: Rect {
                    x: 0,
                    y: gap,
                    w,
                    h: lh,
                },
                field: Rect {
                    x: 0,
                    y: lh + gap * 2,
                    w,
                    h,
                },
                height: lh + h + gap * 3,
            };
        }
        let height = i32::from(m.row).max(lh + gap * 2);
        Row {
            label: Rect {
                x: 0,
                y: (height - lh) / 2,
                w: w - fw - 2 * gap,
                h: lh,
            },
            field: Rect {
                x: w - fw,
                y: (height - h) / 2,
                w: fw,
                h,
            },
            height,
        }
    }
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn config() {
        let a = Appearance::parse(include_str!("../../tokens/appearance.json")).unwrap();
        assert_eq!(a, Appearance::default());
        let json = serde_json::to_string(&a).unwrap();
        assert_eq!(Appearance::parse(&json), Ok(a));
        assert!(Appearance::parse(&json.replace("\"version\":1", "\"version\":2")).is_err());
        assert!(Appearance::parse(&json.replace("\"blur\":28", "\"blur\":58")).is_err());
        assert!(Appearance::parse(&json.replace("\"motion\"", "\"audio\"")).is_err());
        assert!(Appearance::parse(&json.replace("\"radius\":6", "\"radius\":0")).is_ok());
        assert!(Appearance::parse(&json.replace("\"radius\":6", "\"radius\":3")).is_err());
        assert!(Appearance::parse(&json.replace("}", ",\"surfaceStyle\":null}")).is_err());
        assert!(Appearance::parse(&json.replace("}", ",\"paletteOverrides\":null}")).is_err());
        assert!(
            Appearance::parse(&json.replace("}", ",\"paletteOverrides\":{\"canvas\":\"url(x)\"}}"))
                .is_err()
        );
        assert!(
            Appearance::parse(
                &json.replace("}", ",\"paletteOverrides\":{\"unknown\":\"#112233\"}}")
            )
            .is_err()
        );
        let custom = Appearance::parse(&json.replace(
            "}",
            ",\"surfaceStyle\":\"flat\",\"paletteOverrides\":{\"canvas\":\"#0b0f0c\",\"text\":\"#8cff9e\"}}",
        ))
        .unwrap();
        let t = custom
            .resolve(Environment {
                supports_blur: true,
                ..Default::default()
            })
            .unwrap();
        assert_eq!(t.surface_style, SurfaceStyle::Flat);
        assert_eq!(t.material, Material::Solid);
        assert_eq!(t.palette.canvas, Color(0x0B0F0C));
        assert_eq!(t.palette.text, Color(0x8CFF9E));
        assert!(!serde_json::to_string(&a).unwrap().contains("surfaceStyle"));
    }
    #[test]
    fn priorities() {
        let mut env = Environment {
            supports_blur: true,
            ..Default::default()
        };
        let a = Appearance::default();
        assert_eq!(
            a.resolve(env).unwrap().material,
            Material::Glass { blur: 28 }
        );
        let dark = a.resolve(env).unwrap();
        assert_eq!(dark.layer(MaterialRole::PanelVeilTop).opacity, 14);
        assert_eq!(dark.layer(MaterialRole::PanelPillActive).opacity, 19);
        let light = Appearance {
            preset: Preset::Porcelain,
            surface_style: Some(SurfaceStyle::Glass),
            ..a
        }
        .resolve(env)
        .unwrap();
        assert_eq!(
            light.layer(MaterialRole::PanelVeilBottom).color,
            Color(0xEBF2FC)
        );
        assert_eq!(light.layer(MaterialRole::GlassRim).opacity, 80);
        let forced_glass = Appearance {
            preset: Preset::Graphite,
            surface_style: Some(SurfaceStyle::Glass),
            ..a
        };
        assert_eq!(
            forced_glass.resolve(env).unwrap().material,
            Material::Glass { blur: 28 }
        );
        env.reduce_transparency = true;
        assert_eq!(a.resolve(env).unwrap().material, Material::Solid);
        let overridden = Appearance {
            palette_overrides: Some(PaletteOverrides {
                canvas: Some(HexColor(Color(0x010203))),
                ..Default::default()
            }),
            ..a
        };
        env.high_contrast = Some(Preset::Contrast.colors(Accent::Auto));
        let t = overridden.resolve(env).unwrap();
        assert_eq!(t.material, Material::SystemContrast);
        for role in MaterialRole::ALL {
            let layer = t.layer(role);
            assert_eq!(layer.color, layer.opaque);
            assert_eq!(layer.opacity, 100);
        }
        assert!(!t.motion);
        assert_eq!(t.palette.text, Color(0xffffff));
        assert_eq!(t.palette.canvas, Color(0x000000));
    }
    #[test]
    fn roles_and_dpi_clamp() {
        for preset in [
            Preset::Glass,
            Preset::Graphite,
            Preset::Porcelain,
            Preset::Oled,
            Preset::Contrast,
        ] {
            let p = preset.colors(Accent::Auto);
            assert_ne!(p.surface_active, p.hover);
            assert_ne!(p.text_disabled, p.sub);
        }
        assert_eq!(px(34, 0), 34);
        assert_eq!(px(34, 72), 34);
        assert_eq!(px(34, 96), 34);
        assert_eq!(px(6, 144), 9);
        let sharp = Appearance {
            radius: 0,
            ..Default::default()
        }
        .resolve(Default::default())
        .unwrap();
        let g = sharp.geometry(Control::Button);
        assert_eq!(g.gdi_ellipse(144), 0);
        assert_eq!(g.d2d_radius(), 0.0);
        let disabled = sharp.paint(false, State::Disabled);
        assert_eq!(disabled.foreground, sharp.palette.text_disabled);
        let pressed = sharp.paint(false, State::Pressed);
        assert_eq!(pressed.background, sharp.palette.surface_active);
    }
    #[test]
    fn sizing() {
        for density in [Density::Normal, Density::Compact] {
            let t = Appearance {
                density,
                ..Default::default()
            }
            .resolve(Default::default())
            .unwrap();
            let b = t.geometry(Control::Button);
            for c in [Control::Input, Control::Select, Control::IconButton] {
                let g = t.geometry(c);
                assert_eq!((b.height, b.radius), (g.height, g.radius))
            }
            for dpi in [96, 120, 144, 192] {
                assert_eq!(b.gdi_ellipse(dpi), px(12, dpi));
                assert_eq!(b.d2d_radius(), 6.0)
            }
            for w in [240, 320, 419, 420, 590, 990] {
                for measured in [80, 400] {
                    let row = t.settings_row(w, measured, 22);
                    assert!(
                        row.field.x >= row.label.x + row.label.w
                            || row.field.y >= row.label.y + row.label.h
                    );
                    assert_eq!(row.field.x + row.field.w, i32::from(w));
                    assert!(row.field.y + row.field.h <= row.height)
                }
            }
        }
    }
}
