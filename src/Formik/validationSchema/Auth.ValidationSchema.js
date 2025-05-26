import * as Yup from 'yup';

export const UserValidationSchema = Yup.object().shape({
    // role: Yup.string().required("Please select a role"),
    org_account_id: Yup.string().required("Please enter your organization account ID"),
    org_name: Yup.string().required("Please enter your organization name"),
    first_name: Yup.string().required("Please enter your first name"),
    last_name: Yup.string().required("Please enter your last name"),
    mobile: Yup.string().required("Please enter your mobile no."),
    email: Yup.string().email("Invalid email").required("Please enter your email"),
    job_title: Yup.string().required("Please enter your job title"),
    password: Yup.string().min(6, "Password must be at least 6 characters").required("Please enter your password"),
    confirm_password: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords must match")
        .required("Please enter your password"),
});

export const AdminValidationSchema = Yup.object().shape({
    // org_account_id: Yup.string().required("Please enter your organization account ID"),
    org_name: Yup.string().required("Please enter your organization name"),
    first_name: Yup.string().required("Please enter your first name"),
    last_name: Yup.string().required("Please enter your last name"),
    mobile: Yup.string().required("Please enter your mobile no."),
    email: Yup.string().email("Invalid email").required("Please enter your email"),
    job_title: Yup.string().required("Please enter your job title"),
    password: Yup.string().min(6, "Password must be at least 6 characters").required("Please enter your password"),
    confirm_password: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords must match")
        .required("Please enter your password"),
});