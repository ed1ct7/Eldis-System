//! JSON Lines bridge for executable parity checks.
use std::io::{self, BufRead};
use wskit_design::{Appearance, Control, Environment, Material, MaterialRole, ShortStatus};
fn main() -> Result<(), String> {
    for line in io::stdin().lock().lines() {
        let appearance = Appearance::parse(&line.map_err(|e| e.to_string())?)?;
        let t = appearance.resolve(Environment {
            supports_blur: true,
            ..Default::default()
        })?;
        let p = t.palette;
        let g = t.geometry(Control::Button);
        println!(
            "{}",
            serde_json::json!({
                "statuses": ShortStatus::ALL.map(|state| {
                    let g = state.geometry();
                    (state, state.caption("Результат"), g.height, g.inset, wskit_design::CAPTION)
                }),
                "layers": MaterialRole::ALL.map(|role| {
                    let layer = t.layer(role);
                    (role, layer.color.0, layer.opacity, layer.opaque.0)
                }),
                "accent": p.accent.0,
                "onAccent": p.on_accent.0,
                "canvas": p.canvas.0,
                "text": p.text.0,
                "surfaceActive": p.surface_active.0,
                "textDisabled": p.text_disabled.0,
                "surfaceStyle": t.surface_style,
                "radius": g.radius,
                "height": g.height,
                "row": t.metrics.row,
                "glass": matches!(t.material, Material::Glass { .. }),
                "motion": t.motion
            })
        );
    }
    Ok(())
}
