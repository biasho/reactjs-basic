
import axios from "axios";
import { data } from "react-router-dom";
const registerNewUser = async (userData) => {
    return await axios.post("http://localhost:8080/api/v1/register", userData);
}
const loginUser = async (userData) => {
    return await axios.post("http://localhost:8080/api/v1/login", userData);

}
const deleteUser = async (userData) => {
    return await axios.delete("http://localhost:8080/api/v1/users/delete", { data: { id: userData.id } });

}
const fetchAllUsers = async (page, limit) => {
    return await axios.get(`http://localhost:8080/api/v1/users/read?page=${page}&limit=${limit}`);
}
const fetchGroup = async () => {
    return await axios.get(`http://localhost:8080/api/v1/group/read`);

}
export {
    registerNewUser, loginUser, fetchAllUsers, deleteUser,
    fetchGroup

}