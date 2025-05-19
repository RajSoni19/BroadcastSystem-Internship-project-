import React from 'react';
 {/* ------------------------------ Imported from Formik Library----------------------------------------- */}
import { Formik, Form, Field, ErrorMessage } from 'formik';
{/*---------------------------------Import from formik folder for Initail Values-------------------------*/}
import { invalues } from '../../formik/initialValues/RaiseQuery.initialvalues';
{/*--------------------------------Import from formik folder for Validation Schema----------------------*/}
import { validation } from '../../formik/validationSchema/RaiseQuery.validation';
/* --------------------Import for image from icons------------------------ */
import upload from '../../assets/icons/Uploadimg.svg';

const RaiseQueryForm = () => {
  return (
    /*-------------Code for InitailValues and ValidationSchema-----------------*/
    <Formik
      initialValues={invalues}
      validationSchema={validation}
      onSubmit={(values) => {
        console.log(values);
      }}
    >
      {() => (
        /*--------------------Code for Form creation --------------------*/
        <Form className="space-y-[3%]">
          {/*--------------------Row 1: Name, Email, User ID--------------------*/}
          <div className="grid grid-cols-3 gap-[3%]">
            <div className='relative'>
              {/* Name Field */}
              <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-sm text-grey duration-300">Name<span className="text-red">*</span></label>
              <Field placeholder="Name" name="name" className="w-full border rounded px-[3%] py-[2%]" />
              <ErrorMessage name="name" component="div" className="text-red text-xs " />
            </div>

            <div className='relative'>
              {/* Email Field */}
              <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-sm text-gray-500 duration-300">Email<span className="text-red">*</span></label>
              <Field placeholder="Email" name="email" type="email" className="w-full border rounded px-[3%] py-[2%]" />
              <ErrorMessage name="email" component="div" className="text-red text-xs " />
            </div>

            <div className='relative'>
              {/* User ID Field */}
              <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-sm text-grey duration-300">User ID<span className="text-red">*</span></label>
              <Field placeholder="UserId" name="userId" className="w-full border rounded px-[3%] py-[2%]" />
              <ErrorMessage name="userId" component="div" className="text-red text-xs " />
            </div>
          </div>

          {/*--------------------Row 2: Problem Type, Priority, Subject--------------------*/}
          <div className="grid grid-cols-3 gap-[3%]">
            <div className='relative'>
              {/* Problem Type Field */}
              <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-sm text-gray-500 duration-300">Problem Type<span className="text-red">*</span></label>
              <Field as="select" name="problemType" className="w-full border rounded px-[3%] py-[2%]">
                <option value="">Select</option>
                <option value="type1">Type 1</option>
                <option value="type2">Type 2</option>
              </Field>
              <ErrorMessage name="problemType" component="div" className="text-red text-xs " />
            </div>

            <div className='relative'>
              {/* Priority Field */}
              <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-sm text-grey duration-300">Priority<span className="text-red">*</span></label>
              <Field as="select" name="priority" className="w-full border rounded px-[3%] py-[2%]">
                <option value="">Select</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </Field>
              <ErrorMessage name="priority" component="div" className="text-red- text-xs" />
            </div>

            <div className="relative">
              {/* Subject Field */}
              <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-sm text-grey duration-300">Subject<span className="text-red">*</span></label>
              <Field placeholder="Subject" name="subject" className="w-full border rounded px-[3%] py-[2%]" />
              <ErrorMessage name="subject" component="div" className="text-red text-xs" />
            </div>
          </div>

          {/*--------------------Row 3: Description and File Upload--------------------*/}
          <div className="grid grid-cols-2 gap-[2%]">
            <div className='relative'>
              {/* Description Field */}
              <label className=" absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-sm text-grey duration-300">Describe The Problem<span className="text-red">*</span></label>
              <Field placeholder="Describe The Problem" as="textarea" name="description" rows={6} className="w-full border rounded px-[3%] py-[2%]" />
              <ErrorMessage name="description" component="div" className="text-red text-xs" />
            </div>

            <div className="flex flex-col items-center justify-center font-family-montserrat font-normal border-2 border-dashed rounded text-center text-grey min-h-[180px] relative">
              {/* File Upload Field */}
              <input type="file" name="file" id="file-upload" className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10" onChange={e => {
                if (e.target.files && e.target.files[0]) {
                  /*-------------- You can handle the file upload here--------------*/
                  alert(`Selected file: ${e.target.files[0].name}`);
                }
              }} />
              <img src={upload} alt="" />
              <span className="block text-xs mb-[1%]">jpg, .png, .bmp, .gif, .doc, .docx, .xls, .xlsx, .csv, .zip, .txt, .pdf, .mp3, .mp4</span>
              <span className="font-bold">Drag & Drop or <span className="text-primary cursor-pointer">Browse</span></span>
            </div>
          </div>

          {/*--------------------Submit Button--------------------*/}
          <div className="flex justify-center mt-[4%]">
            <button type="submit" className="bg-primary text-white px-[5%] py-[1%] rounded-lg font-medium hover:bg-blue-700 transition-all min-w-[140px] text-base shadow">Submit</button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default RaiseQueryForm;