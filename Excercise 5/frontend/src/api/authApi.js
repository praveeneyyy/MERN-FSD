import api from "./axiosClient";
export const registerUser=values=>api.post("/auth/register",values);
export const loginUser=values=>api.post("/auth/login",values);
export const getMe=()=>api.get("/auth/me");
export const logoutUser=()=>api.post("/auth/logout");
