import { useEffect, useEffectEvent } from "react";
import { Platform } from "react-native";

export type UseKeyOptions = {
    /** Keyboard event phase to listen for. @default down */
    eventType?: "down" | "up";
};

export const useKey = (
    key: string,
    onKey: (event: KeyboardEvent) => void,
    { eventType = "down" }: UseKeyOptions = {},
) => {
    const handleKey = useEffectEvent((event: KeyboardEvent) => {
        if (event.key === key) onKey(event);
    });

    useEffect(() => {
        if (Platform.OS !== "web" || typeof document === "undefined") return;

        const listener = (event: KeyboardEvent) => handleKey(event);
        const eventName = eventType === "up" ? "keyup" : "keydown";

        document.addEventListener(eventName, listener);

        return () => document.removeEventListener(eventName, listener);
    }, [eventType]);
};
