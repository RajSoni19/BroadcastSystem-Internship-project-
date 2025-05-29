import React, { useState } from "react"; // Import useState
import { ErrorMessage, Field, Form, Formik } from "formik";
import { initialValues } from "../../../Formik/initialValues/ContactUs.intialValues.js";
import { validationSchema } from "../../../Formik/validationSchema/ContactUs.validation.js";
import usflag from "../../../assets/icons/usflag.svg";
import down from "../../../assets/icons/caret--down.svg";
import { useSelector } from "react-redux";
import { useAddContactusMutation } from "../../../services/apiQueries/contactusApiQueries.js";
import toast from "react-hot-toast";

const countries = [
  { code: "+1", country: "United States", flag: "🇺🇸" },
  { code: "+44", country: "United Kingdom", flag: "🇬🇧" },
  { code: "+91", country: "India", flag: "🇮🇳" },
  { code: "+1", country: "Canada", flag: "🇨🇦" },
  { code: "+61", country: "Australia", flag: "🇦🇺" },
  { code: "+49", country: "Germany", flag: "🇩🇪" },
];

const ContactUsForm = () => {
  const user = useSelector((state) => state.auth.user);
  console.log("------------", user);

  const addContactUsMutation = useAddContactusMutation();

  // State to track focus for each input field
  const [focusedFields, setFocusedFields] = useState({
    name: false,
    email: false,
    number: false,
    message: false,
  });

  const handleSubmit = async (values) => {
    console.log("Submiited", values);
    const payload = {
      name: values.name,
      email: values.email,
      contact_no: values.number,
      message: values.message,
    };
    try {
      await addContactUsMutation.mutateAsync(payload);
      toast.success("Contact us submitted successfully.");
    } catch (error) {
      toast.error(error.response?.data?.message || "failed!");
    }
  };

  // Helper function to handle focus for a specific field
  const handleFocus = (fieldName) => {
    setFocusedFields((prev) => ({ ...prev, [fieldName]: true }));
  };

  // Helper function to handle blur for a specific field
  const handleBlur = (fieldName, formikHandleBlur) => (e) => {
    setFocusedFields((prev) => ({ ...prev, [fieldName]: false }));
    if (formikHandleBlur) {
      formikHandleBlur(e); // Call Formik's handleBlur
    }
  };

  return (
    <>
      {/*--------------------Main Container----------------------------*/}
      <div className="pt- pb-8 w-full ">
        <h1 className="text-[clamp(20px,2.8vw,24px)] font-semibold mb-1 font-Montserrat">
          Contact Us
        </h1>
        <h2 className="text-[clamp(16px,2.8vw,18px)] font-normal text-graydot mb-4 font-Montserrat">
          Any question or remark? Just write us a message!
        </h2>

        <Formik
          initialValues={initialValues(user)}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ values, handleBlur: formikHandleBlur }) => (
            <Form className="flex flex-col gap-4">
              {/*--------------------Name----------------------------*/}
              <div className="flex mobile:flex-col tablet:flex-row tablet:gap-4 laptop:flex-col">
                <div className="relative w-full item ">
                  <label
                    htmlFor="name"
                    className={`absolute left-3 transition-all duration-200 flex items-center font-Montserrat text-graypagination bg-gray z-10 ${
                      focusedFields.name || values.name
                        ? "text-xs -top-2 px-1"
                        : "top-2.5 text-lg"
                    }`}
                  >
                    Name <span className="text-red-500 ">*</span>
                  </label>
                  <Field
                    type="text"
                    id="name"
                    name="name"
                    className="w-full h-[48px] px-3 pt-1 pb-1 border border-bordercolor rounded focus:outline-none text-lg text-graypagination font-Montserrat bg-gray"
                    onFocus={() => handleFocus("name")}
                    onBlur={handleBlur("name", formikHandleBlur)}
                  />
                  <ErrorMessage
                    name="name"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                {/*-----------------------------------Email-----------------------------------*/}
                <div className="relative mobile:w-full tablet:w-[50%] laptop:w-full mobile:mt-4 tablet:mt-0">
                  <label
                    htmlFor="email"
                    className={`absolute left-3 transition-all duration-200 flex items-center font-Montserrat text-graypagination bg-gray z-10 ${
                      focusedFields.email || values.email
                        ? "text-xs -top-2 px-1"
                        : "top-2.5 text-lg"
                    }`}
                  >
                    Email <span className="text-red-500">*</span>
                  </label>
                  <Field
                    type="email"
                    id="email"
                    name="email"
                    className="w-full h-[48px] px-3 pt-1 pb-1 border border-bordercolor rounded focus:outline-none text-lg text-graypagination font-Montserrat bg-gray"
                    onFocus={() => handleFocus("email")}
                    onBlur={handleBlur("email", formikHandleBlur)}

                  />
                  <ErrorMessage
                    name="email"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>
              </div>

              {/*-----------------------------------Contact Number-----------------------------------*/}
              {/*-----------------------------------Contact Number-----------------------------------*/}
              <div className="relative w-full">
                <label
                  htmlFor="number"
                  className={`absolute transition-all duration-200 flex items-center font-Montserrat text-graypagination bg-gray z-10 ${
                    focusedFields.number || values.number
                      ? "text-xs -top-2 px-1 left-3" // Floating state: top-2, left-3 (standard)
                      : "top-6 -translate-y-1/2 text-lg left-16" // Placeholder state: centered, moved right
                  }`}
                >
                  Contact No. <span className="text-red-500">*</span>
                </label>
                <div className="flex items-center w-full h-[48px] border border-bordercolor rounded bg-gray">
                  <div className="flex items-center px-1 bg-gray gap-3 cursor-pointer justify-between h-full">
                    <img src={usflag} alt="US Flag" />
                    {/*-----------------------------------Dropdown Arrow-----------------------------------*/}
                    <img src={down} alt="Dropdown Arrow" />
                  </div>

                  {/*-----------------------------------Phone Number Input-----------------------------------*/}
                  <Field
                    type="tel"
                    id="number"
                    name="number"
                    className="flex-1 px-1 bg-gray focus:outline-none text-lg font-Montserrat h-full"
                    onFocus={() => handleFocus("number")}
                    onBlur={handleBlur("number", formikHandleBlur)}
                  />
                </div>
                <ErrorMessage
                  name="number"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/*---------------------------------------Message----------------------------------------*/}
              <div className="relative w-full mb-[5%]">
                <label
                  htmlFor="message"
                  className={`absolute left-3 transition-all duration-200 flex items-center font-Montserrat text-graypagination bg-gray z-10 ${
                    focusedFields.message || values.message
                      ? "text-xs -top-2 px-1"
                      : "top-2.5 text-lg"
                  }`}
                >
                  Message <span className="text-red-500">*</span>
                </label>
                <Field
                  as="textarea"
                  id="message"
                  name="message"
                  rows="4"
                  className="p-3 pt-5 w-full border bg-gray border-bordercolor rounded resize-none font-Montserrat focus:outline-none text-lg"
                  onFocus={() => handleFocus("message")}
                  onBlur={handleBlur("message", formikHandleBlur)}
                  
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
          )}
        </Formik>
      </div>
    </>
  );
};

export default ContactUsForm;