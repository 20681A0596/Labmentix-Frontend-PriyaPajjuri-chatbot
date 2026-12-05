/*function RecentChats() {

    const chats = [

        "Spring Boot Security",

        "React State Management",

        "MongoDB Aggregation",

        "Interview Preparation"

    ];

    return (

        <div className="recent-chats">

            <h4>Recent Chats</h4>

            {chats.map((chat, index) => (

                <div
                    key={index}
                    className="chat-item"
                >

                    {chat}

                </div>

            ))}

        </div>

    );
}

export default RecentChats;

import { useEffect }
    from "react";

import { useState }
    from "react";

import {
    getUserSessions
}
    from "../services/sessionService";

function RecentChats() {


    const [sessions,
        setSessions] =
        useState([]);

    useEffect(() => {

        const loadSessions =
            async () => {

                const userId =
                    localStorage.getItem(
                        "userId"
                    );

                const response =
                    await getUserSessions(
                        userId
                    );

                setSessions(
                    response.data
                );
            };

        loadSessions();

    }, []);

    return (

        <div className="recent-chats">

            <h4>
                Recent Chats
            </h4>

            {

                sessions.map(
                    (session) => (

                        <div
                            key={
                                session.id
                            }
                            className="chat-item"
                            onClick={()=>{
                                localStorage.setItem("currentSessionId",session.id);
                                window.location.href="/dashboard";
                            }
                        }
                        >

                            {
                                session.title
                            }

                        </div>

                    ))

            }

        </div>
    );
}

export default RecentChats;*/

/*
import { useEffect, useState } from "react";

import {
    getUserSessions
} from "../services/sessionService";

function RecentChats() {

    const [sessions, setSessions] =
        useState([]);

    useEffect(() => {

        loadSessions();

    }, []);

    const loadSessions = async () => {

        try {

            const userId =
                localStorage.getItem(
                    "userId"
                );

            if (!userId) {

                console.log(
                    "User Id not found"
                );

                return;
            }

            const response =
                await getUserSessions(
                    userId
                );

            setSessions(
                response.data
            );

        } catch (error) {

            console.error(
                "Error loading sessions:",
                error
            );
        }
    };

    const openChat = (
        sessionId
    ) => {

        localStorage.setItem(
            "currentSessionId",
            sessionId
        );

        window.location.href =
            "/dashboard";
    };

    return (

        <div className="recent-chats">

            <h4>
                Recent Chats
            </h4>

            {
                sessions.length === 0 ? (

                    <p className="no-chat">
                        No Chats Found
                    </p>

                ) : (

                    sessions.map(
                        (session) => (

                            <div
                                key={session.id}
                                className="chat-item"
                                onClick={() =>
                                    openChat(
                                        session.id
                                    )
                                }
                            >

                                {
                                    session.title ||
                                    "New Chat"
                                }

                            </div>

                        )
                    )

                )
            }

        </div>

    );
}

export default RecentChats;*/

