import * as Yup from 'yup';

export const validationSchema = Yup.object().shape({
  code1: Yup.string()
    .required('Required')
    .matches(/^\d$/, 'Must be a digit'),
  code2: Yup.string()
    .required('Required')
    .matches(/^\d$/, 'Must be a digit'),
  code3: Yup.string()
    .required('Required')
    .matches(/^\d$/, 'Must be a digit'),
  code4: Yup.string()
    .required('Required')
    .matches(/^\d$/, 'Must be a digit'),
});