import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
    type DimensionValue,
    type LayoutChangeEvent,
    StyleSheet,
    useWindowDimensions,
    View,
    type ViewInstance,
    type ViewStyle,
} from "react-native";

import { getMenuChildEntries, type MenuChildEntry, MenuList } from "../menu";
import type { ContextMenuPosition, ContextMenuProps } from "./ContextMenu";
import { ContextMenuItem } from "./ContextMenuItem";
import { useContextMenuTrigger } from "./useContextMenuTrigger.web";

const FIXED_POSITION = "fixed" as ViewStyle["position"];
const MAX_CONTENT_WIDTH = "max-content" as DimensionValue;
const VIEWPORT_MARGIN = 8;

type MenuSize = {
    width: number;
    height: number;
};

type ContextMenuOverlayProps = {
    position: ContextMenuPosition;
    entries: ReadonlyArray<MenuChildEntry>;
    onDismiss: (restoreFocus?: boolean) => void;
};

const ContextMenuOverlay = ({
    position,
    entries,
    onDismiss,
}: ContextMenuOverlayProps) => {
    const [size, setSize] = useState<MenuSize>();
    const menuRef = useRef<ViewInstance>(null);
    const { width: viewportWidth, height: viewportHeight } =
        useWindowDimensions();

    const onLayout = (event: LayoutChangeEvent) => {
        const { width, height } = event.nativeEvent.layout;

        setSize((previous) =>
            previous?.width === width && previous.height === height
                ? previous
                : { width, height },
        );
    };

    useEffect(() => {
        const node = menuRef.current as HTMLElement | null;
        if (!node) return;

        const isInsideMenu = (target: EventTarget | null) =>
            !!target && target instanceof Node && node.contains(target);

        const handleMouseDown = (event: MouseEvent) => {
            if (!isInsideMenu(event.target)) onDismiss(false);
        };

        const handleScroll = (event: Event) => {
            if (!isInsideMenu(event.target)) onDismiss(false);
        };

        const handleResize = () => onDismiss(false);

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape" || event.key === "Tab") {
                onDismiss(true);
            }
        };

        document.addEventListener("mousedown", handleMouseDown, true);
        window.addEventListener("scroll", handleScroll, true);
        window.addEventListener("resize", handleResize);
        document.addEventListener("keydown", handleKeyDown, true);

        return () => {
            document.removeEventListener("mousedown", handleMouseDown, true);
            window.removeEventListener("scroll", handleScroll, true);
            window.removeEventListener("resize", handleResize);
            document.removeEventListener("keydown", handleKeyDown, true);
        };
    }, [onDismiss]);

    if (typeof document === "undefined") return null;

    const width = size?.width ?? 0;
    const height = size?.height ?? 0;
    const maxLeft = Math.max(
        VIEWPORT_MARGIN,
        viewportWidth - width - VIEWPORT_MARGIN,
    );
    const maxTop = Math.max(
        VIEWPORT_MARGIN,
        viewportHeight - height - VIEWPORT_MARGIN,
    );
    const left =
        position.x + width + VIEWPORT_MARGIN > viewportWidth
            ? Math.max(VIEWPORT_MARGIN, position.x - width)
            : position.x;
    const top =
        position.y + height + VIEWPORT_MARGIN > viewportHeight
            ? Math.max(VIEWPORT_MARGIN, position.y - height)
            : position.y;

    return createPortal(
        <MenuList
            entries={entries}
            menuRef={menuRef}
            onDismiss={() => onDismiss(true)}
            autoFocus
            onLayout={onLayout}
            style={[
                styles.container,
                { maxWidth: viewportWidth - VIEWPORT_MARGIN * 2 },
                size
                    ? {
                          left: Math.min(
                              Math.max(VIEWPORT_MARGIN, left),
                              maxLeft,
                          ),
                          top: Math.min(Math.max(VIEWPORT_MARGIN, top), maxTop),
                      }
                    : styles.hidden,
            ]}
        />,
        document.body,
    );
};

export const ContextMenu = ({
    trigger,
    children,
    style,
    tabIndex,
}: ContextMenuProps) => {
    const entries = getMenuChildEntries(
        children,
        (element) => element.type === ContextMenuItem,
    );
    const hasItems = entries.some((entry) => entry.kind === "item");
    const { rootProps, position, dismiss } = useContextMenuTrigger({
        hasActions: hasItems,
        tabIndex,
    });

    return (
        <>
            <View {...rootProps} style={style}>
                {trigger}
            </View>
            {position ? (
                <ContextMenuOverlay
                    position={position}
                    entries={entries}
                    onDismiss={dismiss}
                />
            ) : null}
        </>
    );
};

const styles = StyleSheet.create({
    container: {
        position: FIXED_POSITION,
        zIndex: 9999,
        width: MAX_CONTENT_WIDTH,
    },
    hidden: {
        position: FIXED_POSITION,
        zIndex: 9999,
        opacity: 0,
        pointerEvents: "none",
    },
});
