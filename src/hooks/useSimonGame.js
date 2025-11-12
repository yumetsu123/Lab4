import { useState, useEffect } from "react";

const COLORS = ["red", "blue", "green", "yellow"];

export const useSimonGame = () => {
    const [sequence, setSequence] = useState([]);
    const [userInput, setUserInput] = useState([]);
    const [level, setLevel] = useState(1);
    const [isGameOver, setIsGameOver] = useState(false);
    const [isShowingSequence, setIsShowingSequence] = useState(false);
    const [activeColor, setActiveColor] = useState(null);

    const addStep = () => {
        const newColor = COLORS[Math.floor(Math.random() * COLORS.length)];
        const newSequence = [...sequence, newColor];
        setSequence(newSequence);
        setUserInput([]);
        showSequence(newSequence);
    };

    const showSequence = (seq) => {
        setIsShowingSequence(true);
        let i = 0;

        const showNext = () => {
            if (i < seq.length) {
                setActiveColor(seq[i]);
                setTimeout(() => {
                    setActiveColor(null);
                    setTimeout(() => {
                        i++;
                        showNext();
                    }, 300);
                }, 600);
            } else {
                setIsShowingSequence(false);
                setActiveColor(null);
            }
        };

        showNext();
    };

    const handleUserClick = (color) => {
        if (isShowingSequence) return;

        const nextInput = [...userInput, color];
        setUserInput(nextInput);


        setActiveColor(color);
        setTimeout(() => setActiveColor(null), 300);


        const index = nextInput.length - 1;
        if (nextInput[index] !== sequence[index]) {
            setIsGameOver(true);
            return;
        }

        if (nextInput.length === sequence.length) {
            setLevel((prev) => prev + 1);
            setTimeout(() => addStep(), 1000);
        }
    };

    const resetGame = () => {
        setSequence([]);
        setUserInput([]);
        setLevel(1);
        setIsGameOver(false);
        setIsShowingSequence(false);
        setActiveColor(null);
        setTimeout(() => addStep(), 500);
    };

    return {
        sequence,
        userInput,
        level,
        isGameOver,
        isShowingSequence,
        activeColor,
        addStep,
        handleUserClick,
        resetGame,
    };
};