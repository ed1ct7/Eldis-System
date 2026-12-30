#![cfg(windows)]
//! Actual GDI rendering in a memory bitmap. No desktop DC or user windows are touched.
use windows_sys::Win32::Graphics::Gdi::*;
use wskit_design::{Appearance, Control, State, px};
#[test]
fn rounded_controls_are_visible_at_all_scales() {
    let theme = Appearance::default().resolve(Default::default()).unwrap();
    let paint = theme.paint(true, State::Normal);
    let geo = theme.geometry(Control::Button);
    for dpi in [96, 120, 144, 192] {
        let w = px(112, dpi);
        let h = px(geo.height, dpi);
        // SAFETY: private DC and brush, original GDI objects restored before deletion.
        unsafe {
            let dc = CreateCompatibleDC(std::ptr::null_mut());
            assert!(!dc.is_null());
            let bitmap = CreateBitmap(w, h, 1, 32, std::ptr::null());
            assert!(!bitmap.is_null());
            let old_bmp = SelectObject(dc, bitmap);
            assert!(!old_bmp.is_null());
            let brush = CreateSolidBrush(paint.background.colorref());
            assert!(!brush.is_null());
            let old_brush = SelectObject(dc, brush);
            assert!(!old_brush.is_null());
            assert_ne!(PatBlt(dc, 0, 0, w, h, BLACKNESS), 0);
            let d = geo.gdi_ellipse(dpi);
            assert_ne!(RoundRect(dc, 0, 0, w, h, d, d), 0);
            let mid = GetPixel(dc, w / 2, h / 2);
            let corner = GetPixel(dc, 0, 0);
            assert!(!SelectObject(dc, old_brush).is_null());
            assert!(!SelectObject(dc, old_bmp).is_null());
            assert_ne!(DeleteObject(brush), 0);
            assert_ne!(DeleteObject(bitmap), 0);
            assert_ne!(DeleteDC(dc), 0);
            assert_eq!(mid, paint.background.colorref());
            assert_eq!(corner, 0);
        }
    }
}

#[test]
fn sharp_controls_fill_corners_at_all_scales() {
    let theme = Appearance {
        radius: 0,
        ..Default::default()
    }
    .resolve(Default::default())
    .unwrap();
    let paint = theme.paint(true, State::Normal);
    let geo = theme.geometry(Control::Button);
    assert_eq!(geo.d2d_radius(), 0.0);
    for dpi in [96, 120, 144, 192] {
        let w = px(112, dpi);
        let h = px(geo.height, dpi);
        let d = geo.gdi_ellipse(dpi);
        assert_eq!(d, 0);
        // SAFETY: private DC and brush, original GDI objects restored before deletion.
        unsafe {
            let dc = CreateCompatibleDC(std::ptr::null_mut());
            assert!(!dc.is_null());
            let bitmap = CreateBitmap(w, h, 1, 32, std::ptr::null());
            assert!(!bitmap.is_null());
            let old_bmp = SelectObject(dc, bitmap);
            assert!(!old_bmp.is_null());
            let brush = CreateSolidBrush(paint.background.colorref());
            assert!(!brush.is_null());
            let old_brush = SelectObject(dc, brush);
            assert!(!old_brush.is_null());
            assert_ne!(PatBlt(dc, 0, 0, w, h, BLACKNESS), 0);
            assert_ne!(RoundRect(dc, 0, 0, w, h, d, d), 0);
            // Default DC pen draws the 1px outer frame at (0, 0), so (1, 1) checks the corner fill.
            let corner_fill = GetPixel(dc, 1, 1);
            assert!(!SelectObject(dc, old_brush).is_null());
            assert!(!SelectObject(dc, old_bmp).is_null());
            assert_ne!(DeleteObject(brush), 0);
            assert_ne!(DeleteObject(bitmap), 0);
            assert_ne!(DeleteDC(dc), 0);
            assert_eq!(corner_fill, paint.background.colorref());
        }
    }
}
