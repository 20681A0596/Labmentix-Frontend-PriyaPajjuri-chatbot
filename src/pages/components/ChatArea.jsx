/*import { useState } from "react";
import MessageBubble from "./MessageBubble";
import ChatInput from "./ChatInput";
import { askQuestion } from "../services/chatService";

function ChatArea() {

    const [messages, setMessages] =
        useState([
            {
                sender: "AI",
                content:
                    "Hello Priya 👋 How can I help you today?"
            }
        ]);

    const sendMessage = async (text) => {

        const userMessage = {

            sender: "USER",

            content: text
        };

        setMessages((prev) => [

            ...prev,

            userMessage

        ]);

        try {

            const sessionId =
                localStorage.getItem(
                    "currentSessionId"
                );

            const response =
                await askQuestion({

                    sessionId,

                    question: text

                });



            const response =
                await askQuestion({

                    sessionId,

                    question: prompt

                });





            const aiMessage = {

                sender: "AI",

                content:
                response.data.answer
            };

            setMessages((prev) => [

                ...prev,

                aiMessage

            ]);

        } catch (error) {

            console.error(
                "Error calling chatbot:",
                error
            );

            const errorMessage = {

                sender: "AI",

                content:
                    "Sorry, I could not generate a response."
            };

            setMessages((prev) => [

                ...prev,

                errorMessage

            ]);
        }
    };

    return (

        <div className="chat-area">

            <div
                className="messages-container"
            >

                {

                    messages.map(
                        (msg, index) => (

                            <MessageBubble
                                key={index}
                                sender={msg.sender}
                                content={msg.content}
                            />

                        )
                    )

                }

            </div>

            <ChatInput
                onSendMessage={
                    sendMessage
                }
            />

        </div>

    );
}

export default ChatArea;
import {useEffect} from "react";
import { useState } from "react";
import MessageBubble from "./MessageBubble.jsx";
import ChatInput from "./ChatInput.jsx";
import { askQuestion } from "../services/chatService.js";

function ChatArea() {

    const [messages, setMessages] = useState([
        {
            sender: "AI",
            content: "Hello  👋 How can I help you today?"
        }
    ]);

    const sendMessage = async (text) => {

        const userMessage = {
            sender: "USER",
            content: text
        };

        setMessages((prev) => [
            ...prev,
            userMessage
        ]);

        try {

            const sessionId =
                localStorage.getItem("currentSessionId") || "1";

            const prompt = `
Answer in maximum 3 lines.
Be concise and direct.

Question: ${text}
`;

            const response = await askQuestion({
                sessionId,
                question: prompt
            });

            const aiMessage = {
                sender: "AI",
                content: response.data.answer
            };

            setMessages((prev) => [
                ...prev,
                aiMessage
            ]);

        } catch (error) {

            console.error("Error calling chatbot:", error);

            const errorMessage = {
                sender: "AI",
                content: "Sorry, I could not generate a response."
            };

            setMessages((prev) => [
                ...prev,
                errorMessage
            ]);
        }
    };

    return (
        <div className="chat-area">

            <div className="messages-container">

                {messages.map((msg, index) => (
                    <MessageBubble
                        key={index}
                        sender={msg.sender}
                        content={msg.content}
                    />
                ))}

            </div>

            <ChatInput
                onSendMessage={sendMessage}
            />

        </div>
    );
}

export default ChatArea;*/
import { useState, useEffect } from "react";
import MessageBubble from "./MessageBubble";
import ChatInput from "./ChatInput";
import { askQuestion } from "../services/chatService";
import { getSessionHistory } from "../services/sessionService";

function ChatArea() {

    const [messages, setMessages] = useState([]);

    const loadHistory = async () => {

        try {

            const sessionId =
                localStorage.getItem(
                    "currentSessionId"
                );

            if (!sessionId) {

                setMessages([
                    {
                        sender: "AI",
                        content:
                            "Hello Priya 👋 How can I help you today?"
                    }
                ]);

                return;
            }

            const response =
                await getSessionHistory(
                    sessionId
                );

            if (
                response.data &&
                response.data.length > 0
            ) {

                setMessages(
                    response.data
                );

            } else {

                setMessages([
                    {
                        sender: "AI",
                        content:
                            "Hello 👋 How can I help you today?"
                    }
                ]);
            }

        } catch (error) {

            console.error(
                "Error loading history:",
                error
            );

            setMessages([
                {
                    sender: "AI",
                    content:
                        "Hello  👋 How can I help you today?"
                }
            ]);
        }
    };

    useEffect(() => {

        loadHistory();

    }, []);

    const sendMessage = async (text) => {

        const userMessage = {

            sender: "USER",

            content: text
        };

        setMessages((prev) => [
            ...prev,
            userMessage
        ]);

        try {

            const sessionId =
                localStorage.getItem(
                    "currentSessionId"
                );

            const response =
                await askQuestion({

                    sessionId,

                    question: text

                });

            const aiMessage = {

                sender: "AI",

                content:
                response.data.answer
            };

            setMessages((prev) => [
                ...prev,
                aiMessage
            ]);

        } catch (error) {

            console.error(error);

            setMessages((prev) => [

                ...prev,

                {
                    sender: "AI",
                    content:
                        "Sorry, I could not generate a response."
                }

            ]);
        }
    };

    return (

        <div className="chat-area">

            <div className="messages-container">

                {
                    messages.map(
                        (msg, index) => (

                            <MessageBubble
                                key={index}
                                sender={msg.sender}
                                content={msg.content}
                            />

                        ))
                }

            </div>

            <ChatInput
                onSendMessage={sendMessage}
            />

        </div>
    );
}

export default ChatArea;

