import { useMutation } from "@tanstack/react-query";
import { addContactUsApi } from "../apiEndpoints/contactus";

//---------------------------------------------------------------- Mutation: Add contact us ----------------------------------------------------------------

export const useAddContactusMutation = () => {
    return useMutation({
        mutationFn: async (values) => {
            console.log("============ add contact us queries",values);
            const res = await addContactUsApi(values);
            console.log("---------- add contact us res", res);
            return res.data;
        },
    });
};