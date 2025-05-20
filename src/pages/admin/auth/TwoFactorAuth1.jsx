{
  /*-------------------------ALL IMPORTS-----------------*/
}
import React from "react";
import img from "../../../assets/images/authimg.png";
import usflag from "../../../assets/images/usflag.svg"; // Ensure this path is correct
import circlebig from "../../../assets/images/circle1.png";
import { useFormik } from "formik";
import circlesmall from "../../../assets/images/circle2.png";
import { initialValues } from "../../../Formik/initialValues/TwoFactorAuth.intialValues";
import { validationSchema } from "../../../Formik/validationSchema/TwoFactorAuth.validation";

const TwoFactorAuth1 = () => {
  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: validationSchema,
    onSubmit: (values) => {
      console.log("Form submitted:", values);
      alert(`Sending SMS code to: ${values.mobileNo}`);
    },
  });

  return (
    <>
      {/*-------------------------Main page-----------------*/}
      <div className="w-full h-screen bg-white relative overflow-hidden">
        {" "}
             
        <div className="flex justify-between z-0">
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
                Enter your verification code
              </p>
              <p className="text-2xl text-black font-normal mt-2">
                Input the verification code we sent to +1 - XXX-XXX-1234
              </p>
            </div>

            <div className="space-y-4  flex flex-col">
              {/*-------------------------Input field-----------------*/}
              <div className="flex gap-5">

                <input
                  type="text"
                  maxLength="1"
                  className="w-14 h-14 text-center text-2xl border border-bordercolor rounded focus:outline-none focus:ring-2 focus:ring-tertiary"
                />
                <input
                  type="text"
                  maxLength="1"
                  className="w-14 h-14 text-center text-2xl border border-bordercolor rounded focus:outline-none focus:ring-2 focus:ring-tertiary"
                />
                <input
                  type="text"
                  maxLength="1"
                  className="w-14 h-14 text-center text-2xl border border-bordercolor rounded focus:outline-none focus:ring-2 focus:ring-tertiary"
                />
                <input
                  type="text"
                  maxLength="1"
                  className="w-14 h-14 text-center text-2xl border border-bordercolor rounded focus:outline-none focus:ring-2 focus:ring-tertiary"
                />
              </div>
              {/*-------------------------Buttons-----------------*/}

              <div className="flex  gap-4  ml-[-%] font-Monteserrat">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-6 py-2 rounded font-semibold cursor-pointer"
                >
                  Verify
                </button>
                <button
                  type="button"
                  className="border border-blue-600 text-blue-600 px-6 py-2 rounded cursor-pointer font-semibold"
                >
                  Resend Code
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

export default TwoFactorAuth1;
