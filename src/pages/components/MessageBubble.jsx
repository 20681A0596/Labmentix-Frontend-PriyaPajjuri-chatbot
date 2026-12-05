/*function MessageBubble({ sender, text }) {

    return (
        <div
            className={
                sender === "USER"
                    ? "user-message"
                    : "bot-message"
            }
        >
            <div
                className={
                    sender === "USER"
                        ? "message-bubble-user"
                        : "message-bubble-bot"
                }
            >
                {text}
            </div>
        </div>
    );
}

export default MessageBubble;
import ReactMarkdown from "react-markdown";
function MessageBubble({ sender, content }) {

    const isUser =
        sender === "USER";

    return (

        <div
            className={
                isUser
                    ? "message-row user-row"
                    : "message-row ai-row"
            }
        >

            <div
                className={
                    isUser
                        ? "user-bubble"
                        : "ai-bubble"
                }
            >
                <ReactMarkdown>
                    {content
                        .split('\n')
                        .filter(line => line.trim())
                        .slice(0, 3)
                        .join('\n')}
                </ReactMarkdown>


            </div>

        </div>

    );
}

export default MessageBubble;*/
import ReactMarkdown from "react-markdown";

function MessageBubble({ sender, content }) {

    const isUser = sender === "USER";

    const shortContent = content
        .split('\n')
        .filter(line => line.trim())
        .slice(0, 3)
        .join('\n');

    return (
        <div
            className={
                isUser
                    ? "message-row user-row"
                    : "message-row ai-row"
            }
        >
            <div
                className={
                    isUser
                        ? "user-bubble"
                        : "ai-bubble"
                }
            >
                <ReactMarkdown>
                    {shortContent}
                </ReactMarkdown>
            </div>
        </div>
    );
}

export default MessageBubble;