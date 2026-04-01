
//import axios from "axios";
//import { data } from "react-router-dom";
import axios from "../setup/axios";
const registerNewUser = async (userData) => {
    return await axios.post("/api/v1/register", userData);
}
const loginUser = async (userData) => {
    return await axios.post("/api/v1/login", userData);

}
const deleteUser = async (userData) => {
    return await axios.delete("/api/v1/users/delete", { data: { id: userData.id } });

}
const fetchAllUsers = async (page, limit) => {
    return await axios.get(`/api/v1/users/read?page=${page}&limit=${limit}`);
}
const createNewUser = async (userData) => {
    return await axios.post("/api/v1/users/create", { ...userData });

}
const fetchGroup = async () => {
    return await axios.get(`/api/v1/group/read`);

}
const updateCurrentUser = async (userData) => {
    return await axios.put("/api/v1/users/update", { ...userData });

}
export {
    registerNewUser, loginUser, fetchAllUsers, deleteUser,
    fetchGroup, createNewUser, updateCurrentUser

}