/*function History() {

    return (
        <div>

            <h1>
                Chat History
            </h1>

        </div>
    );
}

export default History;*/

/*
import { useEffect }
    from "react";

import { useState }
    from "react";

import DashboardLayout
    from "../layouts/DashboardLayout";

import {
    getUserSessions
}
    from "../services/sessionService";

function History() {

    const [sessions,
        setSessions] =
        useState([]);

    useEffect(() => {

        loadHistory();

    }, []);

    const loadHistory =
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

    return (

        <DashboardLayout>

            <div className="history-container">

                <h2>

                    Chat History

                </h2>

                {

                    sessions.map(
                        (session) => (

                            <div
                                key={
                                    session.sessionId
                                }
                                className="history-card"
                            >

                                <h3>
                                    {
                                        session.title
                                    }
                                </h3>

                                <p>

                                    Session:

                                    {
                                        session.sessionId
                                    }

                                </p>

                            </div>

                        ))

                }

            </div>

        </DashboardLayout>

    );
}

export default History;
import { useEffect, useState } from "react";
import axios from "axios";

function History() {

    const [sessions, setSessions] = useState([]);

    useEffect(() => {

        axios
            .get("http://localhost:8080/api/session/user/${userId}")
            .then((response) => {
                setSessions(response.data);
            });

    }, []);

    return (
        <div className="history-page">

            <h2>Chat History</h2>

            <input
                type="text"
                placeholder="🔍 Search chats..."
                className="search-box"
            />

            {sessions.map((chat) => (

                <div
                    key={chat.sessionId}
                    className="history-card"
                >

                    <h4>{chat.title}</h4>

                    <p>
                        {new Date(
                            chat.createdAt
                        ).toLocaleString()}
                    </p>

                </div>

            ))}
        </div>
    );
}

export default History;*/
import { useEffect, useState } from "react";
import axios from "axios";

function History() {

    const [sessions, setSessions] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {

        const userId = localStorage.getItem("userId");
            ; // Replace with logged-in user ID

        axios
            .get(
                `http://localhost:8080/api/session/user/${userId}`
            )
            .then((response) => {

                console.log(response.data);

                setSessions(response.data);

            })
            .catch((error) => {

                console.error(
                    "Error loading history:",
                    error
                );

            });

    }, []);

    const filteredSessions =
        sessions.filter((session) =>
            (session.title || "Untitled Chat")
                .toLowerCase()
                .includes(searchTerm.toLowerCase())
        );

    return (

        <div className="history-page">

            <h2>Chat History</h2>

            <input
                type="text"
                placeholder="🔍 Search chats..."
                className="search-box"
                value={searchTerm}
                onChange={(e) =>
                    setSearchTerm(e.target.value)
                }
            />

            {filteredSessions.length === 0 ? (

                <p>No chat history found.</p>

            ) : (

                filteredSessions.map((chat) => (

                    <div
                        key={chat.id}
                        className="history-card"
                    >

                        <h4>
                            {
                                chat.title ||
                                "Untitled Chat"
                            }
                        </h4>

                        <p>
                            {
                                new Date(
                                    chat.createdAt
                                ).toLocaleString()
                            }
                        </p>

                    </div>

                ))

            )}

        </div>

    );
}

export default History;