import type { FunctionComponent } from "react";
import type { OcticonsIconName } from "@react-native-vector-icons/octicons";
import {
    Status,
    type StatusProps,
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
    Omit<StatusProps, "iconSet"> & {
        showIcon: boolean;
    };

const propDefinitions: PropDefinitions<Props> = {
    message: {
        type: "string",
        label: "Message",
        default: "Your changes were saved",
    },
    tone: enumPropDefinition({
        label: "Tone",
        default: "info",
        values: [
            { label: "Info", value: "info" },
            { label: "Success", value: "success" },
            { label: "Warning", value: "warning" },
            { label: "Danger", value: "danger" },
        ],
    }),
    size: enumPropDefinition({
        label: "Size",
        default: "body",
        values: [
            { label: "Body", value: "body" },
            { label: "Caption", value: "caption" },
        ],
    }),
    showIcon: {
        type: "boolean",
        label: "Show icon",
        default: true,
    },
    iconName: {
        ...IconPropDefinitions.iconName,
        default: "info",
    },
    iconSet: IconPropDefinitions.iconSet,
};

const StatusPage: FunctionComponent = () => {
    const { props, onChange } = useComponentProps(propDefinitions);
    const { showIcon, iconSet, iconName, ...statusProps } = props;

    return (
        <ComponentPage
            componentName="Status"
            component={
                showIcon ? (
                    <Status
                        {...statusProps}
                        iconSet={iconSet}
                        iconName={iconName}
                        style={{ width: "100%" }}
                    />
                ) : (
                    <Status {...statusProps} style={{ width: "100%" }} />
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

export default StatusPage;
