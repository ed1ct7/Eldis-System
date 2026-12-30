import fs from "node:fs";
import { resolve, join } from "node:path";
import { spawnSync } from "node:child_process";
const dir = resolve("test-results/rust-consumer");
fs.mkdirSync(dir + "/src", { recursive: true });
const app = resolve(process.argv[2] || "../wskit").replaceAll("\\", "/");
if (!fs.existsSync(app + "/crates/wskit-ui-win/Cargo.toml"))
  throw Error("Pass the wskit repository path");
fs.writeFileSync(
  dir + "/Cargo.toml",
  '[package]\nname="design-consumer"\nversion="0.1.0"\nedition="2024"\n[dependencies]\nwindows={version="=0.62.2",features=["Win32_Foundation","Win32_Graphics_Dwm","Win32_UI_WindowsAndMessaging"]}\nwskit-design={path="../../native"}\nwskit-ui-win={path="' +
    app +
    '/crates/wskit-ui-win"}\nwskit-contracts={path="' +
    app +
    '/crates/wskit-contracts"}\n',
);
fs.copyFileSync("tests/backdrop-probe.rs", dir + "/src/probe.rs");
fs.copyFileSync("adapters/backdrop.rs", dir + "/src/backdrop.rs");
fs.copyFileSync("adapters/wskit.rs", dir + "/src/bridge.rs");
fs.writeFileSync(
  dir + "/src/main.rs",
  `mod bridge;
mod probe;
mod backdrop;
use wskit_ui_win::{DesignTokens,ThemePalette};
use wskit_contracts::AccentPreset;
fn main(){
 if std::env::args().nth(2).as_deref()==Some("--probe") { probe::run().expect("Windows 11 DWM probe"); }
 assert_eq!(backdrop::policy(wskit_design::Material::Glass{blur:28},backdrop::WindowKind::Main),windows::Win32::Graphics::Dwm::DWMSBT_MAINWINDOW);
 assert_eq!(backdrop::policy(wskit_design::Material::SystemContrast,backdrop::WindowKind::Flyout),windows::Win32::Graphics::Dwm::DWMSBT_NONE);
 let d=DesignTokens::dark(AccentPreset::Teal);
 let p=ThemePalette::dark(AccentPreset::Teal);
 let m=wskit_ui_win::DensityMetrics::for_density(wskit_contracts::Density::Normal);
 let bytes=std::fs::read_to_string(std::env::args().nth(1).unwrap()).unwrap();
 let theme=bridge::parse(&bytes,Default::default()).unwrap();
 let (result,palette)=bridge::map(theme,d,p);
 assert_eq!(result.accent,theme.palette.accent.rgb());
 assert_eq!(palette.bg,theme.palette.canvas.rgb());
 assert_eq!(result.corner_radius,theme.radius as f32);
 let mapped=bridge::map_with_density(theme,d,p,m);
 assert_eq!(mapped.palette.surface_active,theme.palette.surface_active.rgb());
 assert_ne!(mapped.palette.surface_active,mapped.palette.surface_hover);
 assert_eq!(mapped.palette.text_disabled,theme.palette.text_disabled.rgb());
 assert_ne!(mapped.palette.text_disabled,mapped.palette.text_secondary);
 assert_eq!(mapped.palette.shadow,p.shadow);
 assert_ne!(mapped.tokens.bg_grad_top,mapped.tokens.bg_grad_bottom);
 assert_eq!(mapped.density.radius_dp,theme.radius as f32);
 assert_eq!(mapped.density.row_height_dp,theme.metrics.row as f32);
 assert_eq!(mapped.material,theme.material);
 assert_eq!(mapped.motion,theme.motion);
 let flat_json=bytes.replace(r#""radius": 6"#,r#""radius": 0"#).replace("}",r#","surfaceStyle":"flat"}"#);
 let flat_theme=bridge::parse(&flat_json,Default::default()).unwrap();
 let flat=bridge::map_with_density(flat_theme,d,p,m);
 assert_eq!(flat.tokens.bg_grad_top,flat.tokens.bg_grad_bottom);
 assert_eq!(flat.tokens.corner_radius,0.0);
 assert_eq!(flat.tokens.corner_radius_lg,0.0);
 assert_eq!(flat.palette.shadow,flat.palette.bg);
 let mut hc=p;hc.is_high_contrast=true;
 assert_eq!(bridge::map(theme,d,hc),(d,hc));
 let hc_mapped=bridge::map_with_density(flat_theme,d,hc,m);
 assert_eq!(hc_mapped.palette,hc);
 assert_eq!(hc_mapped.material,wskit_design::Material::SystemContrast);
 assert!(!hc_mapped.motion);
 println!("wskit-ui-win: actual API, mapped palette, density, radius=0, flat, material, motion and HC OK");
}`,
);
const p = spawnSync(
  "cargo",
  [
    "run",
    "--offline",
    "--manifest-path",
    join(dir, "Cargo.toml"),
    "--",
    resolve("tokens/appearance.json"),
    ...(process.argv.includes("--probe") ? ["--probe"] : []),
  ],
  { stdio: "inherit" },
);
process.exitCode = p.status ?? 1;
