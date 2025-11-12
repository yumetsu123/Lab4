import React, { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import StartPage from "./pages/StartPage.jsx";
import GamePage from "./pages/GamePage.jsx";
import ResultPage from "./pages/ResultPage.jsx";
import SettingsPage from "./pages/SettingsPage.jsx";
import { GameSettingsProvider } from "./context/GameSettingsContext.jsx";

export default function App() {
    const [userId, setUserId] = useState("");
    const [lastResult, setLastResult] = useState(null);
    const navigate = useNavigate();

    const goToGame = () => navigate(`/game/${userId || "anon"}`);
    const goToResult = () => navigate(`/result/${userId || "anon"}`);
    const goToStart = () => navigate("/");
    const goToSettings = () => navigate("/settings");

    return (
        <GameSettingsProvider>
            <div className="max-w-2xl mx-auto p-6">
                <div className="bg-slate-900 border border-slate-700 rounded-2xl shadow-lg p-6">
                    <Routes>
                        <Route
                            path="/"
                            element={
                                <StartPage
                                    userId={userId}
                                    onUserIdChange={setUserId}
                                    onStart={goToGame}
                                />
                            }
                        />
                        <Route
                            path="/game/:userId"
                            element={
                                <GamePage
                                    userId={userId}
                                    onExit={goToStart}
                                    onFinish={(result) => {
                                        setLastResult(result);
                                        goToResult();
                                    }}
                                />
                            }
                        />
                        <Route
                            path="/result/:userId"
                            element={
                                <ResultPage
                                    userId={userId}
                                    result={lastResult}
                                    onRestart={goToGame}
                                    onBack={goToStart}
                                />
                            }
                        />
                        <Route
                            path="/settings"
                            element={<SettingsPage onBack={goToStart} />}
                        />
                    </Routes>

                    <div className="text-center mt-6">
                        <button
                            onClick={goToSettings}
                            className="text-gray-400 text-sm hover:text-gray-200 transition"
                        >
                            Налаштування
                        </button>
                    </div>
                </div>
            </div>
        </GameSettingsProvider>
    );
}