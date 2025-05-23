import * as Yup from "yup";

export const validationSchema = Yup.object().shape({
  phoneNumber: Yup.string()
    .required('Mobile Number is required')
    .matches(
      /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/,
      'Invalid mobile number format'
    )
    .min(10, 'Mobile number must be at least 10 digits')
    .max(15, 'Mobile number cannot exceed 15 digits'),
});

