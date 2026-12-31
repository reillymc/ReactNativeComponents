import { useCallback, useEffect, useRef, useState } from "react";
import type { ViewProps } from "react-native";

/**
 * Controls when a field's error becomes visible.
 *
 * With `deferUntilBlur`, errors stay hidden until focus leaves the field, then
 * update live as the value changes.
 * Timeout is usd to debounce focus moved between elements in a single field
 */
export const useFieldErrorDisplay = (
    error: string | undefined,
    deferUntilBlur: boolean,
) => {
    const [touched, setTouched] = useState(false);
    const focusedRef = useRef(false);
    const blurTimeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);

    const handleFocus = useCallback(() => {
        focusedRef.current = true;

        if (blurTimeoutRef.current !== undefined) {
            clearTimeout(blurTimeoutRef.current);
            blurTimeoutRef.current = undefined;
        }
    }, []);

    const handleBlur = useCallback(() => {
        focusedRef.current = false;

        if (blurTimeoutRef.current !== undefined) {
            clearTimeout(blurTimeoutRef.current);
        }

        blurTimeoutRef.current = setTimeout(() => {
            blurTimeoutRef.current = undefined;

            if (!focusedRef.current) {
                setTouched(true);
            }
        }, 0);
    }, []);

    useEffect(
        () => () => {
            if (blurTimeoutRef.current !== undefined) {
                clearTimeout(blurTimeoutRef.current);
            }
        },
        [],
    );

    const visibleError = !deferUntilBlur || touched ? error : undefined;
    const focusHandlers: Pick<ViewProps, "onFocus" | "onBlur"> = deferUntilBlur
        ? { onFocus: handleFocus, onBlur: handleBlur }
        : {};

    return { visibleError, focusHandlers };
};
