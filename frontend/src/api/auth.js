import api from "./axios";

export const login = async (credentials) => {
const response = await api.post("/auth/signin", credentials);
return response.data;
};

export const signup = async (data) => {
const response = await api.post("/auth/signup", data);
return response.data;
};