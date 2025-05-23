{
  /*-----------------------------------All imports -----------------------------------*/
}
import { ErrorMessage, Field, Form, Formik } from "formik";
import { useEffect, useRef, useState } from "react";
import { initialValues } from "../../../Formik/initialValues/ContactUs.intialValues.js";
import { validationSchema } from "../../../Formik/validationSchema/ContactUs.validation.js";
import usflag from "../../../assets/icons/usflag.svg";
import down from "../../../assets/icons/caret--down.svg";

const countries = [
  { code: "+1", country: "United States", flag: "🇺🇸" },
  { code: "+44", country: "United Kingdom", flag: "🇬🇧" },
  { code: "+91", country: "India", flag: "🇮🇳" },
  { code: "+1", country: "Canada", flag: "🇨🇦" },
  { code: "+61", country: "Australia", flag: "🇦🇺" },
  { code: "+49", country: "Germany", flag: "🇩🇪" },
];

const handleSubmit = async () => {
  console.log("Submiited");
};

const ContactUsForm = () => {
  return (
    <>
      {/*--------------------Main Container----------------------------*/}
      <div className=" pt- pb-8 w-full ">
        <h1 className="text-[clamp(20px,2.8vw,24px)] font-semibold mb-1 font-Montserrat">
          Contact Us
        </h1>
        <h2 className="text-[clamp(16px,2.8vw,18px)] font-normal text-graydot mb-4 font-Montserrat">
          Any question or remark? Just write us a message!
        </h2>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          <Form className="flex flex-col gap-4">
            {/*--------------------Name----------------------------*/}
            <div className="flex mobile:flex-col  tablet:flex-row tablet:gap-4 laptop:flex-col"> 
              <div className="flex flex-col mobile:w-full tablet:w-[50%] laptop:w-full ">
              <label
                htmlFor="name"
                className="font-medium mb-1 font-family-montserrat"
              >
                Name <span className="text-red-500 ">*</span>
              </label>
              <Field
                type="text"
                id="name"
                name="name"
                className="p-2 border border-bordercolor rounded bg-gray focus:outline-none focus:ring-1 focus:ring-blue-500 font-family-montserrat "
                placeholder="Enter your name"
              />
              <ErrorMessage
                name="name"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            {/*-----------------------------------Email-----------------------------------*/}
            <div className="flex flex-col mobile:w-full tablet:w-[50%] laptop:w-full">
              <label
                htmlFor="email"
                className=" font-medium mb-1 font-Montserrat"
              >
                Email <span className="text-red-500">*</span>
              </label>
              <Field
                type="email"
                id="email"
                name="email"
                className="p-2 border border-bordercolor rounded bg-gray focus:outline-none focus:ring-1 focus:ring-tertiary font-Montserrat"
                placeholder="Enter your email"
              />
              <ErrorMessage
                name="email"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>
            </div>

            {/*-----------------------------------Contact Number-----------------------------------*/}
            <div className="flex flex-col">
              <label
                htmlFor="number"
                className="text-sm font-medium mb-1 font-Montserrat"
              >
                Contact No. <span className="text-red-500">*</span>
              </label>
              <div className="flex relative">
                <div className="flex items-center px-3 bg-gray border border-r-0 gap-3 border-bordercolor rounded-l cursor-pointer justify-between">
                  <img src={usflag} />

                  {/*-----------------------------------Dropdown Arrow-----------------------------------*/}
                  <img src={down}></img>
                </div>

                {/*-----------------------------------Phone Number Input-----------------------------------*/}
                <Field
                  type="tel"
                  id="number"
                  name="number"
                  className="flex-1 p-2 border border-bordercolor rounded-r bg-gray focus:outline-none focus:ring-1 focus:ring-tertiary font-Montserrat"
                />
              </div>
              <ErrorMessage
                name="number"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            {/*---------------------------------------Message----------------------------------------*/}
            <div className="flex flex-col mb-[5%]">
              <label
                htmlFor="message"
                className="text-sm font-medium mb-1 font-Montserrat"
              >
              </label>
              <Field
                as="textarea"
                id="message"
                name="message"
                rows="4"
                className="p-2 border bg-white border-bordercolor rounded resize-none font-Montserrat focus:outline-none focus:ring-1 focus:ring-tertiary"
                placeholder="Message *"
              />
              <ErrorMessage
                name="message"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            {/*-----------------------------------Send-----------------------------------*/}
            <button
              type="submit"
              className="bg-tertiary text-[clamp(16px,2vw,18px)] text-white font-semibold py-2 font-Montserrat rounded transition-all"
            >
              Send
            </button>
          </Form>
        </Formik>
      </div>
    </>
  );
};

export default ContactUsForm;
