import { useContext } from "react";

import { UiIcons } from "../../icons";
import type { IconComponentProps } from "../../icons/IconComponentProps";
import { MenuItem, MenuItemContext, type MenuItemProps } from "../menu";

export interface MenuButtonItemProps
    extends Omit<
        MenuItemProps,
        "highlighted" | "id" | "role" | "tabIndex" | "onPress"
    > {
    selected?: boolean;
    onPress?: () => void;
}

/**
 * Semantic item child for `MenuButton`. Pass directly as children (arrays and
 * fragments are supported; wrapper components around items are not parsed).
 */
export const MenuButtonItem = <G extends string>({
    label,
    description,
    disabled,
    selected = false,
    onPress,
    accessibilityLabel,
    iconSet,
    iconName,
    ...props
}: MenuButtonItemProps & Partial<IconComponentProps<G>>) => {
    const context = useContext(MenuItemContext);
    const showSelectedCheck = selected && !iconSet && !iconName;
    const resolvedIconSet =
        iconSet ??
        (showSelectedCheck
            ? (UiIcons as unknown as NonNullable<typeof iconSet>)
            : undefined);
    const resolvedIconName =
        iconName ?? (showSelectedCheck ? ("check" as unknown as G) : undefined);

    return (
        <MenuItem
            {...props}
            id={context.id}
            label={label}
            description={description}
            disabled={disabled}
            highlighted={context.active}
            accessibilityLabel={
                accessibilityLabel ?? (selected ? `${label}, selected` : label)
            }
            iconSet={resolvedIconSet}
            iconName={resolvedIconName}
            role="menuitem"
            tabIndex={-1}
            onPress={() => {
                context.onDismiss?.();
                onPress?.();
            }}
        />
    );
};

MenuButtonItem.displayName = "MenuButtonItem";
