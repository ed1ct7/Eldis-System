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
 let bytes=std::fs::read_to_string(std::env::args().nth(1).unwrap()).unwrap();
 let theme=bridge::parse(&bytes,Default::default()).unwrap();
 let (result,palette)=bridge::map(theme,d,p);
 assert_eq!(result.accent,theme.palette.accent.rgb());
 assert_eq!(palette.bg,theme.palette.canvas.rgb());
 assert_eq!(result.corner_radius,theme.radius as f32);
 let mut hc=p;hc.is_high_contrast=true;
 assert_eq!(bridge::map(theme,d,hc),(d,hc));
 println!("wskit-ui-win: actual API, mapped palette, radius and HC OK");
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
