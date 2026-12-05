/*function NewChatButton() {

    const createChat = () => {

        const sessionId =
            Date.now().toString();

        localStorage.setItem(
            "currentSession",
            sessionId
        );

        window.location.reload();
    };

    return (
        <button
            className="new-chat-btn"
            onClick={createChat}
        >
            + New Chat
        </button>
    );
}

export default NewChatButton;*/
/*
import { createSession }
    from "../services/sessionService";

function NewChatButton() {

    const createNewChat =
        async () => {

            try {

                const userId =
                    localStorage.getItem(
                        "userId"
                    );

                const response =
                    await createSession({

                        userId,

                        title:
                            "New Chat"
                    });

                localStorage.setItem(
                    "currentSession",
                    response.data.sessionId
                );

                window.location.href =
                    "/dashboard";

            } catch (error) {

                console.log(error);
            }
        };

    return (

        <button
            className="new-chat-btn"
            onClick={createNewChat}
        >

            + New Chat

        </button>

    );
}

export default NewChatButton;


import { useNavigate } from "react-router-dom";
import { createSession } from "../services/sessionService";

function NewChatButton() {

    const navigate = useNavigate();

    const createNewChat = async () => {

        try {

            const response =
                await createSession({

                    title: "New Chat",



                });

            localStorage.setItem(
                "currentSessionId",
                response.data.id
            );

            navigate("/chat");

        } catch(error) {

            console.error(error);

            alert(
                "Failed to create chat"
            );
        }
    };

    return (

        <button
            className="new-chat-btn"
            onClick={createNewChat}
        >
            + New Chat
        </button>

    );
}

export default NewChatButton;*/
import { createSession }
    from "../services/sessionService";

function NewChatButton() {

    const createNewChat =
        async () => {

            try {

                const response =
                    await createSession({

                        title: "New Chat",

                        userId:
                            localStorage.getItem(
                                "userId"
                            )

                    });

                localStorage.setItem(
                    "currentSessionId",
                    response.data.id
                );

                window.location.href =
                    "/dashboard";

            } catch(error) {

                console.error(error);

                alert(
                    "Unable to create chat"
                );
            }
        };

    return (

        <button
            className="new-chat-btn"
            onClick={
                createNewChat
            }
        >

            + New Chat

        </button>

    );
}

export default NewChatButton;