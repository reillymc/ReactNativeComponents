import Octicons from "@react-native-vector-icons/octicons";
import { Divider } from "@reillymc/react-native-components/display";
import {
    ContextMenu,
    ContextMenuItem,
} from "@reillymc/react-native-components/overlays";
import { Text } from "@reillymc/react-native-components/typography";

import { ComponentPage } from "../demo/components";

const ContextMenuPage = () => (
    <ComponentPage
        componentName="Context Menu"
        component={
            <ContextMenu trigger={<Text>Right click me</Text>} tabIndex={0}>
                <ContextMenuItem
                    label="Edit"
                    iconSet={Octicons}
                    iconName="pencil"
                    onPress={() => null}
                />
                <Divider />
                <ContextMenuItem
                    label="Delete"
                    iconSet={Octicons}
                    iconName="trash"
                    onPress={() => null}
                />
            </ContextMenu>
        }
    />
);

export default ContextMenuPage;
