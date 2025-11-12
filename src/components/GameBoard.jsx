import React from "react";
import ColorPad from "./ColorPad.jsx";

export default function GameBoard({
                                      disabled = true,
                                      isShowingSequence = false,
                                      activeColor = null,
                                      onPadClick = () => {},
                                  }) {
    return (
        <div>
            <div className="title">Поле гри</div>
            <div className="subtitle">
                {isShowingSequence ? "Запам'ятай послідовність..." : "Твоя черга!"}
            </div>
            <div className="grid">
                <ColorPad
                    color="red"
                    disabled={disabled || isShowingSequence}
                    isActive={activeColor === "red"}
                    onClick={() => onPadClick("red")}
                />
                <ColorPad
                    color="blue"
                    disabled={disabled || isShowingSequence}
                    isActive={activeColor === "blue"}
                    onClick={() => onPadClick("blue")}
                />
                <ColorPad
                    color="green"
                    disabled={disabled || isShowingSequence}
                    isActive={activeColor === "green"}
                    onClick={() => onPadClick("green")}
                />
                <ColorPad
                    color="yellow"
                    disabled={disabled || isShowingSequence}
                    isActive={activeColor === "yellow"}
                    onClick={() => onPadClick("yellow")}
                />
            </div>
        </div>
    );
}