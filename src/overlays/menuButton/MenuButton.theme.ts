import type { ThemeFactory } from "../../theme/theme";
import type { MenuTheme } from "../menu";

export interface MenuButtonTheme {
    menu: MenuTheme;
}

export const defaultMenuButtonTheme: ThemeFactory<"menuButton"> = ({
    theme,
}) => ({
    menu: theme.menu,
});
