import type { FC } from "react";
import {
    type ColorValue,
    type StyleProp,
    View,
    type ViewStyle,
} from "react-native";
import type { DeepPartial } from "@reillymc/es-utils";

import { defineStyles, type PropFilter, useComponent } from "../../internal";

export type DividerOrientation = "horizontal" | "vertical";

export interface DividerTheme {
    color: ColorValue;
    thickness: number;
}

/**
 * Themed horizontal/vertical separator.
 */
export interface DividerProps {
    orientation?: DividerOrientation;
    style?: StyleProp<ViewStyle>;
    theme?: DeepPartial<DividerTheme>;
}

export const Divider: FC<DividerProps> = ({
    orientation = "horizontal",
    style,
    theme: themeOverrides,
}) => {
    const { styles } = useComponent("divider", {
        themeOverrides,
        props: { orientation },
        createStyles,
    });

    return <View role="separator" style={[styles.divider, style]} />;
};

Divider.displayName = "Divider";

const createStyles = defineStyles(
    (theme: DividerTheme, props: PropFilter<DividerProps, "orientation">) => ({
        divider: {
            alignSelf: "stretch",
            backgroundColor: theme.color,
            ...(props.orientation === "vertical"
                ? { width: theme.thickness }
                : { height: theme.thickness }),
        },
    }),
);
