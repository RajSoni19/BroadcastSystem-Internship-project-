// ---------------------------------------------------------------- TanStack API Queries ----------------------------------------------------------------

import { useMutation, useQuery } from '@tanstack/react-query';
import { decrypt } from 'dotenv';
import { getAllUsersApi } from '../apiEndpoints/auth';
import axiosInstance from '../axiosInstance';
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
            const encryptedToken = getCookie(TOKEN_KEY);
            if (!encryptedToken) throw new Error('No token found');
            const token = decrypt(encryptedToken);

            const res = await axiosInstance.get(getAllUsersApi, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            return res.data;
        },
    });
