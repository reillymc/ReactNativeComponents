import type { FunctionComponent } from "react";
import { Pressable, View } from "react-native";
import {
    CollapsiblePanel,
    HorizontalCollapsiblePanel,
} from "@reillymc/react-native-components/layout";
import { Text } from "@reillymc/react-native-components/typography";

import {
    ComponentPage,
    enumPropDefinition,
    type PropDefinitions,
    PropsPanel,
    useComponentProps,
} from "../demo/components";
import { defineStyles, useStyles } from "../demo/theme";

type CollapsibleDemoProps = {
    collapsed: boolean;
    direction: "down" | "up" | "left" | "right";
};

const propDefinitions: PropDefinitions<CollapsibleDemoProps> = {
    collapsed: {
        type: "boolean",
        label: "Collapsed",
        default: false,
    },
    direction: enumPropDefinition({
        label: "Direction",
        default: "down",
        values: [
            { label: "Down", value: "down" },
            { label: "Up", value: "up" },
            { label: "Left", value: "left" },
            { label: "Right", value: "right" },
        ],
    }),
};

const CollapsiblePanelPage: FunctionComponent = () => {
    const { props, onChange } = useComponentProps(propDefinitions);
    const styles = useStyles(createStyles);
    const isHorizontal =
        props.direction === "left" || props.direction === "right";
    const verticalDirection = props.direction === "up" ? "up" : "down";
    const horizontalDirection = props.direction === "left" ? "left" : "right";
    const header = (
        <Pressable
            accessibilityRole="button"
            accessibilityState={{ expanded: !props.collapsed }}
            onPress={() => onChange("collapsed", !props.collapsed)}
            style={styles.trigger}
        >
            <Text variant="label">
                {props.collapsed ? "Show panel content" : "Hide panel content"}
            </Text>
        </Pressable>
    );
    const content = (
        <View style={styles.content}>
            <Text variant="body">
                This content expands in the selected direction.
            </Text>
        </View>
    );

    return (
        <ComponentPage
            componentName="Collapsible Panel"
            component={
                <View
                    style={[
                        styles.stage,
                        isHorizontal
                            ? styles.horizontalStage
                            : styles.verticalStage,
                        props.direction === "up" && styles.anchorEnd,
                        props.direction === "left" && styles.anchorEnd,
                    ]}
                >
                    {isHorizontal ? (
                        <HorizontalCollapsiblePanel
                            collapsed={props.collapsed}
                            direction={horizontalDirection}
                            style={styles.panel}
                            header={header}
                        >
                            {content}
                        </HorizontalCollapsiblePanel>
                    ) : (
                        <CollapsiblePanel
                            collapsed={props.collapsed}
                            direction={verticalDirection}
                            style={styles.panel}
                            header={header}
                        >
                            {content}
                        </CollapsiblePanel>
                    )}
                </View>
            }
            propsPanel={
                <PropsPanel
                    propValues={props}
                    propDefinitions={propDefinitions}
                    onChange={onChange}
                />
            }
        />
    );
};

export default CollapsiblePanelPage;

const createStyles = defineStyles(({ palette }) => ({
    stage: {
        width: "100%",
        padding: palette.spacing.medium,
    },
    verticalStage: {
        height: 104,
        alignItems: "center",
        justifyContent: "flex-start",
    },
    horizontalStage: {
        height: 104,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "flex-start",
    },
    anchorEnd: {
        justifyContent: "flex-end",
    },
    panel: {
        maxWidth: "100%",
    },
    trigger: {
        paddingHorizontal: palette.spacing.medium,
        paddingVertical: palette.spacing.small,
        borderRadius: palette.border.radius.regular,
        backgroundColor: palette.color.muted,
    },
    content: {
        width: 160,
        paddingHorizontal: palette.spacing.small,
        paddingVertical: palette.spacing.tiny,
    },
}));
