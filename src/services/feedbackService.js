import API from "../utils/api";

export const submitFeedback =
    (data)=>{

        return API.post(
            "/feedback",
            data
        );
    };