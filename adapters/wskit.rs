//! Include as a module in wskit-settings or wskit-shell with wskit-design as a dependency.
//! The caller owns Windows High Contrast detection and the visual-effect capability.
use wskit_design::{Appearance, Environment, Theme};
use wskit_ui_win::{DesignTokens, ThemePalette};
pub fn map(
    theme: Theme,
    mut tokens: DesignTokens,
    mut palette: ThemePalette,
) -> (DesignTokens, ThemePalette) {
    if palette.is_high_contrast || tokens.is_high_contrast {
        return (tokens, palette);
    }
    let p = theme.palette;
    palette.bg = p.canvas.rgb();
    palette.surface = p.paper.rgb();
    palette.surface_elevated = p.control.rgb();
    palette.surface_hover = p.hover.rgb();
    palette.surface_active = p.hover.rgb();
    palette.text_primary = p.text.rgb();
    palette.text_secondary = p.sub.rgb();
    palette.text_disabled = p.sub.rgb();
    palette.accent = p.accent.rgb();
    palette.accent_text = p.on_accent.rgb();
    palette.success = p.ok.rgb();
    palette.warning = p.warn.rgb();
    palette.danger = p.danger.rgb();
    palette.border = p.edge.rgb();
    palette.border_highlight = p.outline.rgb();
    palette.focus_ring = p.accent.rgb();
    palette.is_dark = !p.light;
    palette.shadow = (0, 0, 0);
    tokens.bg = palette.bg;
    tokens.bg_grad_top = palette.surface;
    tokens.bg_grad_bottom = palette.bg;
    tokens.surface = palette.surface;
    tokens.surface_elevated = palette.surface_elevated;
    tokens.surface_hover = palette.surface_hover;
    tokens.surface_selected = palette.surface_active;
    tokens.text_primary = palette.text_primary;
    tokens.text_secondary = palette.text_secondary;
    tokens.text_disabled = palette.text_disabled;
    tokens.accent = palette.accent;
    tokens.accent_text = palette.accent_text;
    tokens.success = palette.success;
    tokens.warning = palette.warning;
    tokens.error = palette.danger;
    tokens.border = palette.border;
    tokens.border_highlight = palette.border_highlight;
    tokens.shadow = palette.shadow;
    tokens.is_dark = palette.is_dark;
    tokens.corner_radius = theme.radius as f32;
    tokens.corner_radius_lg = wskit_design::PANEL_RADIUS as f32;
    tokens.font_size.body = wskit_design::BODY as f32;
    tokens.font_size.caption = wskit_design::CAPTION as f32;
    tokens.font_size.section = wskit_design::SECTION as f32;
    tokens.font_size.heading = wskit_design::TITLE as f32;
    tokens.spacing.xs = wskit_design::SPACE[1] as f32;
    tokens.spacing.sm = theme.metrics.gap as f32;
    tokens.spacing.md = theme.metrics.inline as f32;
    tokens.spacing.lg = wskit_design::SPACE[4] as f32;
    tokens.spacing.xl = theme.metrics.gutter as f32;
    (tokens, palette)
}
pub fn parse(json: &str, environment: Environment) -> Result<Theme, String> {
    Appearance::parse(json)?.resolve(environment)
}
