import type { FunctionComponent, ReactNode } from "react";
import {
    type LayoutChangeEvent,
    Platform,
    type StyleProp,
    StyleSheet,
    View,
    type ViewStyle,
} from "react-native";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
} from "react-native-reanimated";

import { useCollapsibleTransition } from "./useCollapsibleTransition";

export interface CollapsiblePanelProps {
    collapsed: boolean;
    direction?: "down" | "up";
    style?: StyleProp<ViewStyle>;
    header?: ReactNode;
    children?: ReactNode;
}

export const CollapsiblePanel: FunctionComponent<CollapsiblePanelProps> = ({
    collapsed,
    direction = "down",
    style,
    header,
    children,
}) => {
    const { progress, targetExpanded, isHidden } =
        useCollapsibleTransition(collapsed);
    const contentHeight = useSharedValue(0);

    const clipStyle = useAnimatedStyle(() => {
        const isSettled = targetExpanded.value === 1 && progress.value === 1;

        if (isSettled) {
            return { height: "auto", overflow: "visible" };
        }

        return {
            height: progress.value * contentHeight.value,
            overflow: "hidden",
        };
    });

    const contentStyle = useAnimatedStyle(() => {
        const isSettled = targetExpanded.value === 1 && progress.value === 1;

        return { position: isSettled ? "relative" : "absolute" };
    });

    const handleContentLayout = (event: LayoutChangeEvent) => {
        const { height } = event.nativeEvent.layout;
        if (Math.abs(contentHeight.get() - height) > 0.5) {
            contentHeight.set(height);
        }
    };

    const inertProps = Platform.OS === "web" && isHidden ? { inert: true } : {};
    const headerFirst = direction === "down";

    return (
        <View style={[styles.root, style]}>
            {headerFirst && header}
            <Animated.View
                {...inertProps}
                accessibilityElementsHidden={isHidden}
                aria-hidden={isHidden}
                importantForAccessibility={
                    isHidden ? "no-hide-descendants" : "auto"
                }
                pointerEvents={collapsed ? "none" : "auto"}
                style={[styles.clip, clipStyle]}
            >
                <Animated.View
                    onLayout={handleContentLayout}
                    style={[
                        styles.content,
                        direction === "up"
                            ? styles.anchorUp
                            : styles.anchorDown,
                        contentStyle,
                    ]}
                >
                    {children}
                </Animated.View>
            </Animated.View>
            {!headerFirst && header}
        </View>
    );
};

const styles = StyleSheet.create({
    root: {
        alignSelf: "stretch",
    },
    clip: {
        alignSelf: "stretch",
    },
    content: {
        display: "flex",
        height: "auto",
    },
    anchorDown: {
        top: 0,
        left: 0,
        right: 0,
    },
    anchorUp: {
        bottom: 0,
        left: 0,
        right: 0,
    },
});
