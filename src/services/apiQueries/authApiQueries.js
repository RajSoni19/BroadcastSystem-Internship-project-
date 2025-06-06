// ---------------------------------------------------------------- TanStack API Queries ----------------------------------------------------------------

import { useMutation, useQuery } from '@tanstack/react-query';
import { forgotEmployeeIDApi, forgotPasswordApi, getAllUsersApi,  loginApi, signUpApi, twoFactorAuthOtpApi } from '../apiEndpoints/auth';
import axiosInstance from '../axiosInstance';
import { setCookie } from '../cookies';
import { encrypt } from '../crypto';
import { useDispatch } from 'react-redux';
import { setUser } from '../../store/slices/authSlice';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const TOKEN_KEY = 'auth_token';

//---------------------------------------------------------------- Mutation: Login ----------------------------------------------------------------

export const useLoginMutation = () => {
    const dispatch = useDispatch();

    return useMutation({
        mutationFn: async (credentials) => {
            console.log(credentials, "credentials-----------------------------------------")
            const res = await loginApi(credentials);
            console.log(res,"--------------------res")
            const token = res.data.access_token;
            const userData = res.data.user;
            console.log("pppppppppppppppppppppppp", token)

            if (token) {
                console.log("TOKEN")
                dispatch(setUser(userData));
                const encrypted = encrypt(token);
                setCookie(TOKEN_KEY, encrypted);
            }

            return res;
        },
    });
};

//---------------------------------------------------------------- Mutation: Two step verification otp send ----------------------------------------------------------------

export const useSendOtpMutation = () => {
    
    return useMutation({
        mutationFn: async (credentials) => {
            console.log("---------------- credentials", credentials)
            const res = await twoFactorAuthOtpApi(credentials);
            console.log("--------------- res", res);
            return res.data
        }
    });
};

//---------------------------------------------------------------- Mutation: Signup  ----------------------------------------------------------------

export const useSignupMutation = () => {
    const navigate = useNavigate();
    return useMutation({
        mutationFn: async (credentials) => {
            console.log("=========== muatation signup", credentials)
            const res = await signUpApi(credentials);
            console.log("=========== mutation response", res);
            return res.data;
        },
        onSuccess: () => {
      toast.success("Signup successfully.");
      navigate("/auth/login")
        },
        onError: () => {
      toast.error("signup failed." || error?.message);
        }
    });
};

//---------------------------------------------------------------- Mutation: Forgot Password  ----------------------------------------------------------------

export const useForgotPasswordMutation = () => {
    return useMutation({
        mutationFn: async (credentials) => {
            console.log("=========== muatation forgot password", credentials)
            const res = await forgotPasswordApi(credentials);
            console.log("=========== mutation response", res);
            return res.data;
        }
    });
};

//---------------------------------------------------------------- Mutation: Forgot Employee ID  ----------------------------------------------------------------

export const useForgotEmployeeIDMutation = () => {
    return useMutation({
        mutationFn: async (credentials) => {
            console.log("=========== muatation forgot employee", credentials)
            const res = await forgotEmployeeIDApi(credentials);
            console.log("=========== mutation response", res);
            return res.data;
        }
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
