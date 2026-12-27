import type { ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";

export type ContextMenuPosition = {
    x: number;
    y: number;
};

/**
 * Context-triggered menu on web. Pass `trigger` and direct `ContextMenuItem`/
 * `Divider` children; on native only the trigger is rendered. Arrays and
 * fragments are supported.
 */
export interface ContextMenuProps {
    trigger: ReactNode;
    children?: ReactNode;
    style?: StyleProp<ViewStyle>;
    /**
     * Tab index for the trigger wrapper. Set to `0` when
     * the wrapper itself should be keyboard focusable.
     */
    tabIndex?: 0 | -1;
}

export const ContextMenu = ({ trigger }: ContextMenuProps) => trigger;
