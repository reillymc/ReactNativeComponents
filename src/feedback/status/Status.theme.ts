import type { ColorValue } from "react-native";

import type { ThemeFactory } from "../../theme/theme";
import type { TextVariant } from "../../typography/text/Text";

export type StatusSize = Extract<TextVariant, "body" | "caption">;

export type StatusTone = "info" | "success" | "warning" | "danger";

export type StatusTheme = {
    color: Record<StatusTone, ColorValue>;
    gap: number;
    iconSize: Record<StatusSize, number>;
};

export const defaultStatusTheme: ThemeFactory<"status"> = ({ palette }) => ({
    color: {
        info: palette.color.mutedForeground,
        success: palette.color.success,
        warning: palette.color.warning,
        danger: palette.color.destructive,
    },
    gap: palette.spacing.small,
    iconSize: {
        caption: palette.font.size.regular,
        body: palette.font.size.large,
    },
});
