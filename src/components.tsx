import {
  useEffect,
  useId,
  useRef,
  type CSSProperties,
  type ReactNode,
  type ComponentPropsWithoutRef,
} from "react";
import { attributes, overrideVars, system, type Appearance } from "./theme.js";
type Children = { children: ReactNode };
type Named = Children & { label: string };
export function ThemeRoot({
  theme,
  children,
}: { theme: Appearance } & Children) {
  const style = overrideVars(theme) as CSSProperties | undefined;
  return (
    <div {...attributes(theme)} style={style} className="ws-root">
      {children}
    </div>
  );
}
export function Button({
  variant = "secondary",
  size = "normal",
  busy = false,
  children,
  disabled,
  type = "button",
  ...props
}: Omit<ComponentPropsWithoutRef<"button">, "className" | "style"> & {
  variant?: "primary" | "secondary" | "danger" | "ghost";
  size?: "normal" | "small" | "large";
  busy?: boolean;
}) {
  return (
    <button
      {...props}
      type={type}
      className="ws-button"
      data-variant={variant}
      data-size={size}
      aria-busy={busy || undefined}
      disabled={disabled || busy}
    >
      {busy && <span className="ws-spinner" aria-hidden="true" />}
      {children}
    </button>
  );
}
export function IconButton({
  label,
  children,
  ...rest
}: Omit<ComponentPropsWithoutRef<"button">, "className" | "style"> & Named) {
  return (
    <button
      type="button"
      {...rest}
      className="ws-button ws-icon"
      aria-label={label}
    >
      {children}
    </button>
  );
}
export function TextField(
  props: Omit<
    ComponentPropsWithoutRef<"input">,
    "className" | "style" | "size"
  >,
) {
  return <input {...props} className="ws-field" />;
}
export function Select({
  children,
  ...props
}: Omit<
  ComponentPropsWithoutRef<"select">,
  "className" | "style" | "size" | "multiple"
>) {
  return (
    <span className="ws-select">
      <select {...props} className="ws-field">
        {children}
      </select>
    </span>
  );
}
export function Toggle(
  props: Omit<
    ComponentPropsWithoutRef<"input">,
    "className" | "style" | "type" | "size" | "role"
  >,
) {
  return (
    <input {...props} type="checkbox" className="ws-toggle" role="switch" />
  );
}
export function SettingsSection({
  title,
  children,
}: Children & { title: string }) {
  const id = useId();
  return (
    <section className="ws-section" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <div className="ws-group">{children}</div>
    </section>
  );
}
export function SettingsRow({
  label,
  hint,
  htmlFor,
  children,
  stack = false,
}: Named & { htmlFor?: string; hint?: string; stack?: boolean }) {
  return (
    <div className="ws-row" data-stack={stack || undefined}>
      <div className="ws-label">
        {htmlFor ? (
          <label htmlFor={htmlFor}>{label}</label>
        ) : (
          <span>{label}</span>
        )}
        {hint && <small>{hint}</small>}
      </div>
      <div className="ws-value">{children}</div>
    </div>
  );
}
export function Toolbar({ children, label }: Named) {
  return (
    <div className="ws-toolbar" role="group" aria-label={label}>
      {children}
    </div>
  );
}
export function Sidebar({ children, label }: Named) {
  return (
    <nav className="ws-sidebar" aria-label={label}>
      {children}
    </nav>
  );
}
/** Announce a localized message without moving focus. Never rely on the marker alone. */
export function ShortStatus({
  state = "info",
  message,
}: {
  state?: keyof typeof system.statusMarkers;
  message: string;
}) {
  const marker = system.statusMarkers[state];
  return (
    <div
      role="status"
      aria-atomic="true"
      className="ws-short-status"
      data-state={state}
    >
      {marker && message && <span aria-hidden="true">{marker} </span>}
      {message}
    </div>
  );
}
export function ApplicationRow({
  name,
  selected,
  onSelect,
  icon,
}: {
  name: string;
  selected: boolean;
  onSelect: () => void;
  icon?: ReactNode;
}) {
  return (
    <button
      className="ws-nav-item"
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
    >
      {icon && <span aria-hidden="true">{icon}</span>}
      <span>{name}</span>
      {selected && <span aria-hidden="true">✓</span>}
    </button>
  );
}
export function NavItem({
  children,
  current = false,
  onClick,
}: { current?: boolean; onClick: () => void } & Children) {
  return (
    <button
      className="ws-nav-item"
      type="button"
      aria-current={current ? "page" : undefined}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
export function Segmented<T extends string>({
  value,
  items,
  onChange,
  label,
}: {
  value: T;
  items: readonly { id: T; label: string }[];
  onChange: (id: T) => void;
  label: string;
}) {
  const name = useId();
  return (
    <div className="ws-segment" role="radiogroup" aria-label={label}>
      {items.map((o) => (
        <label key={o.id}>
          <input
            type="radio"
            name={name}
            value={o.id}
            checked={value === o.id}
            onChange={() => onChange(o.id)}
          />
          <span>{o.label}</span>
        </label>
      ))}
    </div>
  );
}
export function Dialog({
  open,
  title,
  onClose,
  children,
}: { open: boolean; title: string; onClose: () => void } & Children) {
  const ref = useRef<HTMLDialogElement>(null),
    id = useId();
  useEffect(() => {
    const el = ref.current!;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      className="ws-dialog"
      aria-labelledby={id}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={() => {
        if (open) onClose();
      }}
    >
      <h2 id={id}>{title}</h2>
      {children}
    </dialog>
  );
}
export function DataTable({
  label,
  columns,
  rows,
  empty,
}: {
  label: string;
  columns: readonly string[];
  rows: readonly { id: string; cells: ReactNode[] }[];
  empty: string;
}) {
  return (
    <div
      className="ws-table-wrap"
      role="region"
      aria-label={label}
      tabIndex={0}
    >
      <table className="ws-table" aria-label={label}>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c} scope="col">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length ? (
            rows.map((r) => (
              <tr key={r.id}>
                {r.cells.map((c, i) => (
                  <td key={i}>{c}</td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length}>{empty}</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
export function DisclosureMenu({
  label,
  items,
}: {
  label: string;
  items: readonly { label: string; action: () => void }[];
}) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = (e: Event) => {
      if (!ref.current?.contains(e.target as Node))
        ref.current?.removeAttribute("open");
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
    };
  }, []);
  return (
    <details
      ref={ref}
      className="ws-menu"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.currentTarget.open = false;
          e.currentTarget.querySelector("summary")?.focus();
        }
      }}
    >
      <summary className="ws-button">
        {label} <span aria-hidden="true">⌄</span>
      </summary>
      <div>
        {items.map((i) => (
          <button
            type="button"
            key={i.label}
            onClick={() => {
              ref.current!.open = false;
              ref.current?.querySelector("summary")?.focus();
              i.action();
            }}
          >
            {i.label}
          </button>
        ))}
      </div>
    </details>
  );
}
