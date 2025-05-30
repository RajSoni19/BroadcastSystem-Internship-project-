import React, { useState } from "react";
import img from "../../../assets/images/authimg.png";
import circlebig from "../../../assets/images/circle1.png";
import { Formik, Field, Form, ErrorMessage } from "formik";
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
    setopenpopup(true);
  };

  const codeChangeHandler = (event, formikSetFieldValue) => {
    const { target } = event;
    const { value, name, maxLength } = target;

    formikSetFieldValue(name, value);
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
      {openpopup && <TwoFactorAuthPopUp onClose={() => setopenpopup(false)} />}

      <div className="w-full h-screen bg-white relative overflow-hidden">
        {/*------------------------------Top Circles-------------------------*/}
        <div className="flex laptop:mt-[-5%] mobile:mt-[-18%] justify-center mobile:gap-[50%] laptop:gap-[80%]">
          <img src={circlesmall} className="laptop:w-[7%] laptop:h-[7%] rotate-90 ml-10 mobile:w-[25%]" />
          <img src={circlesmall} className="laptop:w-[7%] laptop:h-[7%] rotate-90 mr-[32px] mobile:w-[25%]" />
        </div>

        {/*-------------------------Mid Circle---------------------------*/}
        <div className="z-0">
          <img src={circlebig} className="rotate-180 laptop:mt-[20%] mobile:w-20 tablet:w-30 laptop:w-fit mobile:mt-[150%] tablet:mt-[70%]" />
        </div>

        {/*--------------------------Main Content------------------------*/}
        <div className="w-full flex justify-center 1250:mt-[-43%] tablet:mt-[-120%] mobile:mt-[-195%] laptop:mt-[-100%]">
          <div className="flex flex-col items-center  mobile:px-4 tablet:px-10 laptop:px-0">
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting, setFieldValue }) => (
                <Form className="w-full space-y-6 font-Montserrat font-medium">
                  {/*------------------------Title-------------------*/}
                  <div className="flex flex-col 1250:text-start mobile:text-center space-y-4">
                    <p className="font-medium laptop:px-0 mobile:px-5 text-[clamp(20px,2.1vw,36px)] text-black">
                      Enter your verification code
                    </p>
                    <p className="text-[clamp(16px,2.1vw,24px)] laptop:px-0 mobile:px-5 font-normal">
                      Input the verification code we sent to +1 - XXX-XXX-1234
                    </p>
                  </div>

                  {/*--------------------------------Input Field------------------- */}
                  <div className="flex gap-5 mobile:justify-center laptop:justify-start pt-3">
                    {["code1", "code2", "code3", "code4"].map((name, index) => (
                      <div key={index}>
                        <Field
                          type="text"
                          name={name}
                          maxLength="1"
                          className="w-15 h-17.5 text-center text-2xl border border-bordercolor rounded focus:outline-none focus:ring-2 focus:ring-tertiary"
                          onChange={(e) => codeChangeHandler(e, setFieldValue)}
                        />
                        <ErrorMessage name={name} component="div" className="text-red text-sm" />
                      </div>
                    ))}
                  </div>

                  {/*----------------------------------Buttons---------------------------------*/}
                  <div className="flex mobile:flex-col tablet:flex-row mobile:justify-center mobile:gap-6 tablet:gap-0 laptop:justify-start pt-4">
                    <div className="flex gap-5 mobile:justify-center">
                      <button
                        type="submit"
                        className="bg-tertiary text-white px-6 py-2 rounded font-bold cursor-pointer text-lg"
                        disabled={isSubmitting}
                      >
                        Verify
                      </button>
                      <button
                        type="button"
                        className="border border-tertiary text-tertiary px-6 py-2 rounded font-bold text-lg"
                      >
                        Resend Code
                      </button>
                    </div>
                    <div className="flex items-center justify-center font-Montserrat gap-1 text-xl px-8 text-grey-font">
                      <img src={clock} className="w-5 h-4" alt="clock" />
                      <p>00:01:00</p>
                    </div>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>

        {/*----------------------------Bottom Large Image--------------------------*/}
        <div className="flex absolute laptop:right-15 laptop:left-290 laptop:bottom-5 768:right-20 mobile:bottom-25 mobile:left-25 mobile:pr-4 tablet:pr-4 tablet:left-75 1250:w-[560px] 830:w-[450px] 550:w-[338px] mobile:w-auto z-0">
          <img src={img} alt="" />
        </div>

        {/*--------------------------------Bottom Circle------------------------*/}
        <div className="justify-center mt-[30%] ml-[40%]">
          <img src={circlesmall} className="w-[9%] h-[7%] rotate-270" />
        </div>
      </div>
    </>
  );
};

export default TwoFactorAuth1;
