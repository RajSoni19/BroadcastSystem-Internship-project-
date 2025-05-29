// ----------------------------------------- All Imports -------------------------------------------------
import React from "react";
import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { initialValues } from "../../Formik/initialValues/ResetPassword.initialvalues";
import { validationSchema } from "../../Formik/validationSchema/ResetPassword.validation";
import closeEye from "../../assets/icons/closeEye.svg";
import openEye from "../../assets/icons/openEye.svg";

// ------------------------------------- state variables -------------------------------------------
const ResetPassword = () => {
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const toggleNewPasswordVisibility = () => {
    setShowNewPassword((prev) => !prev);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword((prev) => !prev);
  };

  {/* ----------------------------------------Reset Password ---------------------------------------*/}

  return (
    <div className="flex font-Montserrat w-full items-center justify-center tablet:px-4 mobile:px-0">
      <div className="w-full mobile:p-0 tablet:p-8 rounded-md">
        <h2 className="mobile:text-[18px] tablet:text-[24px] laptop:text-[40px] font-semibold text-center text-white mb-2">
          Reset Password
        </h2>
        <p className="text-[clamp(14px,2.1vw,16px)] text-center text-white mb-6">
          Please reset your password
        </p>

        {/* ----------------------------------------Formik for Form ---------------------------------------*/}

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
        >
          {() => (
            <Form className="flex flex-col gap-6 mt-10">
              {/* ----------------------------------New Password--------------------------------------- */}

              <div className="relative">
                <Field
                  name="newPassword"
                  type={showNewPassword ? "text" : "password"}
                  placeholder="New Password"
                  className="w-full px-4 py-3 bg-white rounded-md focus:border-0 focus:outline-0 focus:ring-0 text-[clamp(14px,2.1vw,16px)]"
                />
                <ErrorMessage
                  name="newPassword"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
                <span
                  className="absolute right-3 top-4 cursor-pointer"
                  onClick={toggleNewPasswordVisibility}
                >
                  {!showNewPassword ? (
                    <img src={closeEye} />
                  ) : (
                    <img src={openEye} />
                  )}
                </span>
              </div>
              {/* -------------------------------Confirm Password------------------------------------------ */}
              <div className="relative">
                <Field
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm Password"
                  className="w-full px-4 py-3 bg-white rounded-md focus:border-0 focus:outline-0 focus:ring-0 text-[clamp(14px,2.1vw,16px)]"
                />
                <ErrorMessage
                  name="confirmPassword"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
                <span
                  className="absolute right-3 top-4 cursor-pointer"
                  onClick={toggleConfirmPasswordVisibility}
                >
                  {!showConfirmPassword ? (
                    <img src={closeEye} />
                  ) : (
                    <img src={openEye} />
                  )}
                </span>
              </div>

              {/* ------------------------ Resset Password button ------------------------------------ */}

              <button
                type="submit"
                className="w-full py-2 mt-4 text-lg bg-white text-tertiary font-bold rounded-md hover:bg-tertiary hover:text-white transition duration-200"
              >
                Reset Password
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default ResetPassword;
