import * as Yup from 'yup';

const validationSchema = Yup.object({
  firstName: Yup.string().required('Required'),
  lastName: Yup.string().required('Required'),
  category: Yup.string(),
  address1: Yup.string(),
  address2: Yup.string(),
  city: Yup.string(),
  state: Yup.string(),
  zipcode: Yup.string(),
  country: Yup.string(),
  sms1: Yup.string(),
  sms2: Yup.string(),
  email: Yup.string().email('Invalid email'),
  whatsapp: Yup.string(),
  department: Yup.string().required('Required'),
  broadcastList: Yup.string(),
  subscribe: Yup.object({
    sms: Yup.boolean(),
    email: Yup.boolean(),
    whatsapp: Yup.boolean(),
  }),
});

export default validationSchema;
