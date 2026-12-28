import type { ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { View } from "react-native";
import type { DeepPartial } from "@reillymc/es-utils";

import { IconBase } from "../../icons/IconBase";
import type { IconComponentProps } from "../../icons/IconComponentProps";
import { defineStyles, useComponent } from "../../internal";
import { Text } from "../../typography/text";
import type { EmptyStateTheme } from "./EmptyState.theme";

type EmptyStateIconProps<G extends string> =
    | { iconSet?: undefined; iconName?: undefined }
    | IconComponentProps<G>;

export type EmptyStateProps<G extends string = string> = {
    heading?: string;
    description?: string;
    action?: ReactNode;
    style?: StyleProp<ViewStyle>;
    theme?: DeepPartial<EmptyStateTheme>;
} & EmptyStateIconProps<G>;

export const EmptyState = <G extends string = string>({
    heading,
    description,
    action,
    style,
    theme: themeOverrides,
    iconSet,
    iconName,
}: EmptyStateProps<G>) => {
    const { styles, theme } = useComponent("emptyState", {
        themeOverrides,
        createStyles,
    });
    const hasIcon = !!(iconSet && iconName);
    const hasText = !!(heading || description);

    return (
        <View style={[styles.container, style]}>
            {hasIcon && (
                <IconBase
                    iconSet={iconSet}
                    iconName={iconName}
                    color={theme.color}
                    size={theme.iconSize}
                />
            )}
            {hasText && (
                <View
                    style={[
                        styles.textContainer,
                        hasIcon && { marginTop: theme.iconGap },
                    ]}
                >
                    {!!heading && (
                        <Text
                            variant="heading"
                            theme={{ color: theme.color }}
                            style={styles.text}
                        >
                            {heading}
                        </Text>
                    )}
                    {!!description && (
                        <Text
                            variant="caption"
                            theme={{ color: theme.descriptionColor }}
                            style={styles.text}
                        >
                            {description}
                        </Text>
                    )}
                </View>
            )}
            {!!action && (
                <View
                    style={{
                        marginTop: hasText
                            ? theme.actionGap
                            : hasIcon
                              ? theme.iconGap
                              : 0,
                    }}
                >
                    {action}
                </View>
            )}
        </View>
    );
};

const createStyles = defineStyles((theme: EmptyStateTheme) => ({
    container: {
        alignItems: "center",
        alignSelf: "center",
        maxWidth: "100%",
    },
    textContainer: {
        alignItems: "center",
        gap: theme.textGap,
    },
    text: {
        textAlign: "center",
    },
}));
