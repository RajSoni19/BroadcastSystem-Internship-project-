import axios from "axios";
import axiosInstance from "../axiosInstance"

// ----------------------------------------------------------------- ALL IMPORTS -----------------------------------------------------------------

// export const getAllUsersApi = () => {
//     return axiosInstance.get('/auth/getAllusers')
// }
// ----------------------------------------------------------------- For Add contact us api -----------------------------------------------------------------

export const addContactUsApi = (payload) => {
    // return axios.post(`${import.meta.env.VITE_API_BASE_URL}/contact_us/contact/`, payload);
    return axiosInstance.post('/contact_us/contact-us/', payload)
};