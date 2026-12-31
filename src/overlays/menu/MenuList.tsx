import { type RefObject, useId, useRef } from "react";
import {
    type LayoutChangeEvent,
    type StyleProp,
    View,
    type ViewInstance,
    type ViewStyle,
} from "react-native";
import type { DeepPartial } from "@reillymc/es-utils";

import { Menu, type MenuTheme } from "./Menu";
import { getMenuNavigationEntries, type MenuChildEntry } from "./menuChildren";
import { MenuItemContext, type MenuSelectionMode } from "./menuItemContext";
import { getMenuItemId } from "./menuNavigation";
import { useMenuKeyboardNavigation } from "./useMenuKeyboardNavigation";

export type MenuListProps = {
    entries: ReadonlyArray<MenuChildEntry>;
    onDismiss: () => void;
    selectionMode?: MenuSelectionMode;
    menuRef?: RefObject<ViewInstance | null>;
    accessibilityLabel?: string;
    autoFocus?: boolean;
    initialIndex?: number;
    menuTheme?: DeepPartial<MenuTheme>;
    style?: StyleProp<ViewStyle>;
    onLayout?: (event: LayoutChangeEvent) => void;
};

export const MenuList = ({
    entries,
    onDismiss,
    selectionMode = "single",
    menuRef,
    accessibilityLabel,
    autoFocus = false,
    initialIndex,
    menuTheme,
    style,
    onLayout,
}: MenuListProps) => {
    const menuId = useId();
    const internalRef = useRef<ViewInstance>(null);
    const resolvedRef = menuRef ?? internalRef;
    const { activeIndex } = useMenuKeyboardNavigation({
        menuRef: resolvedRef,
        menuId,
        entries: getMenuNavigationEntries(entries),
        initialIndex,
        autoFocus,
    });

    return (
        <View
            ref={resolvedRef}
            role="menu"
            tabIndex={-1}
            accessibilityLabel={accessibilityLabel}
            style={style}
            onLayout={onLayout}
        >
            <Menu
                data={entries}
                activeIndex={activeIndex}
                initialNumToRender={entries.length}
                theme={menuTheme}
                keyExtractor={(entry) => entry.key}
                renderItem={({ item, index }) => {
                    if (item.kind === "separator") {
                        return item.element;
                    }

                    return (
                        <MenuItemContext.Provider
                            key={item.key}
                            value={{
                                active: index === activeIndex,
                                id: getMenuItemId(menuId, index),
                                onDismiss,
                                selectionMode,
                            }}
                        >
                            {item.element}
                        </MenuItemContext.Provider>
                    );
                }}
            />
        </View>
    );
};
