import {
    Children,
    Fragment,
    isValidElement,
    type ReactElement,
    type ReactNode,
} from "react";

import { Divider } from "../../display";
import type { MenuNavigationEntry } from "./menuNavigation";

export type MenuChildEntry = MenuNavigationEntry & {
    key: string;
    element: ReactElement;
    kind: "item" | "separator";
    selected?: boolean;
};

const flattenChildren = (children: ReactNode): Array<ReactElement> => {
    const elements: Array<ReactElement> = [];

    Children.forEach(children, (child) => {
        if (!isValidElement(child)) return;

        if (child.type === Fragment) {
            const fragmentProps = child.props as { children?: ReactNode };
            elements.push(...flattenChildren(fragmentProps.children));
            return;
        }

        elements.push(child);
    });

    return elements;
};

export const getMenuChildEntries = (
    children: ReactNode,
    isItemElement: (element: ReactElement) => boolean,
): Array<MenuChildEntry> => {
    const entries: Array<MenuChildEntry> = [];

    flattenChildren(children).forEach((element, index) => {
        if (element.type === Divider) {
            entries.push({
                key: `${String(element.key ?? "separator")}-${index}`,
                element,
                kind: "separator",
                separator: true,
            });
            return;
        }

        if (!isItemElement(element)) return;

        const props = element.props as {
            disabled?: boolean;
            selected?: boolean;
        };

        entries.push({
            key: `${String(element.key ?? "item")}-${index}`,
            element,
            kind: "item",
            disabled: props.disabled === true,
            selected: props.selected === true,
        });
    });

    return entries;
};

export const getMenuNavigationEntries = (
    entries: ReadonlyArray<MenuChildEntry>,
): Array<MenuNavigationEntry> =>
    entries.map((entry) => ({
        disabled: entry.disabled,
        separator: entry.separator,
    }));
