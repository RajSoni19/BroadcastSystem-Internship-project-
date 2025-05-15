import axiosInstance from "../axiosInstance"

export const getAllUsersApi = () => {
    return axiosInstance.get('/auth/getAllusers')
}