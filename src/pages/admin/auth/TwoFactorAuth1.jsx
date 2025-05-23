// -------------------------ALL IMPORTS----------------------------

import React, { useState } from "react";
import img from "../../../assets/images/authimg.png";
import circlebig from "../../../assets/images/circle1.png";
import { Formik, Field, Form, ErrorMessage } from "formik"; // Import Formik components
import circlesmall from "../../../assets/images/circle2.png";
import { initialValues } from "../../../Formik/initialValues/TwoFactorAuth1.initialValues";
import { validationSchema } from "../../../Formik/validationSchema/TwoFactorAuth1.validation";
import clock from "../../../assets/icons/clock.svg";
import TwoFactorAuthPopUp from "../../../components/admin/models/TwoFactorAuthPopUp";

const TwoFactorAuth1 = () => {
  const [openpopup, setopenpopup] = useState(true);

  const handleSubmit = (values, { setSubmitting }) => {
    const fullCode = `${values.code1}${values.code2}${values.code3}${values.code4}`;
    console.log("Verify", fullCode);
    setSubmitting(false);
    setopenpopup(true); // Open popup on submission
  };

  const codeChangeHandler = (event, formikSetFieldValue) => {
    const { target } = event;
    const { value, name, maxLength } = target;

    formikSetFieldValue(name, value); // Update Formik state directly

    if (value.length === maxLength) {
      const nextSibling = target.nextElementSibling;
      if (nextSibling && nextSibling.tagName === "INPUT") {
        nextSibling.focus();
      } else {
        target.blur();
      }
    }
  };

  return (
    <>
      {/*------------------------------Popup----------------------------*/}
      {openpopup && <TwoFactorAuthPopUp onClose={() => setopenpopup(false)} />}

      {/*-------------------------Main page-------------------------*/}
      <div className="w-full h-screen bg-white relative overflow-hidden ">
        <div className="flex justify-between mt-[-5%]">
          {/*-------------------------Top circle images---------------------*/}
          <img src={circlesmall} className="w-[7%] h-[7%] rotate-90 ml-10 " />
          <img
            src={circlesmall}
            className="w-[7%] h-[7%] rotate-90 mr-[32px]"
          />
        </div>
        {/*-------------------------Mid circle image--------------------------*/}
        <div className="z-0">
          <img src={circlebig} className="rotate-180 mt-[20%]" />
        </div>
        {/*-------------------------Content---------------------------*/}
        <div className="w-full flex pl-[24%] mt-[-5.8%]">
          <div className="flex flex-col items-center h-[95%] px-6 ">
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting, setFieldValue }) => (
                <Form className="w-full space-y-6 mt-[-85%] font-Montserrat font-medium">
                  <div className="flex justify-center text-black flex-col gap-2">
                    <p className="font-medium text-4xl">
                      Enter your verification code
                    </p>
                    <p className="text-2xl font-normal">
                      Input the verification code we sent to +1 - XXX-XXX-1234
                    </p>
                  </div>

                  <div className="space-y-4 gap-5.5 py-3 flex flex-col">
                    {/*-------------------------Input field------------------------*/}
                    <div className="flex gap-5">
                      <div>
                        <Field
                          type="text"
                          name="code1"
                          maxLength="1"
                          className="w-15 h-17 text-center text-2xl border border-bordercolor rounded focus:outline-none focus:ring-2 focus:ring-tertiary"
                          onChange={(e) => codeChangeHandler(e, setFieldValue)}
                        />
                        <ErrorMessage
                          name="code1"
                          component="div"
                          className="text-red text-sm"
                        />
                      </div>
                      <div>
                        <Field
                          type="text"
                          name="code2"
                          maxLength="1"
                          className="w-15 h-17 text-center text-2xl border border-bordercolor rounded focus:outline-none focus:ring-2 focus:ring-tertiary"
                          onChange={(e) => codeChangeHandler(e, setFieldValue)}
                        />
                        <ErrorMessage
                          name="code2"
                          component="div"
                          className="text-red text-sm"
                        />
                      </div>
                      <div>
                        <Field
                          type="text"
                          name="code3"
                          maxLength="1"
                          className="w-15 h-17 text-center text-2xl border border-bordercolor rounded focus:outline-none focus:ring-2 focus:ring-tertiary"
                          onChange={(e) => codeChangeHandler(e, setFieldValue)}
                        />
                        <ErrorMessage
                          name="code3"
                          component="div"
                          className="text-red text-sm"
                        />
                      </div>
                      <div>
                        <Field
                          type="text"
                          name="code4"
                          maxLength="1"
                          className="w-15 h-17 text-center text-2xl border border-bordercolor rounded focus:outline-none focus:ring-2 focus:ring-tertiary"
                          onChange={(e) => codeChangeHandler(e, setFieldValue)}
                        />
                        <ErrorMessage
                          name="code4"
                          component="div"
                          className="text-red text-sm"
                        />
                      </div>
                    </div>

                    {/*------------------------------Buttons----------------------------*/}
                    <div className="flex gap-50px items-center">
                      <div className="flex gap-normal font-Monteserrat">
                        <button
                          type="submit"
                          className="bg-tertiary text-white px-6 py-2 rounded font-bold cursor-pointer text-lg"
                          disabled={isSubmitting}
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
                </Form>
              )}
            </Formik>
          </div>
        </div>
        {/*------------------------------Large image----------------------------*/}
        <div className=" w-full flex justify-end absolute right-25 top-[49%]">
          <img src={img} alt="" className="w-120 h-120" />
        </div>
        {/*------------------------------Cricle small image----------------------------*/}
        <div className="flex justify-center mt-[6.4%] ml-[-20%]">
          <img src={circlesmall} className="w-[7%] h-[7%] rotate-270" />
        </div>
      </div>
    </>
  );
};

export default TwoFactorAuth1;
