import axiosInstance from "../axiosInstance"

export const getAllUsersApi = () => {
    return axiosInstance.get('/auth/getAllusers')
}

export const loginApi = (payload) => {
    return axiosInstance.post('/auth/login', payload);
};
