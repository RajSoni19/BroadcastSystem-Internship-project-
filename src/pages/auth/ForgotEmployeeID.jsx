// ------------------------------------ All Imports ----------------------------------
import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { validationSchema } from "../../Formik/validationSchema/ForgotPassword.validation";
import { initialValues } from "../../Formik/initialValues/ForgotPassword.initialvalues";
import { Link } from "react-router-dom";
import { useForgotEmployeeIDMutation } from "../../services/apiQueries/authApiQueries";
import toast from "react-hot-toast";

{ /* ----------------------------- Forgot Employee Id --------------------------------------- */}

const ForgotEmployeeID = () => {

  const forgotEmployeeIDMutation = useForgotEmployeeIDMutation();

    const handleSubmit = async (values) => {
      console.log("----------------", values);
    try {
      await forgotEmployeeIDMutation.mutateAsync(values);
      toast.success('Employee ID will be sent to mail!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'failed!');
    }
  };

  return (
    <div className="flex font-Montserrat w-full items-center justify-center mobile:px-0 tablet:px-4">
      <div className="w-full mobile:p-0 tablet:p-8 rounded-md">
        {/* ----------------------------- Heading -------------------------------------------- */}

        <h2 className="mobile:text-[18px] tablet:text-[24px] laptop:text-[40px] font-semibold text-center text-white mb-2">
          Forgot Employee ID?
        </h2>
        <p className="text-[clamp(14px,2.1vw,16px)] text-center text-white mb-6 font-medium">
          Enter the email address associated with your account.
        </p>

        {/* -------------------------------- Formik email  ------------------------------------------ */}

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {() => (
            <Form className="flex flex-col gap-10 mt-10">
              <Field
                name="email"
                type="email"
                placeholder="Email ID"
                className="w-full px-4 py-3 bg-white rounded-md focus:border-0 focus:outline-0 focus:ring-0"
              />
              <ErrorMessage
                name="email"
                component="div"
                className="text-red text-sm mt-1"
              />

              {/* --------------------------------Send Button--------------------------------------------- */}
              <button
                type="submit"
                className="w-full py-2 text-lg bg-white text-tertiary font-bold rounded-md border border-transparent hover:border-white hover:bg-tertiary hover:text-white transition duration-200 "
              >
                Send
              </button>
            </Form>
          )}
        </Formik>

        <p className="text-center font-medium text-base text-white mt-8">
          Back To{" "}
          <Link to="/auth/login" className="font-extrabold hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotEmployeeID;
