import { useMutation, useQuery } from "@tanstack/react-query";
import { addRaiseQueryApi, getTicketHistoryApi } from "../apiEndpoints/raiseQuery";

//---------------------------------------------------------------- Mutation: Add raise query  ----------------------------------------------------------------

export const useAddRaiseQueryMutation = () => {
    return useMutation({
        mutationFn: async (values) => {
            console.log("============ add raise query queries",values);
            const res = await addRaiseQueryApi(values);
            console.log("---------- add raise query  res", res);
            return res.data;
        },
    });
};

//---------------------------------------------------------------- Mutation: Get submit ticket history  ----------------------------------------------------------------

export const useGetTicketHistoryQuery = () => {
    return useQuery({
        queryKey: ['tickethistory'],
        queryFn: async () => {
            const res = await getTicketHistoryApi()
            return res.data
        }
    })
}