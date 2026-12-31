import { useEffect, useState } from "react";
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
    type MenuButtonProps,
} from "@reillymc/react-native-components/overlays";

import {
    ComponentPage,
    enumPropDefinition,
    type PropDefinitions,
    PropsPanel,
    useComponentProps,
} from "../demo/components";

const labels = {
    one: "Item one",
    two: "Item two",
    three: "Item three",
    four: "Item four",
} as const;

type SelectedKey = keyof typeof labels;

type DemoProps = Required<Pick<MenuButtonProps, "selectionMode">>;

const propDefinitions: PropDefinitions<DemoProps> = {
    selectionMode: enumPropDefinition({
        label: "Selection mode",
        default: "single",
        values: [
            { label: "Single", value: "single" },
            { label: "Multiple", value: "multiple" },
        ],
    }),
};

const MenuPage = () => {
    const { props, onChange } = useComponentProps(propDefinitions);
    const [selectedKeys, setSelectedKeys] = useState<
        ReadonlyArray<SelectedKey>
    >(["one"]);
    const isMultiple = props.selectionMode === "multiple";

    useEffect(() => {
        if (props.selectionMode !== "single") return;

        setSelectedKeys((current) =>
            current.length > 1 ? current.slice(0, 1) : current,
        );
    }, [props.selectionMode]);

    const selectOption = (key: SelectedKey) => {
        setSelectedKeys((current) => {
            const isSelected = current.includes(key);

            if (!isMultiple) return isSelected ? [] : [key];

            return isSelected
                ? current.filter((value) => value !== key)
                : [...current, key];
        });
    };

    const selectedLabels = selectedKeys.map((key) => labels[key]).join(", ");
    const triggerLabel =
        selectedKeys.length === 0
            ? "Select option"
            : selectedKeys.length === 1
              ? selectedLabels
              : `${selectedKeys.length} selected`;

    return (
        <ComponentPage
            componentName="Menu Button"
            component={
                <View style={{ width: "100%", gap: 8, alignItems: "center" }}>
                    <MenuButton
                        trigger={
                            <Tag
                                label={triggerLabel}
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
                        selectionMode={props.selectionMode}
                    >
                        <MenuButtonItem
                            label={labels.one}
                            description="First option"
                            selected={selectedKeys.includes("one")}
                            onPress={() => selectOption("one")}
                        />
                        <MenuButtonItem
                            label={labels.two}
                            description="Second option"
                            disabled
                        />
                        <MenuButtonItem
                            label={labels.three}
                            description="Third option"
                            selected={selectedKeys.includes("three")}
                            onPress={() => selectOption("three")}
                        />
                        <MenuButtonItem
                            label={labels.four}
                            selected={selectedKeys.includes("four")}
                            onPress={() => selectOption("four")}
                        />
                        {isMultiple && <Divider />}
                        {isMultiple && (
                            <MenuButtonItem
                                label="Clear"
                                disabled={selectedKeys.length === 0}
                                onPress={() => setSelectedKeys([])}
                            />
                        )}
                    </MenuButton>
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

export default MenuPage;
