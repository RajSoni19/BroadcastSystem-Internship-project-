
// ------------------------- ALL IMPORTS -----------------

import React from "react";
import img from "../../../assets/images/authimg.png";
import usflag from "../../../assets/images/usflag.svg"; 
import circlebig from "../../../assets/images/circle1.png";
import { useFormik } from "formik";
import circlesmall from "../../../assets/images/circle2.png";
import { initialValues } from "../../../Formik/initialValues/TwoFactorAuth.intialValues";
import { validationSchema } from "../../../Formik/validationSchema/TwoFactorAuth.validation";


const TwoFactorAuth = () => {
  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: validationSchema,
    onSubmit: (values) => {
      console.log("done");
    },
  });

  return (
    <>
      {/*-------------------------Main page-----------------*/}
      <div className="w-full h-screen bg-white relative overflow-hidden">
        {" "}
             
        <div className="flex justify-between">
          {/*-------------------------Top circle images-----------------*/}
          <img
            src={circlesmall}
            className="w-[7%] h-[7%] rotate-90 ml-10 mt-[-110px]"
          />
          <img
            src={circlesmall}
            className="w-[7%] h-[7%] rotate-90 mr-[40px] mt-[-110px]"
          />
        </div>
        {/*-------------------------Mid circle image-----------------*/}
        <div className="z-0">
          <img src={circlebig} className="rotate-180 mt-[20%]" />
        </div>
        {/*-------------------------Content-----------------*/}
        <div className="flex flex-col items-center justify-center h-[95%] mt-[-15%] px-6 z-10">
          <form
            onSubmit={formik.handleSubmit}
            className="w-full space-y-6 mt-[-85%] ml-[50%] font-Montserrat text-[500]"
          >
            <div className="flex justify-center flex-col">
              <p className="font-medium text-4xl">
                Secure your account with two-factor authentication
              </p>
              <p className="text-2xl text-black font-normal mt-2">
                Enter a mobile phone you would like to use for SMS verification.
              </p>
            </div>

            <div className="space-y-2 font-Montserrat">
              <label
                htmlFor="mobileNo"
                className="block text-sm font-medium text-grey-font"
              >
                Mobile No. *
              </label>
              <div className="flex flex-col gap-4">
                <div className="w-[30%] flex items-center border border-bordercolor bg-gray rounded-md focus-within:ring-2 focus-within:ring-tertiary">
                  <img src={usflag} alt="US Flag" className="w-6 h-auto ml-3" />
                  <span className="ml-2 text-grey-font">+1</span>
                  <input
                    id="mobileNo"
                    type="tel"
                    className="flex-grow px-3 py-2 focus:outline-none bg-transparent"
                    placeholder=""
                    {...formik.getFieldProps("mobileNo")}
                  />
                </div>
                {formik.touched.mobileNo && formik.errors.mobileNo ? (
                  <div className="text-red-500 text-sm">
                    {formik.errors.mobileNo}
                  </div>
                ) : null}
                <button
                  type="submit"
                  className="w-[10%] bg-tertiary text-white px-2 py-2 rounded font-[700] font-Montserrat"
                  disabled={formik.isSubmitting}
                >
                  <a href="../twofactorauth1">Send Code via SMS</a>
                </button>
              </div>
            </div>
          </form>
        </div>
        <div className=" w-full flex justify-end z-10 mt-[-60%] ml-[-5%]">
          <img src={img} alt="" className="w-120 h-120" />
        </div>
        <div className="flex justify-center">
          <img
            src={circlesmall}
            className="w-[7%] h-[7%] rotate-270 mt-[30px] ml-10 mr-[30%]"
          />
        </div>
      </div>
    </>
  );
};

export default TwoFactorAuth;
