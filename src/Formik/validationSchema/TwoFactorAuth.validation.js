import * as Yup from "yup";

export const validationSchema = Yup.object({
  number: Yup.string()
    .matches(/^[0-9]{10}$/, "Must be a valid 10-digit number")
    .required("Contact number is required"),

});

