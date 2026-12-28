import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
    Easing,
    ReduceMotion,
    useReducedMotion,
    useSharedValue,
    withTiming,
} from "react-native-reanimated";

const TRANSITION_DURATION = 300;

const ANIMATION_CONFIG = {
    duration: TRANSITION_DURATION,
    easing: Easing.inOut(Easing.quad),
    reduceMotion: ReduceMotion.System,
};

export const useCollapsibleTransition = (collapsed: boolean) => {
    const isExpanded = !collapsed;
    const progress = useSharedValue(isExpanded ? 1 : 0);
    const targetExpanded = useSharedValue(isExpanded ? 1 : 0);
    const lastAnimatedExpanded = useRef(isExpanded);
    const reducedMotion = useReducedMotion();
    const [collapsedSettled, setCollapsedSettled] = useState(collapsed);

    useLayoutEffect(() => {
        targetExpanded.set(isExpanded ? 1 : 0);
    }, [isExpanded, targetExpanded]);

    useEffect(() => {
        if (lastAnimatedExpanded.current === isExpanded) return;

        lastAnimatedExpanded.current = isExpanded;
        progress.set(withTiming(isExpanded ? 1 : 0, ANIMATION_CONFIG));
    }, [isExpanded, progress]);

    useEffect(() => {
        if (!collapsed) {
            setCollapsedSettled(false);
            return;
        }

        const timeout = setTimeout(
            () => setCollapsedSettled(true),
            reducedMotion ? 0 : TRANSITION_DURATION,
        );
        return () => clearTimeout(timeout);
    }, [collapsed, reducedMotion]);

    return {
        progress,
        targetExpanded,
        isHidden: collapsed && collapsedSettled,
    };
};
