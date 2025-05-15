import axios from 'axios';
import Cookies from 'js-cookie';
import CryptoJS from 'crypto-js';
import { encryptData, decryptData } from './crypto';  

const axiosInstance = axios.create({
    baseURL: import.meta.env.API_BASE_URL, 
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor for request to add Authorization token if available
axiosInstance.interceptors.request.use((config) => {
    const encryptedToken = Cookies.get('auth_token');
    if (encryptedToken) {
        const token = decryptData(encryptedToken);  // Decrypt token using CryptoJS
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    }
    return config;
});

// Interceptor for response (you can handle errors here)
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Handle Unauthorized errors (e.g., redirect to login page)
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;
