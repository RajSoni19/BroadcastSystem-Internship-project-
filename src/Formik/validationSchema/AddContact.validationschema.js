import * as Yup from 'yup';

const validationSchema = Yup.object({
  firstName: Yup.string().required('First Name is Required'),
  lastName: Yup.string().required('Last Name is Required'),
  category: Yup.string().required('Please Enter Category'),
  address1: Yup.string().required('Address is Required'),
  address2: Yup.string(),
  city: Yup.string().required('Please Enter City'),
  state: Yup.string().required('Please Enter State'),
  zipcode: Yup.string().required('Zipcode is Required'),
  country: Yup.string().required('Enter Country'),
  sms1: Yup.string().required('Please Enter Number').matches(/^[0-9]{10}$/, "Must be a valid 10-digit number"),
  sms2: Yup.string().matches(/^[0-9]{10}$/, "Must be a valid 10-digit number"),
  email: Yup.string().email('Invalid email').required('Enter Email'),
  whatsapp: Yup.string().required('Whatsapp Number is Required').matches(/^[0-9]{10}$/, "Must be a valid 10-digit number"),
  department: Yup.string().required('Department is Required'),
  broadcastList: Yup.string(),
  subscribe: Yup.object({
    sms: Yup.boolean(),
    email: Yup.boolean(),
    whatsapp: Yup.boolean(),
  }),
});

export default validationSchema;
