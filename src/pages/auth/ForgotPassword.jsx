import React from "react";
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';

const ForgotPassword = () => {
    const initialValues = {
    email: '',
  };

  const validationSchema = Yup.object({
    email: Yup.string()
      .email('Invalid email format')
      .required('Email is required'),
  });

  const onSubmit = (values) => {};
  return (
    <div className="flex justify-center flex-col items-center">
      <p className="text-40 font-semibold text-white font-Montserrat">
        Forgot Password?
      </p>
      <p className="text-base font-medium text-white font-Montserrat">
        Enter the email address associated with your account.
      </p>

      <div className="w-full flex flex-col gap-5">
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        <Form className="">
          <div>
            <Field
              type="email"
              name="email"
              id="email"
              placeholder='Email Id'
              className="w-full px-3 py-2 rounded bg-white h-full"
            />
            <ErrorMessage
              name="email"
              component="div"
              className="text-red text-sm mt-1"
            />
          </div>

          <button
            type="submit"
            className="px-4 py-2 bg-white text-tertiary rounded w-full"
          >
            Send
          </button>
        </Form>
      </Formik>
    </div>

      
    </div>
  );
};

export default ForgotPassword;
