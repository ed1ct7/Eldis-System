//! Optional Windows 11 host adapter. It sets policy only on an owned window.
//! Only the frame/chrome may reveal the backdrop. Fill the client content opaquely.
//! The caller tracks whether it has previously set a backdrop before clearing it.
//! Note: `wskit` itself uses its own more complete `wskit-ui-win/src/dwm_window.rs`
//! (MicaAlt, Energy Saver, High Contrast/transparency guards, typed fallback reasons).
use windows::Win32::Foundation::HWND;
use windows::Win32::Graphics::Dwm::{
    DWM_SYSTEMBACKDROP_TYPE, DWMSBT_MAINWINDOW, DWMSBT_NONE, DWMSBT_TRANSIENTWINDOW,
    DWMWA_SYSTEMBACKDROP_TYPE, DwmSetWindowAttribute,
};
use wskit_design::Material;
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum WindowKind {
    Main,
    Flyout,
}
pub fn policy(material: Material, kind: WindowKind) -> DWM_SYSTEMBACKDROP_TYPE {
    match (material, kind) {
        (Material::Glass { .. }, WindowKind::Main) => DWMSBT_MAINWINDOW,
        (Material::Glass { .. }, WindowKind::Flyout) => DWMSBT_TRANSIENTWINDOW,
        _ => DWMSBT_NONE,
    }
}
/// Request system-managed Mica / transient Acrylic. DWM controls blur and opacity.
/// Only use with a compatible composited window on supported builds, never on a
/// per-window-alpha surface. Report failures and use an opaque fill on the host.
///
/// # Safety
/// Caller must supply the live HWND of its own window on the appropriate UI thread.
pub unsafe fn apply(hwnd: HWND, material: Material, kind: WindowKind) -> windows::core::Result<()> {
    let value = policy(material, kind);
    // SAFETY: the referenced enum stays alive throughout the synchronous call.
    unsafe {
        DwmSetWindowAttribute(
            hwnd,
            DWMWA_SYSTEMBACKDROP_TYPE,
            std::ptr::from_ref(&value).cast(),
            std::mem::size_of_val(&value) as u32,
        )
    }
}
