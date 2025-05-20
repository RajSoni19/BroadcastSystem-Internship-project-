// ---------------------------------------------------------------- TanStack API Queries ----------------------------------------------------------------

import { useMutation, useQuery } from '@tanstack/react-query';
import { getAllUsersApi, loginApi } from '../apiEndpoints/auth';
import axiosInstance from '../axiosInstance';
import { setCookie } from '../cookies';
import { encrypt } from '../crypto';
import { useDispatch } from 'react-redux';

const TOKEN_KEY = 'auth_token';

//---------------------------------------------------------------- Mutation: Login ----------------------------------------------------------------

export const useLoginMutation = () => {
    const dispatch = useDispatch();

    return useMutation({
        mutationFn: async (credentials) => {
            console.log(credentials, "credentials-----------------------------------------")
            const res = await loginApi(credentials);
            console.log(res,"--------------------res")
            const token = res.data.token;
            const userData = res.data.user;

            if (token) {
                const encrypted = encrypt(token);
                setCookie(TOKEN_KEY, encrypted);
                dispatch(setUser(userData));
            }

            return res.data;
        },
    });
};

// ---------------------------------------------------------------- Query: Get User ----------------------------------------------------------------

export const useUserQuery = () =>
    useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            const res = await axiosInstance.get(getAllUsersApi);
            return res.data;
        },
    });
