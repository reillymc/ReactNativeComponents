import type { FunctionComponent } from "react";
import type { OcticonsIconName } from "@react-native-vector-icons/octicons";
import { Action, Button } from "@reillymc/react-native-components/actions";
import {
    EmptyState,
    type EmptyStateProps,
} from "@reillymc/react-native-components/feedback";
import type { IconComponentProps } from "@reillymc/react-native-components/icons";

import {
    ComponentPage,
    enumPropDefinition,
    type PropDefinitions,
    PropsPanel,
    useComponentProps,
} from "../demo/components";
import { IconPropDefinitions } from "../demo/helpers";

type Props = IconComponentProps<OcticonsIconName> &
    Omit<EmptyStateProps, "iconSet"> & {
        showIcon: boolean;
    };

const propDefinitions: PropDefinitions<Props> = {
    heading: {
        type: "string",
        label: "Heading",
        default: "Nothing here yet",
    },
    description: {
        type: "string",
        label: "Description",
        default: "Items will appear here once they are added.",
    },
    showIcon: {
        type: "boolean",
        label: "Show icon",
        default: true,
    },
    iconName: {
        ...IconPropDefinitions.iconName,
        default: "inbox",
    },
    iconSet: IconPropDefinitions.iconSet,
    action: enumPropDefinition({
        label: "Action",
        default: "action",
        values: [
            { id: "none", label: "None", value: undefined },
            {
                id: "action",
                label: "Action",
                value: <Action label="Add item" onPress={() => null} />,
            },
            {
                id: "button",
                label: "Button",
                value: <Button label="Add item" onPress={() => null} />,
            },
        ],
    }),
};

const EmptyStatePage: FunctionComponent = () => {
    const { props, onChange } = useComponentProps(propDefinitions);
    const { showIcon, iconSet, iconName, ...emptyStateProps } = props;

    return (
        <ComponentPage
            componentName="Empty State"
            component={
                showIcon ? (
                    <EmptyState
                        {...emptyStateProps}
                        iconSet={iconSet}
                        iconName={iconName}
                        style={{ width: "100%" }}
                    />
                ) : (
                    <EmptyState
                        {...emptyStateProps}
                        style={{ width: "100%" }}
                    />
                )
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

export default EmptyStatePage;
