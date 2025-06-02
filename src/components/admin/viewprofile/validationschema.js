import * as Yup from 'yup';

export const userProfileValidation = Yup.object().shape({
  firstName: Yup.string().required('First Name is required'),
  lastName: Yup.string().required('Last Name is required'),
  mobile: Yup.string()
    .required('Mobile number is required')
    .matches(/^[0-9]+$/, 'Only numbers allowed')
    .min(10, 'Must be at least 10 digits'),
  organization: Yup.string().required('Please Enter Organization Name'),
  jobTitle: Yup.string().required('Job Title is required'),
  userId: Yup.string().required('User ID is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  oldPassword: Yup.string(),
  newPassword: Yup.string().min(6, 'Minimum 6 characters'),
  confirmPassword: Yup.string().oneOf([Yup.ref('newPassword'), null], 'Passwords must match'),
});
