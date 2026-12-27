import {
    getInitialMenuIndex,
    type MenuKeyboardNavigationOptions,
    type MenuKeyboardNavigationResult,
} from "./menuNavigation";

export const useMenuKeyboardNavigation = ({
    entries,
    initialIndex,
    autoFocus = false,
}: MenuKeyboardNavigationOptions): MenuKeyboardNavigationResult => ({
    activeIndex: autoFocus
        ? getInitialMenuIndex(entries, initialIndex)
        : initialIndex,
});
