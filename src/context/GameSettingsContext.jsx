import React, { createContext, useContext, useEffect, useState } from "react";

const GameSettingsContext = createContext();

const DEFAULT_SETTINGS = {
    difficulty: "easy",
    speed: 1000,
    colorsCount: 4,
};

export function GameSettingsProvider({ children }) {
    const [settings, setSettings] = useState(() => {
        const saved = localStorage.getItem("gameSettings");
        return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
    });

    useEffect(() => {
        localStorage.setItem("gameSettings", JSON.stringify(settings));
    }, [settings]);

    return (
        <GameSettingsContext.Provider value={{ settings, setSettings }}>
            {children}
        </GameSettingsContext.Provider>
    );
}

export function useGameSettings() {
    return useContext(GameSettingsContext);
}
