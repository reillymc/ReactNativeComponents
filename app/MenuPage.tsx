import { useState } from "react";
import { View } from "react-native";
import Octicons from "@react-native-vector-icons/octicons";
import {
    Divider,
    Tag,
    TagIcon,
} from "@reillymc/react-native-components/display";
import {
    MenuButton,
    MenuButtonItem,
} from "@reillymc/react-native-components/overlays";
import { Text } from "@reillymc/react-native-components/typography";

import { ComponentPage } from "../demo/components";

const labels = {
    one: "Item one",
    three: "Item three",
    four: "Item four",
} as const;

type SelectedKey = keyof typeof labels;

const MenuPage = () => {
    const [selectedKey, setSelectedKey] = useState<SelectedKey>("one");

    return (
        <ComponentPage
            componentName="Menu Button"
            component={
                <View style={{ width: "100%", gap: 8, alignItems: "center" }}>
                    <MenuButton
                        trigger={
                            <Tag
                                label={labels[selectedKey]}
                                tone="light"
                                icon={
                                    <TagIcon
                                        iconSet={Octicons}
                                        iconName="chevron-down"
                                    />
                                }
                            />
                        }
                        accessibilityLabel="Choose option"
                        menuWidth={280}
                    >
                        <MenuButtonItem
                            label="Item one"
                            description="First option"
                            selected={selectedKey === "one"}
                            onPress={() => setSelectedKey("one")}
                        />
                        <MenuButtonItem label="Item two" disabled />
                        <Divider />
                        <MenuButtonItem
                            label="Item three"
                            description="Third option"
                            selected={selectedKey === "three"}
                            onPress={() => setSelectedKey("three")}
                        />
                        <MenuButtonItem
                            label="Item four"
                            selected={selectedKey === "four"}
                            onPress={() => setSelectedKey("four")}
                        />
                    </MenuButton>
                    <Text variant="caption">
                        Selected: {labels[selectedKey]}
                    </Text>
                </View>
            }
        />
    );
};

export default MenuPage;
