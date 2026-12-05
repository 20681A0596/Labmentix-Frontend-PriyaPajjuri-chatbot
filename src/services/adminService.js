import API from "../utils/api";

export const getDashboardStats = () => {
    return API.get("/admin/dashboard");
};

export const getAllUsers = () => {
    return API.get("/admin/users");
};
