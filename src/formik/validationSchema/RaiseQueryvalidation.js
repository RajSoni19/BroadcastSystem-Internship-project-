/*-----------import yup library--------------*/
import * as Yup from 'yup'

/*----------------Code for Validation of Raise Query Form-------------------*/
export const validation = Yup.object({
    First_name: Yup.string().min(2, 'First Name must be at least 2 characters').required('Enter your First Name'),
    Last_name: Yup.string().min(2, ' Last Name must be at least 2 characters').required('Enter your Last Name'),
    email: Yup.string().email('Invalid email').required('Enter your email'),
    mob_no : Yup.string().matches(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number').required('Mobile number is required'),
    userId: Yup.string().min(2, 'User ID must be at least 2 digits').required('Enter your UserId'),
    problemType: Yup.string().required('Select a problem type'),
    priority: Yup.string().required('Select a priority'),
    subject: Yup.string().min(2, 'Subject must be at least 2 characters').required('Enter a subject'),
    description: Yup.string().min(5, 'Description must be at least 5 characters').required('Describe the problem'),
});