import type { StyleProp, ViewStyle } from "react-native";
import { View } from "react-native";
import type { DeepPartial } from "@reillymc/es-utils";

import { IconBase } from "../../icons/IconBase";
import type { IconComponentProps } from "../../icons/IconComponentProps";
import { defineStyles, useComponent } from "../../internal";
import { Text } from "../../typography/text";
import type { StatusSize, StatusTheme, StatusTone } from "./Status.theme";

type StatusIconProps<G extends string> =
    | { iconSet?: undefined; iconName?: undefined }
    | IconComponentProps<G>;

export type StatusProps<G extends string = string> = {
    message: string;
    tone?: StatusTone;
    size?: StatusSize;
    // biome-ignore lint/style/useNamingConvention: React Native prop name
    nativeID?: string;
    style?: StyleProp<ViewStyle>;
    theme?: DeepPartial<StatusTheme>;
} & StatusIconProps<G>;

export const Status = <G extends string = string>({
    message,
    tone = "info",
    size = "body",
    nativeID,
    style,
    theme: themeOverrides,
    iconSet,
    iconName,
}: StatusProps<G>) => {
    const { styles, theme } = useComponent("status", {
        themeOverrides,
        createStyles,
    });
    const color = theme.color[tone];

    return (
        <View style={[styles.container, style]}>
            {!!(iconSet && iconName) && (
                <IconBase
                    iconSet={iconSet}
                    iconName={iconName}
                    color={color}
                    size={theme.iconSize[size]}
                />
            )}
            <View style={styles.textContainer}>
                <Text nativeID={nativeID} variant={size} theme={{ color }}>
                    {message}
                </Text>
            </View>
        </View>
    );
};

const createStyles = defineStyles((theme: StatusTheme) => ({
    container: {
        flexDirection: "row",
        alignItems: "center",
        flexShrink: 1,
        gap: theme.gap,
    },
    textContainer: {
        flexShrink: 1,
        alignItems: "flex-start",
    },
}));
