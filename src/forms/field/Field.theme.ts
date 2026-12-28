import type { ColorValue, TextStyle } from "react-native";

import type { StatusTheme } from "../../feedback/status/Status.theme";
import type { SizeVariant } from "../../theme/size";
import type { ThemeFactory } from "../../theme/theme";

export type InputVariant = SizeVariant;

export type FieldStatusTheme = StatusTheme & {
    inset: number;
};

export type FieldTheme = {
    surface: {
        backgroundColor: ColorValue;
        borderColor: ColorValue;
        borderWidth: number;
        borderRadius: number;
        minHeight: Record<InputVariant, number>;
        padding: number;
        errorBorderColor: ColorValue;
    };
    text: {
        fontSize: TextStyle["fontSize"];
        fontFamily: TextStyle["fontFamily"];
        fontWeight: TextStyle["fontWeight"];
        color: ColorValue;
        placeholderColor: ColorValue;
    };
    icon: {
        color: ColorValue;
        size: number;
    };
    label: {
        gap: number;
    };
    status: FieldStatusTheme;
    required: {
        color: ColorValue;
    };
};

export const defaultFieldTheme: ThemeFactory<"field"> = ({
    palette,
    theme,
}) => {
    const { border, color, font, spacing } = palette;

    return {
        surface: {
            backgroundColor: color.inset,
            borderColor: "transparent",
            borderWidth: border.width.thin,
            borderRadius: border.radius.regular,
            minHeight: {
                regular: 48,
                compact: 36,
            },
            padding: spacing.small,
            errorBorderColor: color.destructive,
        },
        text: {
            fontSize: font.size.regular,
            fontFamily: font.family.sans,
            fontWeight: "400",
            color: color.insetForeground,
            placeholderColor: color.mutedForeground,
        },
        icon: {
            color: color.insetForeground,
            size: font.size.xLarge,
        },
        label: {
            gap: spacing.tiny,
        },
        status: {
            ...theme.status,
            inset: spacing.small,
        },
        required: {
            color: color.primary,
        },
    };
};
