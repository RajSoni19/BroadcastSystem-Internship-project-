// -------------------------ALL IMPORTS----------------------------

import React, { useState } from "react";
import img from "../../../assets/images/authimg.png";
import circlebig from "../../../assets/images/circle1.png";
import { useFormik } from "formik";
import circlesmall from "../../../assets/images/circle2.png";
import { initialValues } from "../../../Formik/initialValues/TwoFactorAuth1.initialValues";
import { validationSchema } from "../../../Formik/validationSchema/TwoFactorAuth1.validation";
import clock from "../../../assets/icons/clock.svg";
import TwoFactorAuthPopUp from "../../../components/admin/models/TwoFactorAuthPopUp";

const TwoFactorAuth1 = () => {
  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: validationSchema,
    onSubmit: (values) => {
      const fullCode = `${values.code1}${values.code2}${values.code3}${values.code4}`;
      console.log("Verify", fullCode);
    },
  });

  const codeChangeHandler = (event) => {
    const { target } = event;
    const { value, name, maxLength } = target;

    formik.handleChange(event);

    if (value.length === maxLength) {
      const nextSibling = target.nextElementSibling;
      if (nextSibling && nextSibling.tagName === "INPUT") {
        nextSibling.focus();
      } else {
        target.blur();
      }
    }
  };

    const [openpopup, setopenpopup] = useState(true)
    
  return (
    <>

      {/*------------------------------Popup----------------------------*/}

      {openpopup && <TwoFactorAuthPopUp onClose={() => setopenpopup(false)}/>}

      {/*-------------------------Main page-------------------------*/}
      <div className="w-full h-screen bg-white relative overflow-hidden ">
        
           
        <div className="flex justify-between mt-[-5%]">
          {/*-------------------------Top circle images---------------------*/}
          <img src={circlesmall} className="w-[7%] h-[7%] rotate-90 ml-10 " />
          <img src={circlesmall} className="w-[7%] h-[7%] rotate-90 mr-[32px]" />
        </div>
        {/*-------------------------Mid circle image--------------------------*/}
        <div className="z-0">
          <img src={circlebig} className="rotate-180 mt-[20%]" />
        </div>
        {/*-------------------------Content---------------------------*/}
        <div className="w-full flex pl-[24%] mt-[-5.8%]">
          <div className="flex flex-col items-center h-[95%] px-6 ">
            <form
              onSubmit={formik.handleSubmit}
              className="w-full space-y-6 mt-[-85%] font-Montserrat font-medium"
            >
              <div className="flex justify-center text-black flex-col">
                <p className="font-medium text-4xl">
                  Enter your verification code
                </p>
                <p className="text-2xl  font-normal mt-2">
                  Input the verification code we sent to +1 - XXX-XXX-1234
                </p>
              </div>

              <div className="space-y-4 gap-5.5 py-3 flex flex-col">
                {/*-------------------------Input field------------------------*/}
                <div className="flex gap-5">
                  <input
                    type="text"
                    name="code1"
                    maxLength="1"
                    className="w-15 h-17 text-center text-2xl border border-bordercolor rounded focus:outline-none focus:ring-2 focus:ring-tertiary"
                    onChange={codeChangeHandler}
                    value={formik.values.code1 || ""}
                  />
                  <input
                    type="text"
                    name="code2"
                    maxLength="1"
                    className="w-15 h-17 text-center text-2xl border border-bordercolor rounded focus:outline-none focus:ring-2 focus:ring-tertiary"
                    onChange={codeChangeHandler}
                    value={formik.values.code2 || ""}
                  />
                  <input
                    type="text"
                    name="code3"
                    maxLength="1"
                    className="w-15 h-17 text-center text-2xl border border-bordercolor rounded focus:outline-none focus:ring-2 focus:ring-tertiary"
                    onChange={codeChangeHandler}
                    value={formik.values.code3 || ""}
                  />
                  <input
                    type="text"
                    name="code4"
                    maxLength="1"
                    className="w-15 h-17 text-center text-2xl border border-bordercolor rounded focus:outline-none focus:ring-2 focus:ring-tertiary"
                    onChange={codeChangeHandler}
                    value={formik.values.code4 || ""}
                  />
                </div>

                {/*-------------------------Error logic------------------------------*/}

                {(formik.touched.code1 && formik.errors.code1) ||
                (formik.touched.code2 && formik.errors.code2) ||
                (formik.touched.code3 && formik.errors.code3) ||
                (formik.touched.code4 && formik.errors.code4) ? (
                  <div className="text-red text-sm">
                    {(formik.touched.code1 && formik.errors.code1) ||
                      (formik.touched.code2 && formik.errors.code2) ||
                      (formik.touched.code3 && formik.errors.code3) ||
                      (formik.touched.code4 && formik.errors.code4)}
                  </div>
                ) : null}

                {/*------------------------------Buttons----------------------------*/}
                <div className="flex gap-50px items-center">
                  <div className="flex gap-normal font-Monteserrat">
                    <button
                      type="submit"
                      className="bg-tertiary text-white px-6 py-2 rounded font-bold cursor-pointer text-lg"

                      onClick={() => {setopenpopup(true)}}
                    >
                      Verify
                    </button>
                    <button
                      type="button"
                      className="border border-tertiary text-tertiary px-6 py-2 rounded cursor-pointer font-bold text-lg"
                    >
                      Resend Code
                    </button>
                  </div>
                  <div className="flex items-center font-Montserrat gap-1 text-xl text-grey-font">
                    <img src={clock} className="w-5 h-4"></img>
                    <p>00:01:00</p>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
        {/*------------------------------Large image----------------------------*/}
        <div className=" w-full flex justify-end z-10 ml-[-5%] mt-[-15.8%]">
          <img src={img} alt="" className="w-120 h-120" />
        </div>
        {/*------------------------------Cricle small image----------------------------*/}
        <div className="flex justify-center">
          <img
            src={circlesmall}
            className="w-[7%] h-[7%] rotate-270 mt-[-30px] ml-10 mr-[30%]"
          />
        </div>
      </div>
    </>
  );
};

export default TwoFactorAuth1;
