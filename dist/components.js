import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useId, useRef, } from "react";
import { attributes, overrideVars, system } from "./theme.js";
export function ThemeRoot({ theme, children, }) {
    const style = overrideVars(theme);
    return (_jsx("div", { ...attributes(theme), style: style, className: "ws-root", children: children }));
}
export function Button({ variant = "secondary", size = "normal", busy = false, children, disabled, type = "button", ...props }) {
    return (_jsxs("button", { ...props, type: type, className: "ws-button", "data-variant": variant, "data-size": size, "aria-busy": busy || undefined, disabled: disabled || busy, children: [busy && _jsx("span", { className: "ws-spinner", "aria-hidden": "true" }), children] }));
}
export function IconButton({ label, children, ...rest }) {
    return (_jsx("button", { type: "button", ...rest, className: "ws-button ws-icon", "aria-label": label, children: children }));
}
export function TextField(props) {
    return _jsx("input", { ...props, className: "ws-field" });
}
export function Select({ children, ...props }) {
    return (_jsx("span", { className: "ws-select", children: _jsx("select", { ...props, className: "ws-field", children: children }) }));
}
export function Toggle(props) {
    return (_jsx("input", { ...props, type: "checkbox", className: "ws-toggle", role: "switch" }));
}
export function SettingsSection({ title, children, }) {
    const id = useId();
    return (_jsxs("section", { className: "ws-section", "aria-labelledby": id, children: [_jsx("h2", { id: id, children: title }), _jsx("div", { className: "ws-group", children: children })] }));
}
export function SettingsRow({ label, hint, htmlFor, children, stack = false, }) {
    return (_jsxs("div", { className: "ws-row", "data-stack": stack || undefined, children: [_jsxs("div", { className: "ws-label", children: [htmlFor ? (_jsx("label", { htmlFor: htmlFor, children: label })) : (_jsx("span", { children: label })), hint && _jsx("small", { children: hint })] }), _jsx("div", { className: "ws-value", children: children })] }));
}
export function Toolbar({ children, label }) {
    return (_jsx("div", { className: "ws-toolbar", role: "group", "aria-label": label, children: children }));
}
export function Sidebar({ children, label }) {
    return (_jsx("nav", { className: "ws-sidebar", "aria-label": label, children: children }));
}
/** Announce a localized message without moving focus. Never rely on the marker alone. */
export function ShortStatus({ state = "info", message, }) {
    const marker = system.statusMarkers[state];
    return (_jsxs("div", { role: "status", "aria-atomic": "true", className: "ws-short-status", "data-state": state, children: [marker && message && _jsxs("span", { "aria-hidden": "true", children: [marker, " "] }), message] }));
}
export function ApplicationRow({ name, selected, onSelect, icon, }) {
    return (_jsxs("button", { className: "ws-nav-item", type: "button", "aria-pressed": selected, onClick: onSelect, children: [icon && _jsx("span", { "aria-hidden": "true", children: icon }), _jsx("span", { children: name }), selected && _jsx("span", { "aria-hidden": "true", children: "\u2713" })] }));
}
export function NavItem({ children, current = false, onClick, }) {
    return (_jsx("button", { className: "ws-nav-item", type: "button", "aria-current": current ? "page" : undefined, onClick: onClick, children: children }));
}
export function Segmented({ value, items, onChange, label, }) {
    const name = useId();
    return (_jsx("div", { className: "ws-segment", role: "radiogroup", "aria-label": label, children: items.map((o) => (_jsxs("label", { children: [_jsx("input", { type: "radio", name: name, value: o.id, checked: value === o.id, onChange: () => onChange(o.id) }), _jsx("span", { children: o.label })] }, o.id))) }));
}
export function Dialog({ open, title, onClose, children, }) {
    const ref = useRef(null), id = useId();
    useEffect(() => {
        const el = ref.current;
        if (open && !el.open)
            el.showModal();
        if (!open && el.open)
            el.close();
    }, [open]);
    return (_jsxs("dialog", { ref: ref, className: "ws-dialog", "aria-labelledby": id, onCancel: (e) => {
            e.preventDefault();
            onClose();
        }, onClose: () => {
            if (open)
                onClose();
        }, children: [_jsx("h2", { id: id, children: title }), children] }));
}
export function DataTable({ label, columns, rows, empty, }) {
    return (_jsx("div", { className: "ws-table-wrap", role: "region", "aria-label": label, tabIndex: 0, children: _jsxs("table", { className: "ws-table", "aria-label": label, children: [_jsx("thead", { children: _jsx("tr", { children: columns.map((c) => (_jsx("th", { scope: "col", children: c }, c))) }) }), _jsx("tbody", { children: rows.length ? (rows.map((r) => (_jsx("tr", { children: r.cells.map((c, i) => (_jsx("td", { children: c }, i))) }, r.id)))) : (_jsx("tr", { children: _jsx("td", { colSpan: columns.length, children: empty }) })) })] }) }));
}
export function DisclosureMenu({ label, items, }) {
    const ref = useRef(null);
    useEffect(() => {
        const close = (e) => {
            if (!ref.current?.contains(e.target))
                ref.current?.removeAttribute("open");
        };
        document.addEventListener("pointerdown", close);
        document.addEventListener("focusin", close);
        return () => {
            document.removeEventListener("pointerdown", close);
            document.removeEventListener("focusin", close);
        };
    }, []);
    return (_jsxs("details", { ref: ref, className: "ws-menu", onKeyDown: (e) => {
            if (e.key === "Escape") {
                e.currentTarget.open = false;
                e.currentTarget.querySelector("summary")?.focus();
            }
        }, children: [_jsxs("summary", { className: "ws-button", children: [label, " ", _jsx("span", { "aria-hidden": "true", children: "\u2304" })] }), _jsx("div", { children: items.map((i) => (_jsx("button", { type: "button", onClick: () => {
                        ref.current.open = false;
                        ref.current?.querySelector("summary")?.focus();
                        i.action();
                    }, children: i.label }, i.label))) })] }));
}
