// ---------------------------------------------------------------- All Imports ----------------------------------------------------------------

import axios from 'axios';
import { toast } from 'react-hot-toast';
import { getCookie } from './cookies';
import { decrypt } from './crypto';

// ---------------------------------------------------------------- Axios Instance Configuration ----------------------------------------------------------------

const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL, 
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true,
});

// ---------------------------------------------------------------- Request Interceptor (Attach Token) ----------------------------------------------------------------

axiosInstance.interceptors.request.use(
    (config) => {
        const encryptedToken = getCookie('auth_token');
        if (encryptedToken) {
            const token = decrypt(encryptedToken);
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        }
         // Automatically detect if FormData is being sent
        if (config.data instanceof FormData) {
            // Remove manually set content-type so browser sets the correct boundary
            delete config.headers['Content-Type'];
        }
        
        return config;
    },
    (error) => {
        toast.error('Request failed to send!');
        return Promise.reject(error);
    }
);
// ---------------------------------------------------------------- Response Interceptor (Global Success/Error Handling) ----------------------------------------------------------------

axiosInstance.interceptors.response.use(
    (response) => {
        // Optional: toast.success on certain methods if needed
        return response;
    },
    (error) => {
        const status = error.response?.status;
        const message = error.response?.data?.message || 'An error occurred';

        if (status === 401) {
            toast.error('Unauthorized. Please log in again.');
            // Optional: redirect to login
            // window.location.href = '/auth/login';
        } else {
            toast.error(message);
        }

        return Promise.reject(error);
    }
);

// ---------------------------------------------------------------- Export ----------------------------------------------------------------

export default axiosInstance;
