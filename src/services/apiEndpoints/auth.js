import axios from "axios";
import axiosInstance from "../axiosInstance"

// ----------------------------------------------------------------- ALL IMPORTS -----------------------------------------------------------------


// ----------------------------------------------------------------- For Get all user api-----------------------------------------------------------------

export const getAllUsersApi = () => {
    return axiosInstance.get('/auth/getAllusers')
}
// ----------------------------------------------------------------- For LOGIN api -----------------------------------------------------------------

// export const loginApi = (payload) => {
//     return axios.post('/auth/login', payload);
// };
export const loginApi = (payload) => {
    return axios.post(`${import.meta.env.VITE_API_BASE_URL}/auth/login`, payload);
};

// ----------------------------------------------------------------- For two step verification otp send api -----------------------------------------------------------------

export const twoFactorAuthOtpApi = (payload) => {
    console.log("----------------------- two factor auth api",payload )
    return axiosInstance.post('/auth/two-factor-auth-otp', payload)
}; 

// ----------------------------------------------------------------- For signup api -----------------------------------------------------------------

export const signUpApi = (payload) => {
    console.log("------------------- signup api", payload)
    // return axiosInstance.post('/auth/signup', payload)
    return axios.post(`${import.meta.env.VITE_API_BASE_URL}/auth/signup`, payload);
};

// ----------------------------------------------------------------- For forgot password api -----------------------------------------------------------------

export const forgotPasswordApi = (payload) => {
    console.log("------------------- forgot password api", payload)
    // return axiosInstance.post('/auth/forgot-password', payload)
    return axios.post(`${import.meta.env.VITE_API_BASE_URL}/auth/forgot-password`, payload);
};

// ----------------------------------------------------------------- For forgot employee id api -----------------------------------------------------------------

export const forgotEmployeeIDApi = (payload) => {
    console.log("------------------- forgot employee api", payload)
    // return axiosInstance.post('/auth/forgot-user-id', payload)
    // return axios.post(`${import.meta.env.VITE_API_BASE_URL}/auth/forgot-user-id`, payload);
};