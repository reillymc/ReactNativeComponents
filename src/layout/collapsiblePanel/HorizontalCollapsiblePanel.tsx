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

export interface HorizontalCollapsiblePanelProps {
    collapsed: boolean;
    direction?: "left" | "right";
    style?: StyleProp<ViewStyle>;
    header?: ReactNode;
    children?: ReactNode;
}

export const HorizontalCollapsiblePanel: FunctionComponent<
    HorizontalCollapsiblePanelProps
> = ({ collapsed, direction = "right", style, header, children }) => {
    const { progress, targetExpanded, isHidden } =
        useCollapsibleTransition(collapsed);
    const contentWidth = useSharedValue(0);
    const contentHeight = useSharedValue(0);

    const clipStyle = useAnimatedStyle(() => {
        const isSettled = targetExpanded.value === 1 && progress.value === 1;

        if (isSettled) {
            return { width: "auto", height: "auto", overflow: "visible" };
        }

        return {
            width: progress.value * contentWidth.value,
            height: contentHeight.value,
            overflow: "hidden",
        };
    });

    const contentStyle = useAnimatedStyle(() => {
        const isSettled = targetExpanded.value === 1 && progress.value === 1;

        if (isSettled) {
            return { position: "relative", width: "auto" };
        }

        if (Platform.OS === "web") {
            return { position: "absolute", width: "max-content" };
        }

        const isCollapsedSettled =
            targetExpanded.value === 0 && progress.value === 0;
        const width =
            isCollapsedSettled || contentWidth.value <= 0
                ? "auto"
                : contentWidth.value;

        return { position: "absolute", width };
    });

    const handleContentLayout = (event: LayoutChangeEvent) => {
        const { width, height } = event.nativeEvent.layout;

        if (Math.abs(contentWidth.get() - width) > 0.5) {
            contentWidth.set(width);
        }
        if (Math.abs(contentHeight.get() - height) > 0.5) {
            contentHeight.set(height);
        }
    };

    const inertProps = Platform.OS === "web" && isHidden ? { inert: true } : {};
    const headerFirst = direction === "right";

    return (
        <View style={[styles.container, style]}>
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
                        direction === "left"
                            ? styles.anchorEnd
                            : styles.anchorStart,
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
    container: {
        flexDirection: "row",
        alignItems: "center",
    },
    clip: {
        overflow: "hidden",
    },
    content: {
        display: "flex",
        height: "auto",
    },
    anchorStart: {
        top: 0,
        left: 0,
    },
    anchorEnd: {
        top: 0,
        right: 0,
    },
});
