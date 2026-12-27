import { useContext } from "react";

import type { IconComponentProps } from "../../icons/IconComponentProps";
import { MenuItem, MenuItemContext, type MenuItemProps } from "../menu";

/**
 * Semantic item child for `ContextMenu`. Pass directly as a child (or inside
 * an array/fragment).
 */
export interface ContextMenuItemProps
    extends Omit<
        MenuItemProps,
        "highlighted" | "id" | "role" | "tabIndex" | "onPress"
    > {
    onPress?: () => void;
}

export const ContextMenuItem = <G extends string>({
    label,
    accessibilityLabel,
    onPress,
    ...props
}: ContextMenuItemProps & Partial<IconComponentProps<G>>) => {
    const context = useContext(MenuItemContext);

    return (
        <MenuItem
            {...props}
            id={context.id}
            label={label}
            accessibilityLabel={accessibilityLabel ?? label}
            highlighted={context.active}
            role="menuitem"
            tabIndex={-1}
            onPress={() => {
                context.onDismiss?.();
                onPress?.();
            }}
        />
    );
};

ContextMenuItem.displayName = "ContextMenuItem";
