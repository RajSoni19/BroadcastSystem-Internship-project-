import axios from "axios";
import axiosInstance from "../axiosInstance"

// ----------------------------------------------------------------- ALL IMPORTS -----------------------------------------------------------------

// export const getAllUsersApi = () => {
//     return axiosInstance.get('/auth/getAllusers')
// }
// ----------------------------------------------------------------- For Add raise query api -----------------------------------------------------------------

export const addRaiseQueryApi = (payload) => {
    return axiosInstance.post('/raise_query/submit-ticket/', payload)
};
// ----------------------------------------------------------------- For Get all submit ticket by user api -----------------------------------------------------------------

export const getTicketHistoryApi = (payload = {}) => {
//   const endpoint = `/contactus/get${params.toString() ? `?${params.toString()}` : ''}`;
const endpoint = '/raise_query/submit-ticket/'
  return axiosInstance.get(endpoint);
};
