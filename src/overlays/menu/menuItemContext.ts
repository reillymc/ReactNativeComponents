import { createContext } from "react";

export type MenuSelectionMode = "single" | "multiple";

export interface MenuItemContextValue {
    active: boolean;
    id?: string;
    selectionMode: MenuSelectionMode;
    onDismiss?: () => void;
}

export const MenuItemContext = createContext<MenuItemContextValue>({
    active: false,
    selectionMode: "single",
});
