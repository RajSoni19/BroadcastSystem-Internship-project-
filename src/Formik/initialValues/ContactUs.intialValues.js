export const initialValues = (user) => ({
  name: user?.first_name || '',
  email: user?.email || '',
  number: user?.number || '',
  message: '', 
});
