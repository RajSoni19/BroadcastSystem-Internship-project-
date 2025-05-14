import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { initialValues } from "../../../Formik/intialValues/ContactUs.intialValues";
import { validationSchema } from "../../../Formik/validationSchema/ContactUs.validation";

const ContactUsForm = () => {
  const handleSubmit = (values, { resetForm }) => {
    console.log("Form Submitted:", values);
    resetForm();
  };

  return (
    <div className="bg-white rounded-lg px-8 pt-6 pb-8 w-full max-w-xl mx-auto">
      <h1 className="text-2xl font-semibold mb-1 font-family-montserrat">Contact Us</h1>
      <h2 className="text-base font-normal text-gray-font mb-4 font-family-montserrat">
        Any question or remark? Just write us a message!
      </h2>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        <Form className="flex flex-col gap-4">
          {/*--------------------Name----------------------------*/}
          <div className="flex flex-col">
            <label htmlFor="name" className="font-medium mb-1 font-family-montserrat">
              Name <span className="text-red-500">*</span>
            </label>
            <Field
              type="text"
              id="name"
              name="name"
              className="p-2 border border-gray-400 rounded bg-gray focus:outline-none focus:ring-2 focus:ring-blue-500 font-family-montserrat"
            />
            <ErrorMessage name="name" component="div" className="text-red-500 text-sm mt-1" />
          </div>

          {/* Email */}
          <div className="flex flex-col">
            <label htmlFor="email" className="text-sm font-medium mb-1 font-family-montserrat">
              Email <span className="text-red-500">*</span>
            </label>
            <Field
              type="email"
              id="email"
              name="email"
              className="p-2 border border-gray-400 rounded bg-gray focus:outline-none focus:ring-2 focus:ring-blue-500 font-family-montserrat"
            />
            <ErrorMessage name="email" component="div" className="text-red-500 text-sm mt-1" />
          </div>

          {/* Contact Number */}
          <div className="flex flex-col">
            <label htmlFor="number" className="text-sm font-medium mb-1 font-family-montserrat">
              Contact No. <span className="text-red-500">*</span>
            </label>
            <div className="flex">
              <span className="flex items-center px-3 bg-gray border border-r-0 border-gray-400 rounded-l">
                US +1
              </span>
              <Field
                type="tel"
                id="number"
                name="number"
                className="flex-1 p-2 border border-gray-400 rounded-r bg-gray focus:outline-none focus:ring-2 focus:ring-blue-500 font-family-montserrat"
              />
            </div>
            <ErrorMessage name="number" component="div" className="text-red-500 text-sm mt-1" />
          </div>

          {/* Message */}
          <div className="flex flex-col mb-[5%]">
            <label htmlFor="message" className="text-sm font-medium mb-1 font-family-montserrat">
              Message <span className="text-red-500">*</span>
            </label>
            <Field
              as="textarea"
              id="message"
              name="message"
              rows="4"
              className="p-2 border bg-gray border-gray-400 rounded resize-none font-family-montserrat focus:outline-none focus:ring-1 focus:tertiary"
            />
            <ErrorMessage name="message" component="div" className="text-red-500 text-sm mt-1" />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="bg-tertiary text-white font-semibold py-2 font-family-montserrat rounded transition-all"
          >
            Send
          </button>
        </Form>
      </Formik>
    </div>
  );
};

export default ContactUsForm;