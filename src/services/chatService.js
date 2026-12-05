import API from "../utils/api";

export const askQuestion =
    (data)=>{

        return API.post(
            "/chat/ask",
            data
        );
    };