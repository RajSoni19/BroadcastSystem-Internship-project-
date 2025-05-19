import * as Yup from "yup";

export const validationSchema = Yup.object().shape({
  balance: Yup.number()
    .typeError("Amount must be a number")
    .min(20, "Minimum amount is $20")
    .max(2000, "Maximum amount is $2000")
    .required("Billing amount is required"),
});

