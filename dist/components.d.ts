import { type ReactNode, type ComponentPropsWithoutRef } from "react";
import { system, type Appearance } from "./theme.js";
type Children = {
    children: ReactNode;
};
type Named = Children & {
    label: string;
};
export declare function ThemeRoot({ theme, children, }: {
    theme: Appearance;
} & Children): import("react").JSX.Element;
export declare function Button({ variant, size, busy, children, disabled, type, ...props }: Omit<ComponentPropsWithoutRef<"button">, "className" | "style"> & {
    variant?: "primary" | "secondary" | "danger" | "ghost";
    size?: "normal" | "small" | "large";
    busy?: boolean;
}): import("react").JSX.Element;
export declare function IconButton({ label, children, ...rest }: Omit<ComponentPropsWithoutRef<"button">, "className" | "style"> & Named): import("react").JSX.Element;
export declare function TextField(props: Omit<ComponentPropsWithoutRef<"input">, "className" | "style" | "size">): import("react").JSX.Element;
export declare function Select({ children, ...props }: Omit<ComponentPropsWithoutRef<"select">, "className" | "style" | "size" | "multiple">): import("react").JSX.Element;
export declare function Toggle(props: Omit<ComponentPropsWithoutRef<"input">, "className" | "style" | "type" | "size" | "role">): import("react").JSX.Element;
export declare function SettingsSection({ title, children, }: Children & {
    title: string;
}): import("react").JSX.Element;
export declare function SettingsRow({ label, hint, htmlFor, children, stack, }: Named & {
    htmlFor?: string;
    hint?: string;
    stack?: boolean;
}): import("react").JSX.Element;
export declare function Toolbar({ children, label }: Named): import("react").JSX.Element;
export declare function Sidebar({ children, label }: Named): import("react").JSX.Element;
/** Announce a localized message without moving focus. Never rely on the marker alone. */
export declare function ShortStatus({ state, message, }: {
    state?: keyof typeof system.statusMarkers;
    message: string;
}): import("react").JSX.Element;
export declare function ApplicationRow({ name, selected, onSelect, icon, }: {
    name: string;
    selected: boolean;
    onSelect: () => void;
    icon?: ReactNode;
}): import("react").JSX.Element;
export declare function NavItem({ children, current, onClick, }: {
    current?: boolean;
    onClick: () => void;
} & Children): import("react").JSX.Element;
export declare function Segmented<T extends string>({ value, items, onChange, label, }: {
    value: T;
    items: readonly {
        id: T;
        label: string;
    }[];
    onChange: (id: T) => void;
    label: string;
}): import("react").JSX.Element;
export declare function Dialog({ open, title, onClose, children, }: {
    open: boolean;
    title: string;
    onClose: () => void;
} & Children): import("react").JSX.Element;
export declare function DataTable({ label, columns, rows, empty, }: {
    label: string;
    columns: readonly string[];
    rows: readonly {
        id: string;
        cells: ReactNode[];
    }[];
    empty: string;
}): import("react").JSX.Element;
export declare function DisclosureMenu({ label, items, }: {
    label: string;
    items: readonly {
        label: string;
        action: () => void;
    }[];
}): import("react").JSX.Element;
export {};