/* what ra

import { useEffect, useState } from "react";

import {
    getUserSessions
} from "../services/sessionService";

function RecentChats() {

    const [sessions, setSessions] =
        useState([]);

    useEffect(() => {

        loadSessions();

    }, []);

    const loadSessions = async () => {

        try {

            const userId =
               "6b12d309fc1b67a4ebcf9017"

            console.log("UserId =", userId);

            const response =
                await getUserSessions(userId);

            console.log("Response =", response.data);

            setSessions(response.data);

        } catch (error) {

            console.error(
                "Error loading sessions:",
                error
            );
        }
    };

    /*const loadSessions = async () => {

        try {

            const userId =
                localStorage.getItem(
                    "userId"
                );


           /if (!userId) {

                console.log(
                    "User Id not found"
                );

                return;
            }

            const response =
                await getUserSessions(
                    userId
                );

            setSessions(
                response.data
            );

        } catch (error) {

            console.error(
                "Error loading sessions:",
                error
            );
        }
    };*/

    /*const openChat = (
        sessionId
    ) => {

        localStorage.setItem(
            "currentSessionId",
            sessionId
        );

        window.location.href =
            "/dashboard";
    };

    return (

        <div className="recent-chats">

            <h4>
                Recent Chats
            </h4>

            {
                sessions.length === 0 ? (

                    <p className="no-chat">
                        No Chats Found
                    </p>

                ) : (

                    sessions.map(
                        (session) => (

                            <div
                                key={session.id}
                                className="chat-item"
                                onClick={() =>
                                    openChat(
                                        session.id
                                    )
                                }
                            >

                                {
                                    session.title ||
                                    "New Chat"
                                }

                            </div>

                        )
                    )

                )
            }

        </div>

    );
}

export default RecentChats;*/
/*
import { useEffect, useState } from "react";
import { getUserSessions ,deleteSession} from "../services/sessionService";

function RecentChats() {

    const [sessions, setSessions] = useState([]);






        useEffect(() => {

            loadSessions();

            const interval =
                setInterval(
                    loadSessions,
                    3000
                );

            return () =>
                clearInterval(interval);

        }, []);


    const loadSessions = async () => {

        try {

            // Temporary hardcoded userId
            const userId =
                localStorage.getItem("userId");

            console.log("UserId =", userId);

            const response =
                await getUserSessions(userId);

            console.log(
                "Response =",
                response.data
            );

            setSessions(
                response.data || []
            );

        } catch (error) {

            console.error(
                "Error loading sessions:",
                error
            );
        }
    };

    const openChat = (sessionId) => {

        localStorage.setItem(
            "currentSessionId",
            sessionId
        );

        window.location.href =
            "/dashboard";
    };
    const handleDelete = async (
        e,
        sessionId
    ) => {

        e.stopPropagation();

        try {

            await deleteSession(
                sessionId
            );

            setSessions(
                sessions.filter(
                    session =>
                        session.id !==
                        sessionId
                )
            );

        } catch (error) {

            console.error(
                error
            );
        }
    };

    return (

        <div className="recent-chats">

            <h4>Recent Chats</h4>

            {sessions.length === 0 ? (

                <p className="no-chat">
                    No Chats Found
                </p>

            ) : (

                sessions.map((session) => (

                    <div
                        key={session.id}
                        className="chat-item"
                        onClick={() =>
                            openChat(session.id)
                        }
                    >

    <span>
        {session.title}
    </span>

                        <button
                            className="delete-btn"
                            onClick={(e) =>
                                handleDelete(
                                    e,
                                    session.id
                                )
                            }
                        >
                            🗑️
                        </button>

                    </div>

    );
}

export default RecentChats;*/
import { useEffect, useState } from "react";
import {
    getUserSessions,
    deleteSession
} from "../services/sessionService";

function RecentChats() {

    const [sessions, setSessions] = useState([]);

    useEffect(() => {

        loadSessions();

        const interval =
            setInterval(
                loadSessions,
                3000
            );

        return () =>
            clearInterval(interval);

    }, []);

    const loadSessions = async () => {

        try {

            const userId =
                localStorage.getItem(
                    "userId"
                );

            if (!userId) return;

            const response =
                await getUserSessions(
                    userId
                );

            setSessions(
                response.data || []
            );

        } catch (error) {

            console.error(
                "Error loading sessions:",
                error
            );
        }
    };

    const openChat = (
        sessionId
    ) => {

        localStorage.setItem(
            "currentSessionId",
            sessionId
        );

        window.location.href =
            "/dashboard";
    };

    const handleDelete = async (
        e,
        sessionId
    ) => {

        e.stopPropagation();

        try {

            await deleteSession(
                sessionId
            );

            setSessions(
                sessions.filter(
                    (session) =>
                        session.id !==
                        sessionId
                )
            );

        } catch (error) {

            console.error(
                "Delete Error:",
                error
            );
        }
    };

    return (

        <div className="recent-chats">

            <h4>
                Recent Chats
            </h4>

            {sessions.length === 0 ? (

                <p className="no-chat">
                    No Chats Found
                </p>

            ) : (

                sessions.map(
                    (session) => (

                        <div
                            key={session.id}
                            className="chat-item"
                            onClick={() =>
                                openChat(
                                    session.id
                                )
                            }
                        >

                            <span>
                                {
                                    session.title ||
                                    "New Chat"
                                }
                            </span>

                            <button
                                className="delete-btn"
                                onClick={(e) =>
                                    handleDelete(
                                        e,
                                        session.id
                                    )
                                }
                            >
                                🗑️
                            </button>

                        </div>

                    )
                )

            )}

        </div>

    );
}

export default RecentChats;