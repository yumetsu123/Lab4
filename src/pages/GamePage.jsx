import React, { useEffect, useState } from "react";
import Button from "../components/Button.jsx";
import GameBoard from "../components/GameBoard.jsx";
import { useSimonGame } from "../hooks/useSimonGame.js";
import { useGameSettings } from "../context/GameSettingsContext.jsx";
import ModalPortal from "../components/ModalPortal.jsx";

export default function GamePage({ userId, onExit, onFinish }) {
    const {
        sequence,
        level,
        isGameOver,
        isShowingSequence,
        activeColor,
        addStep,
        handleUserClick,
        resetGame,
    } = useSimonGame();

    const { settings } = useGameSettings();
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        resetGame();
    }, []);

    useEffect(() => {
        if (isGameOver) {
            setShowModal(true);
        }
    }, [isGameOver]);

    const handleRestart = () => {
        setShowModal(false);
        resetGame();
    };

    const handleFinish = () => {
        setShowModal(false);
        onFinish({ level, score: level * 10, success: !isGameOver });
    };

    return (
        <div>
            <div className="title">Гра для: {userId || "анонім"}</div>
            <div className="subtitle">
                Рівень: {level} | Складність: {settings.difficulty} | Швидкість:{" "}
                {settings.speed}мс | Послідовність: {sequence.length} кольорів
            </div>

            <GameBoard
                disabled={false}
                isShowingSequence={isShowingSequence}
                activeColor={activeColor}
                onPadClick={handleUserClick}
            />

            <div className="spacer" />
            <div className="row">
                <Button variant="ghost" onClick={onExit}>
                    На старт
                </Button>
                <Button onClick={handleFinish}>Завершити гру</Button>
            </div>

            <ModalPortal
                open={showModal}
                result={{ level, score: level * 10, success: !isGameOver }}
                onRestart={handleRestart}
                onExit={onExit}
            />
        </div>
    );
}