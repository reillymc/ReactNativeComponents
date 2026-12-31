import type { RefObject } from "react";
import type { ViewInstance } from "react-native";

export type MenuNavigationEntry = {
    disabled?: boolean;
    separator?: boolean;
};

export type MenuKeyboardNavigationOptions = {
    menuRef: RefObject<ViewInstance | null>;
    menuId: string;
    entries: ReadonlyArray<MenuNavigationEntry>;
    initialIndex?: number;
    autoFocus?: boolean;
};

export type MenuKeyboardNavigationResult = {
    activeIndex: number | undefined;
};

export const getMenuItemId = (menuId: string, index: number) =>
    `${menuId}-item-${index}`;

export const getEnabledMenuIndices = (
    entries: ReadonlyArray<MenuNavigationEntry>,
) => {
    const indices: Array<number> = [];

    entries.forEach((entry, index) => {
        if (!(entry.separator || entry.disabled)) {
            indices.push(index);
        }
    });

    return indices;
};

export const getNextMenuIndex = (
    entries: ReadonlyArray<MenuNavigationEntry>,
    currentIndex: number | undefined,
    key: string,
    initialIndex?: number,
): number | undefined => {
    const enabledIndices = getEnabledMenuIndices(entries);
    const firstIndex = enabledIndices[0];
    if (firstIndex === undefined) return undefined;

    const lastIndex = enabledIndices[enabledIndices.length - 1] ?? firstIndex;
    const currentPosition =
        currentIndex === undefined ? -1 : enabledIndices.indexOf(currentIndex);
    const initialTargetIndex =
        initialIndex !== undefined && enabledIndices.includes(initialIndex)
            ? initialIndex
            : undefined;

    switch (key) {
        case "ArrowDown":
            if (currentPosition < 0) return initialTargetIndex ?? firstIndex;
            return (
                enabledIndices[(currentPosition + 1) % enabledIndices.length] ??
                firstIndex
            );
        case "ArrowUp":
            if (currentPosition < 0) return initialTargetIndex ?? lastIndex;
            return (
                enabledIndices[
                    (currentPosition - 1 + enabledIndices.length) %
                        enabledIndices.length
                ] ?? lastIndex
            );
        case "Home":
            return firstIndex;
        case "End":
            return lastIndex;
        default:
            return undefined;
    }
};
