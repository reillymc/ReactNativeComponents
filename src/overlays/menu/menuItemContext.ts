import { createContext } from "react";

export interface MenuItemContextValue {
    active: boolean;
    id?: string;
    onDismiss?: () => void;
}

export const MenuItemContext = createContext<MenuItemContextValue>({
    active: false,
});
