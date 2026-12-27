import { useEffect, useState } from "react";

import {
    getInitialMenuIndex,
    getMenuItemId,
    getNextMenuIndex,
    type MenuKeyboardNavigationOptions,
    type MenuKeyboardNavigationResult,
} from "./menuNavigation";

const shouldIgnoreEvent = (event: KeyboardEvent) =>
    event.defaultPrevented ||
    event.isComposing ||
    event.ctrlKey ||
    event.altKey ||
    event.metaKey;

export const useMenuKeyboardNavigation = ({
    menuRef,
    menuId,
    entries,
    initialIndex,
    autoFocus = false,
}: MenuKeyboardNavigationOptions): MenuKeyboardNavigationResult => {
    const [initialActiveIndex] = useState<number | undefined>(() =>
        autoFocus ? getInitialMenuIndex(entries, initialIndex) : initialIndex,
    );
    const [activeIndex, setActiveIndex] = useState<number | undefined>(
        initialActiveIndex,
    );

    useEffect(() => {
        if (!autoFocus || typeof document === "undefined") return;

        const node = menuRef.current as unknown as HTMLElement | null;
        if (!node) return;

        const frame = requestAnimationFrame(() => {
            if (initialActiveIndex === undefined) {
                node.focus();
                return;
            }

            document
                .getElementById(getMenuItemId(menuId, initialActiveIndex))
                ?.focus();
        });

        return () => cancelAnimationFrame(frame);
    }, [autoFocus, initialActiveIndex, menuId, menuRef]);

    useEffect(() => {
        const node = menuRef.current as unknown as HTMLElement | null;
        if (!node || typeof document === "undefined") return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (shouldIgnoreEvent(event)) return;

            const nextIndex = getNextMenuIndex(entries, activeIndex, event.key);
            if (nextIndex === undefined) return;

            event.preventDefault();
            setActiveIndex(nextIndex);

            document.getElementById(getMenuItemId(menuId, nextIndex))?.focus();
        };

        node.addEventListener("keydown", handleKeyDown);

        return () => node.removeEventListener("keydown", handleKeyDown);
    }, [entries, activeIndex, menuId, menuRef]);

    return { activeIndex };
};
