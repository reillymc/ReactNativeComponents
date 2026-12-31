import { type ReactNode, useEffect, useRef, useState } from "react";
import {
    Modal,
    Platform,
    Pressable,
    type StyleProp,
    StyleSheet,
    useWindowDimensions,
    View,
    type ViewInstance,
    type ViewStyle,
} from "react-native";
import type { DeepPartial } from "@reillymc/es-utils";

import { useKey } from "../../hooks";
import { useComponent } from "../../internal";
import {
    getMenuChildEntries,
    type MenuChildEntry,
    MenuList,
    type MenuSelectionMode,
    type MenuTheme,
} from "../menu";
import type { MenuButtonTheme } from "./MenuButton.theme";
import { MenuButtonItem } from "./MenuButtonItem";

export interface MenuButtonProps {
    trigger: ReactNode;
    children?: ReactNode;
    accessibilityLabel?: string;
    menuWidth?: number;
    disabled?: boolean;
    style?: StyleProp<ViewStyle>;
    selectionMode?: MenuSelectionMode;
    theme?: DeepPartial<MenuButtonTheme>;
}

type MenuPosition = {
    x: number;
    y: number;
    width: number;
};

type MenuButtonOverlayProps = {
    entries: ReadonlyArray<MenuChildEntry>;
    accessibilityLabel?: string;
    menuWidth: number;
    menuTheme: MenuTheme;
    screenHeight: number;
    screenWidth: number;
    position: MenuPosition;
    selectionMode: MenuSelectionMode;
    onDismiss: () => void;
};

const MIN_MENU_HEIGHT = 160;

const MenuButtonOverlay = ({
    entries,
    accessibilityLabel,
    menuWidth,
    menuTheme,
    screenHeight,
    screenWidth,
    position,
    selectionMode,
    onDismiss,
}: MenuButtonOverlayProps) => {
    useKey("Escape", onDismiss);

    const selectedIndex = entries.findIndex(
        (entry) => entry.kind === "item" && entry.selected === true,
    );
    const initialScrollIndex =
        selectionMode === "single" && selectedIndex >= 0
            ? selectedIndex
            : undefined;
    const requestedMaxHeight = menuTheme.maxHeight;
    const availableHeight =
        Number.isFinite(screenHeight) && screenHeight > 0 && position.y > 0
            ? screenHeight - position.y - 24
            : requestedMaxHeight;
    const maxHeight = Math.max(
        MIN_MENU_HEIGHT,
        Math.min(requestedMaxHeight, availableHeight),
    );
    const left =
        position.x + menuWidth > screenWidth
            ? position.x - menuWidth + position.width
            : position.x;

    return (
        <View style={styles.modalOverlay}>
            <MenuList
                entries={entries}
                onDismiss={onDismiss}
                selectionMode={selectionMode}
                accessibilityLabel={accessibilityLabel}
                autoFocus
                initialScrollIndex={initialScrollIndex}
                menuTheme={{ ...menuTheme, maxHeight }}
                style={[
                    styles.menu,
                    {
                        top: position.y + 8,
                        left,
                        width: menuWidth,
                    },
                ]}
            />
            <Pressable
                accessible={false}
                onPress={onDismiss}
                style={styles.backdrop}
                tabIndex={-1}
            />
        </View>
    );
};

/**
 * Button-triggered menu for actions and single- or multi-select choices. Pass
 * `MenuButtonItem` and `Divider` children directly (arrays and fragments are
 * supported; wrapper components around items are not parsed).
 */
export const MenuButton = ({
    trigger,
    children,
    accessibilityLabel,
    menuWidth = 280,
    disabled,
    style,
    selectionMode = "single",
    theme: themeOverrides,
}: MenuButtonProps) => {
    const { theme } = useComponent("menuButton", { themeOverrides });
    const triggerRef = useRef<ViewInstance>(null);
    const [visible, setVisible] = useState(false);
    const [position, setPosition] = useState<MenuPosition>({
        x: 0,
        y: 0,
        width: 0,
    });
    const { width: screenWidth, height: screenHeight } = useWindowDimensions();
    const webTriggerProps =
        Platform.OS === "web" ? { "aria-haspopup": "menu" as const } : {};
    const entries = getMenuChildEntries(
        children,
        (element) => element.type === MenuButtonItem,
    );

    useEffect(() => {
        const trigger = triggerRef.current;
        if (!(visible && trigger)) return;

        trigger.measure((_x, _y, width, height, pageX, pageY) => {
            setPosition({
                x: pageX,
                y: pageY + height,
                width,
            });
        });
    }, [visible]);

    return (
        <View style={style}>
            <Pressable
                {...webTriggerProps}
                accessibilityLabel={accessibilityLabel}
                aria-expanded={visible}
                disabled={disabled}
                onPress={() => setVisible(true)}
                role="button"
            >
                <View ref={triggerRef} collapsable={false}>
                    {trigger}
                </View>
            </Pressable>
            {visible ? (
                <Modal
                    transparent
                    visible
                    onRequestClose={() => setVisible(false)}
                >
                    <MenuButtonOverlay
                        entries={entries}
                        accessibilityLabel={accessibilityLabel}
                        menuWidth={menuWidth}
                        menuTheme={theme.menu}
                        position={position}
                        screenHeight={screenHeight}
                        screenWidth={screenWidth}
                        selectionMode={selectionMode}
                        onDismiss={() => setVisible(false)}
                    />
                </Modal>
            ) : null}
        </View>
    );
};

MenuButton.displayName = "MenuButton";

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        justifyContent: "flex-start",
        alignItems: "flex-start",
    },
    menu: {
        position: "absolute",
        zIndex: 1,
    },
    backdrop: {
        position: "absolute",
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        zIndex: 0,
    },
});
