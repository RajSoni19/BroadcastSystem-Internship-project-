import React, { useState, useRef, useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { initialValues } from "../../../Formik/initialValues/ContactUs.intialValues"; 
import { validationSchema } from "../../../Formik/validationSchema/ContactUs.validation"; 

const countries = [
  { code: "+1", country: "United States", flag: "🇺🇸" },
  { code: "+44", country: "United Kingdom", flag: "🇬🇧" },
  { code: "+91", country: "India", flag: "🇮🇳" },
  { code: "+1", country: "Canada", flag: "🇨🇦" }, 
  { code: "+61", country: "Australia", flag: "🇦🇺" },
  { code: "+49", country: "Germany", flag: "🇩🇪" },

];

const ContactUsForm = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const [selectedCountry, setSelectedCountry] = useState(countries.find(c => c.code === initialValues.countryCode) || countries[0]);

  const dropdownRef = useRef(null); 

 
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSubmit = (values, { resetForm }) => {
    const fullPhoneNumber = `${selectedCountry.code}${values.number}`;

    resetForm();
    setSelectedCountry(countries.find(c => c.code === initialValues.countryCode) || countries[0]); 
  };

  const handleCountrySelect = (country, setFieldValue) => {
    setSelectedCountry(country);
    setIsDropdownOpen(false);

  };

  return (
    <>
    <div className="px-8 pt-6 pb-8 w-full max-w-xl mx-auto">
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
                Name <span className="text-red-500 ">*</span>
              </label>
              <Field
                type="text"
                id="name"
                name="name"
                className="p-2 border border-gray-400 rounded bg-gray focus:outline-none focus:ring-2 focus:ring-blue-500 font-family-montserrat " 
                placeholder="Enter your name"
              />
              <ErrorMessage name="name" component="div" className="text-red-500 text-sm mt-1" />
            </div>

            {/*-----------------------------------Email-----------------------------------*/}
            <div className="flex flex-col">
              <label htmlFor="email" className="text-sm font-medium mb-1 font-family-montserrat">
                Email <span className="text-red-500">*</span>
              </label>
              <Field
                type="email"
                id="email"
                name="email"
                className="p-2 border border-gray-400 rounded bg-gray focus:outline-none focus:ring-2 focus:ring-blue-500 font-family-montserrat"
                placeholder="Enter your email"
              />
              <ErrorMessage name="email" component="div" className="text-red-500 text-sm mt-1" />
            </div>

            {/*-----------------------------------Contact Number-----------------------------------*/}
            <div className="flex flex-col">
              <label htmlFor="number" className="text-sm font-medium mb-1 font-family-montserrat">
                Contact No. <span className="text-red-500">*</span>
              </label>
              <div className="flex relative" ref={dropdownRef}> 
                <div
                  className="flex items-center px-3 bg-gray border border-r-0 border-gray-400 rounded-l cursor-pointer min-w-[80px] justify-between" 
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                >
                  <span className="font-family-montserrat text-sm flex items-center">
                    {selectedCountry.flag} {selectedCountry.code}
                  </span>
                  
                  {/*-----------------------------------Dropdown Arrow-----------------------------------*/}
                  <svg className={`w-4 h-4 ml-1 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </div>

                {/*-----------------------------------Dropdown List-----------------------------------*/}
                {isDropdownOpen && (
                  <div className="absolute z-10 mt-12 w-full bg-white border border-gray-400 rounded shadow-lg max-h-60 overflow-y-auto">
                    {countries.map((country, index) => (
                      <div
                        key={index}
                        className="flex items-center px-3 py-2 cursor-pointer hover:bg-gray-200"
                        onClick={() => handleCountrySelect(country, setFieldValue)}
                      >
                        <span className="mr-2">{country.flag}</span>
                        <span>{country.country} ({country.code})</span>
                      </div>
                    ))}
                  </div>
                )}


                {/*-----------------------------------Phone Number Input-----------------------------------*/}
                <Field
                  type="tel"
                  id="number"
                  name="number" 
                  className="flex-1 p-2 border border-gray-400 rounded-r bg-gray focus:outline-none focus:ring-2 focus:ring-blue-500 font-family-montserrat"
                />
              </div>
              <ErrorMessage name="number" component="div" className="text-red-500 text-sm mt-1" />
            </div>

            {/*---------------------------------------Message----------------------------------------*/}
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
                placeholder="Your message"
              />
              <ErrorMessage name="message" component="div" className="text-red-500 text-sm mt-1" />
            </div>

            {/*-----------------------------------Send-----------------------------------*/}
            <button
              type="submit"
              className="bg-tertiary text-white font-semibold py-2 font-family-montserrat rounded transition-all"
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


{/* <div className="relative w-full mt-6">
  <Field
    type="text"
    id="name"
    name="name"
    placeholder="Enter your name"
    className="peer w-full border border-gray-400 rounded px-3 pt-5 pb-2 bg-white text-sm 
               focus:outline-none focus:ring-2 focus:ring-blue-500 font-family-montserrat"
  />

  <label
    htmlFor="name"
    className="absolute left-3 top-2 text-gray-500 text-sm font-medium font-family-montserrat 
               transition-all duration-200 ease-in-out 
               peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 
               peer-focus:top-1 peer-focus:text-xs peer-focus:text-blue-600 bg-white px-1"
  >
    Name <span className="text-red-500">*</span>
  </label>

  <ErrorMessage name="name" component="div" className="text-red-500 text-sm mt-1" />
</div> */}
