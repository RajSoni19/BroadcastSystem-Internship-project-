import { useMutation } from "@tanstack/react-query";
import { addRaiseQueryApi } from "../apiEndpoints/raiseQuery";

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