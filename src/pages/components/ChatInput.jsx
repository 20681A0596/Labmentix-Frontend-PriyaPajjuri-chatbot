import { useState } from "react";

function ChatInput({ onSendMessage }) {

    const [message, setMessage] =
        useState("");

    const handleSend = () => {

        if (!message.trim()) return;

        onSendMessage(message);

        setMessage("");
    };

    return (

        <div className="chat-input-container">

            <input
                type="text"
                placeholder="Type your message..."
                value={message}
                onChange={(e) =>
                    setMessage(e.target.value)
                }
                className="chat-input"
            />

            <button
                className="send-btn"
                onClick={handleSend}
            >

                ➤

            </button>

        </div>

    );
}

export default ChatInput;