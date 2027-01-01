use wskit_design::{CAPTION, ShortStatus, px};

#[test]
fn short_status_golden_captions_and_dpi() {
    for (state, caption) in [
        (ShortStatus::Info, "Панель сверху"),
        (ShortStatus::Busy, "… Проверяем"),
        (ShortStatus::Success, "✓ Готово"),
        (ShortStatus::Error, "! Ошибка"),
    ] {
        let message = caption.strip_prefix(state.marker()).unwrap().trim_start();
        assert_eq!(state.caption(message), caption);
        assert!(state.caption("").is_empty());
        let g = state.geometry();
        assert_eq!((g.inset, g.radius, CAPTION), (4, 0, 12));
        assert_eq!(
            [96, 120, 144, 192].map(|dpi| px(g.height, dpi)),
            [22, 28, 33, 44]
        );
    }
}
