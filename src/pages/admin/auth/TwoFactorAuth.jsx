// ------------------------- ALL IMPORTS -----------------

import React from "react";
import img from "../../../assets/images/authimg.png";
import usflag from "../../../assets/icons/usflag.svg";
import circlebig from "../../../assets/images/circle1.png";
import { useFormik } from "formik";
import circlesmall from "../../../assets/images/circle2.png";
import { initialValues } from "../../../Formik/initialValues/TwoFactorAuth.initialValues";
import { validationSchema } from "../../../Formik/validationSchema/TwoFactorAuth.validation";
import { useSelector } from "react-redux";
import { useSendOtpMutation } from "../../../services/apiQueries/authApiQueries";
import toast from "react-hot-toast";

const TwoFactorAuth = () => {
// ---------------------------------------------------------------- Integration code ------------------------------------------------------

  const user  = useSelector((state) => state.auth.user);
  console.log("pppppppppp", user)

  const sendOTPMutation = useSendOtpMutation();

  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      try {
        await sendOTPMutation.mutateAsync(values);
        toast.success("Otp send successfully");
      } catch (error) {
      toast.error(error.response?.data?.message || 'OTP send failed!');
      }
    },
  });
// ---------------------------------------------------------------- Integration code ------------------------------------------------------
  return (
    <>
      {/*-------------------------Main page-----------------*/}
      <div className="w-full h-screen bg-white relative overflow-hidden">
             
        <div className="flex justify-between mt-[-5%]">
          {/*-------------------------Top circle images-----------------*/}
          <img src={circlesmall} className="w-[7%] h-[7%] rotate-90 ml-10" />
          <img
            src={circlesmall}
            className="w-[7%] h-[7%] rotate-90 mr-[32px] "
          />
        </div>
        {/*-------------------------Mid circle image-----------------*/}
        <div className="z-0">
          <img src={circlebig} className="rotate-180 mt-[20%]" />
        </div>
        {/*-------------------------Content-----------------*/}
        <div className="w-full flex justify-center mt-[-35%]">
          <div className="flex flex-col items-start px-6 gap-2">
            <form
              onSubmit={formik.handleSubmit}
              className="w-full space-y-6 font-Montserrat font-medium"
            >
              {/*------------------------------Title----------------------------*/}
              <div className="flex justify-center flex-col">
                <p className="font-medium text-4xl text-black">
                  Secure your account with two-factor authentication
                </p>
                <p className="text-2xl font-normal ">
                  Enter a mobile phone you would like to use for SMS
                  verification.
                </p>
              </div>

              {/*------------------------------Input field----------------------------*/}

              <div className="py-1 font-Montserrat">
                <label
                  htmlFor="phoneNumber"
                  className="block text-sm font-medium text-grey-font"
                >
                  Mobile No.<span className="text-red"> *</span>
                </label>
                <div className="flex flex-col gap-40px">
                  <div className="w-[30%] flex items-center border border-bordercolor bg-gray rounded-md focus-within:ring-2 focus-within:ring-tertiary">
                    <img
                      src={usflag}
                      alt="US Flag"
                      className="w-6 h-auto ml-3"
                    />
                    <span className="ml-2 text-grey-font">+1</span>
                    <input
                      id="phoneNumber"
                      type="tel"
                      className="flex-grow px-3 py-2 focus:outline-none bg-transparent"
                      placeholder=""
                      {...formik.getFieldProps("phoneNumber")}
                    />
                  </div>
                  {formik.touched.phoneNumber && formik.errors.phoneNumber ? (
                    <div className="text-red-500 text-sm">
                      {formik.errors.phoneNumber}
                    </div>
                  ) : null}
                  {/*------------------------------Button----------------------------*/}
                  <div className="flex items-start">
                    <button
                    type="submit"
                    className=" bg-tertiary text-white px-2 py-2 rounded font-bold font-Montserrat text-lg"
                    disabled={formik.isSubmitting}
                  >
                    Send Code via SMS
                  </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
        {/*------------------------------Large image----------------------------*/}
        <div className=" w-full flex justify-end absolute right-25">
          <img src={img} alt="" className="w-120 h-120" />
        </div>
        {/*------------------------------Cricle small image----------------------------*/}
        <div className="flex justify-center mt-[22.5%] ml-[-20%]">
          <img
            src={circlesmall}
            className="w-[7%] h-[7%] rotate-270 "
          />
        </div>
      </div>
    </>
  );
};

export default TwoFactorAuth;
