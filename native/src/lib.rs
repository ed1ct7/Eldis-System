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
    pub text: Color,
    pub sub: Color,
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
}
include!("generated.rs");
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
#[derive(Debug, Clone, Copy)]
pub struct Theme {
    pub palette: Palette,
    pub metrics: Metrics,
    pub radius: u8,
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
        if self.version != 1 || !matches!(self.radius, 4 | 6 | 8) || self.blur > 48 {
            Err("Unsupported appearance version, radius or blur".to_owned())
        } else {
            Ok(())
        }
    }
    pub fn resolve(&self, env: Environment) -> Result<Theme, String> {
        self.validate()?;
        let palette = env
            .high_contrast
            .unwrap_or_else(|| self.preset.colors(self.accent));
        let material = if env.high_contrast.is_some() {
            Material::SystemContrast
        } else if self.transparency
            && palette.glass
            && self.blur > 0
            && env.supports_blur
            && !env.reduce_transparency
        {
            Material::Glass { blur: self.blur }
        } else {
            Material::Solid
        };
        Ok(Theme {
            palette,
            metrics: self.density.metrics(),
            radius: self.radius,
            material,
            motion: self.motion
                && !env.reduce_motion
                && env.high_contrast.is_none()
                && self.preset != Preset::Contrast,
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
        px(self.radius * 2, dpi)
    }
    pub fn d2d_radius(self) -> f32 {
        self.radius as f32
    }
}
pub fn px(dip: u16, dpi: u32) -> i32 {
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
            State::Disabled => (p.paper, p.sub, p.edge),
            State::Pressed => (p.accent, p.on_accent, p.accent),
            State::Hover if primary => (p.accent, p.on_accent, p.text),
            State::Hover => (p.hover, p.text, p.outline),
            _ if primary => (p.accent, p.on_accent, p.accent),
            _ => (p.control, p.text, p.outline),
        };
        Paint {
            background,
            foreground,
            border,
            ring: matches!(state, State::Focused).then_some(p.accent),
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
        assert!(Appearance::parse(&json.replace("\"motion\"", "\"audio\"")).is_err())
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
        env.reduce_transparency = true;
        assert_eq!(a.resolve(env).unwrap().material, Material::Solid);
        env.high_contrast = Some(Preset::Contrast.colors(Accent::Auto));
        let t = a.resolve(env).unwrap();
        assert_eq!(t.material, Material::SystemContrast);
        assert!(!t.motion);
        assert_eq!(t.palette.text, Color(0xffffff))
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
