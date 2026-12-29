use crate::backdrop::{WindowKind, apply, policy};
use windows::Win32::Graphics::Dwm::{
    DWMSBT_NONE, DWMWA_SYSTEMBACKDROP_TYPE, DwmGetWindowAttribute,
};
use windows::Win32::UI::WindowsAndMessaging::{
    CreateWindowExW, DestroyWindow, WS_OVERLAPPEDWINDOW,
};
use windows::core::w;
use wskit_design::Material;
pub fn run() -> windows::core::Result<()> {
    // SAFETY: this test creates a hidden standard control window and never touches other HWNDs.
    let hwnd = unsafe {
        CreateWindowExW(
            Default::default(),
            w!("STATIC"),
            w!("wskit local test"),
            WS_OVERLAPPEDWINDOW,
            0,
            0,
            240,
            160,
            None,
            None,
            None,
            None,
        )?
    };
    let verify = || -> windows::core::Result<()> {
        for (mat, kind) in [
            (Material::Glass { blur: 28 }, WindowKind::Main),
            (Material::Glass { blur: 28 }, WindowKind::Flyout),
            (Material::Solid, WindowKind::Main),
        ] {
            let mut observed = DWMSBT_NONE;
            // SAFETY: the live HWND was created on this thread. observed is the correct DWM enum.
            unsafe {
                apply(hwnd, mat, kind)?;
                DwmGetWindowAttribute(
                    hwnd,
                    DWMWA_SYSTEMBACKDROP_TYPE,
                    std::ptr::from_mut(&mut observed).cast(),
                    std::mem::size_of_val(&observed) as u32,
                )?;
            }
            assert_eq!(observed, policy(mat, kind));
            println!("DWM {:?} {:?} -> {}", kind, mat, observed.0);
        }
        Ok(())
    };
    let result = verify();
    // SAFETY: same owner thread, no further HWND use.
    unsafe {
        DestroyWindow(hwnd)?;
    }
    result
}
