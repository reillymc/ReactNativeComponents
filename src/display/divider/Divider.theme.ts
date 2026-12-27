import type { ThemeFactory } from "../../theme/theme";

export const defaultDividerTheme: ThemeFactory<"divider"> = ({
    palette: { color },
}) => ({
    color: color.border,
    thickness: 1,
});
