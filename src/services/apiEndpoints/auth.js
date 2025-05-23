import axiosInstance from "../axiosInstance"

export const getAllUsersApi = () => {
    return axiosInstance.get('/auth/getAllusers')
}

export const loginApi = (payload) => {
    return axiosInstance.post('/auth/login', payload);
};

// ----------------------------------------------------------------- For two step verification otp send api -----------------------------------------------------------------

export const twoFactorAuthOtpApi = (payload) => {
    console.log("----------------------- api",payload )
    return axiosInstance.post('/auth/two-factor-auth-otp', payload)
}; 