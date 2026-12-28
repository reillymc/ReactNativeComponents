import type { ColorValue } from "react-native";

import type { ThemeFactory } from "../../theme/theme";

export type EmptyStateTheme = {
    color: ColorValue;
    descriptionColor: ColorValue;
    iconGap: number;
    textGap: number;
    actionGap: number;
    iconSize: number;
};

export const defaultEmptyStateTheme: ThemeFactory<"emptyState"> = ({
    palette,
}) => ({
    color: palette.color.foreground,
    descriptionColor: palette.color.mutedForeground,
    iconGap: palette.spacing.medium,
    textGap: palette.spacing.tiny,
    actionGap: palette.spacing.large,
    iconSize: palette.font.size.xxLarge,
});
