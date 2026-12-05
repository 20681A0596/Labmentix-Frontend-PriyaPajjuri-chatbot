import API from "../utils/api";

// Create New Session
export const createSession = (data) => {

    return API.post(
        "/session/create",
        data
    );
};

// Get User Sessions
export const getUserSessions = (
    userId
) => {

    return API.get(
        `/session/user/${userId}`
    );
};

// Get Session Messages
export const getSessionHistory = (
    sessionId
) => {

    return API.get(
        `/chat/history/${sessionId}`
    );
};

export const deleteSession = (
    sessionId
) => {

    return API.delete(
        `/session/${sessionId}`
    );
};