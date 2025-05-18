// ---------------------------------------------------------------- TanStack API Queries ----------------------------------------------------------------

import { useMutation, useQuery } from '@tanstack/react-query';
import { getAllUsersApi } from '../apiEndpoints/auth';
import axiosInstance from '../axiosInstance';
import { setCookie } from '../cookies';
import { encrypt } from '../crypto';

const TOKEN_KEY = 'auth_token';

//---------------------------------------------------------------- Mutation: Login ----------------------------------------------------------------

export const useLoginMutation = () =>
    useMutation({
        mutationFn: async (credentials) => {
            const res = await axiosInstance.post(API_ENDPOINTS.LOGIN, credentials);
            const token = res.data.token;
            if (token) {
                const encrypted = encrypt(token);
                setCookie(TOKEN_KEY, encrypted);
            }
            return res.data;
        },
    });

// ---------------------------------------------------------------- Query: Get User ----------------------------------------------------------------

export const useUserQuery = () =>
    useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            const res = await axiosInstance.get(getAllUsersApi);
            return res.data;
        },
    });
