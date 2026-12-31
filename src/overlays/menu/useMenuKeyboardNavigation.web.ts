import { useEffect, useState } from "react";

import {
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
    const [activeIndex, setActiveIndex] = useState<number | undefined>(
        undefined,
    );

    useEffect(() => {
        if (!autoFocus || typeof document === "undefined") return;

        const node = menuRef.current as unknown as HTMLElement | null;
        if (!node) return;

        const frame = requestAnimationFrame(() => node.focus());

        return () => cancelAnimationFrame(frame);
    }, [autoFocus, menuRef]);

    useEffect(() => {
        const node = menuRef.current as unknown as HTMLElement | null;
        if (!node || typeof document === "undefined") return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (shouldIgnoreEvent(event)) return;

            const nextIndex = getNextMenuIndex(
                entries,
                activeIndex,
                event.key,
                initialIndex,
            );
            if (nextIndex === undefined) return;

            event.preventDefault();
            setActiveIndex(nextIndex);

            document.getElementById(getMenuItemId(menuId, nextIndex))?.focus();
        };

        node.addEventListener("keydown", handleKeyDown);

        return () => node.removeEventListener("keydown", handleKeyDown);
    }, [entries, activeIndex, initialIndex, menuId, menuRef]);

    return { activeIndex };
};
