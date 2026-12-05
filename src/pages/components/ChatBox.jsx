import { useState } from "react";
import { askQuestion }
    from "../services/chatService";

function ChatBox() {

    const [question,
        setQuestion] = useState("");

    const [messages,
        setMessages] = useState([]);

    const sendMessage =
        async ()=>{

            const response =
                await askQuestion({
                    userId:"1",
                    sessionId:"1",
                    question
                });

            setMessages([
                ...messages,
                {
                    sender:"USER",
                    text:question
                },
                {
                    sender:"AI",
                    text:
                    response.data.answer
                }
            ]);
        };

    return (
        <div>

            {messages.map((msg,index)=>(
                <p key={index}>
                    {msg.sender}
                    :
                    {msg.text}
                </p>
            ))}

            <input
                value={question}
                onChange={(e)=>
                    setQuestion(
                        e.target.value
                    )}
            />

            <button
                onClick={sendMessage}>
                Send
            </button>

        </div>
    );
}

export default ChatBox;