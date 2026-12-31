import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:8080"
});

export const registerUser = (user) => {
    return API.post("/auth/register", user);
};

export const loginUser = (user) => {
    return API.post("/auth/login", user);
};