/*******import yup library******** */
import * as Yup from 'yup'

/*******Code for Validation of Add User Form********* */
export const addvalidation = Yup.object({
    First_name: Yup.string().min(2, 'First Name must be at least 2 characters').required('Enter your First Name'),
    Last_name: Yup.string().min(2, ' Last Name must be at least 2 characters').required('Enter your Last Name'),
    email: Yup.string().email('Invalid email').required('Enter your email'),
    mob_no : Yup.string().matches(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number').required('Mobile number is required'),
});