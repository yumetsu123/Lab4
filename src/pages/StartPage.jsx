import React from "react";
import Button from "../components/Button.jsx";

export default function StartPage({ userId, onUserIdChange, onStart }) {
    return (
        <div>
            <div className="title">Simon Says</div>
            <div className="subtitle">
                Електронна гра на запам’ятовування.
            </div>

            <div className="card">
                <div className="subtitle">Вкажи свій ID</div>
                <input
                    value={userId}
                    onChange={(e) => onUserIdChange(e.target.value)}
                    placeholder="user-123"
                    aria-label="user-id"
                    style={{
                        width: "100%",
                        padding: "10px 12px",
                        borderRadius: 10,
                        border: "1px solid #1f2937",
                        background: "#0b1020",
                        color: "var(--text)",
                    }}
                />
                <div className="spacer" />
                <div className="row">
                    <Button onClick={onStart} disabled={!userId}>
                        Почати гру
                    </Button>
                    <Button variant="ghost" onClick={() => onUserIdChange("")}>
                        Очистити ID
                    </Button>
                </div>
            </div>
        </div>
    );
}