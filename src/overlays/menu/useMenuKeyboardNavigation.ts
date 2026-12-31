import type {
    MenuKeyboardNavigationOptions,
    MenuKeyboardNavigationResult,
} from "./menuNavigation";

export const useMenuKeyboardNavigation = (
    _options: MenuKeyboardNavigationOptions,
): MenuKeyboardNavigationResult => ({ activeIndex: undefined });
