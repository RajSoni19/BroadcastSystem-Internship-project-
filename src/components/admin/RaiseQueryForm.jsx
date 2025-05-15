import React from 'react';
/*************Imported from Formik Library************ */
import { Formik, Form, Field, ErrorMessage } from 'formik';
/******Import from formik folder for Initail Values******/
import { invalues } from '../../formik/initialValues/RaiseQueryinitialvalues';
/*********Import from formik folder for Validation Schema************ */
import { validation } from '../../formik/validationSchema/RaiseQueryvalidation';
import vector from '../../assets/icons/Vector.svg';

const RaiseQueryForm = () => {
  return (
    /********Code for InitailValues and ValidationSchema************ */
    <Formik
      initialValues={invalues}
      validationSchema={validation}
      onSubmit={(values) => {
        console.log(values);
      }}
    >
      {() => (
        /*******Code for Form creation******** */
        <Form className="space-y-[calc(24px)]">
          <div className="grid grid-cols-3 gap-[calc(24px)]">
            <div className='relative'>
              <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-sm text-grey duration-300 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:scale-100 peer-focus:top-2 peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:px-2 rtl:peer-focus:left-auto rtl:peer-focus:translate-x-1/4 dark:text-grey">Name<span className="text-red">*</span></label>
              <Field placeholder="Name" name="name" className="w-full border rounded px-[calc(12px)] py-[calc(8px)]" />
              <ErrorMessage name="name" component="div" className="text-red text-xs " />
            </div>

            <div className='relative'>
              <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-sm text-gray-500 duration-300 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:scale-100 peer-focus:top-2 peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:px-2 rtl:peer-focus:left-auto rtl:peer-focus:translate-x-1/4 dark:text-grey">Email<span className="text-red">*</span></label>
              <Field placeholder="Email" name="email" type="email" className="w-full border rounded px-[calc(12px)] py-[calc(8px)]" />
              <ErrorMessage name="email" component="div" className="text-red text-xs " />
            </div>


            <div className='relative'>
              <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-sm text-grey duration-300 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:scale-100 peer-focus:top-2 peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:px-2 rtl:peer-focus:left-auto rtl:peer-focus:translate-x-1/4 dark:text-grey">User ID<span className="text-red">*</span></label>
              <Field placeholder="UserId" name="userId" className="w-full border rounded px-[calc(12px)] py-[calc(8px)]" />
              <ErrorMessage name="userId" component="div" className="text-red text-xs " />
            </div>
          </div>


          <div className="grid grid-cols-3 gap-[calc(24px)]">
            <div className='relative'>
              <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-sm text-gray-500 duration-300 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:scale-100 peer-focus:top-2 peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:px-2 rtl:peer-focus:left-auto rtl:peer-focus:translate-x-1/4 dark:text-grey">Problem Type<span className="text-red">*</span></label>
              <Field as="select" name="problemType" className="w-full border rounded px-[calc(12px)] py-[calc(8px)]">
                <option value="">Select</option>
                <option value="type1">Type 1</option>
                <option value="type2">Type 2</option>
              </Field>
              <ErrorMessage name="problemType" component="div" className="text-red text-xs " />
            </div>


            <div className='relative'>
              <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-sm text-grey duration-300 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:scale-100 peer-focus:top-2 peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:px-2 rtl:peer-focus:left-auto rtl:peer-focus:translate-x-1/4 dark:text-grey">Priority<span className="text-red">*</span></label>
              <Field as="select" name="priority" className="w-full border rounded px-[calc(12px)] py-[calc(8px)]">
                <option value="">Select</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </Field>
              <ErrorMessage name="priority" component="div" className="text-red- text-xs" />
            </div>


            <div className='relative'>
              <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-sm text-grey duration-300 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:scale-100 peer-focus:top-2 peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:px-2 rtl:peer-focus:left-auto rtl:peer-focus:translate-x-1/4 dark:text-grey">Subject<span className="text-red">*</span></label>
              <Field name="subject" className="w-full border rounded px-[calc(12px)] py-[calc(8px)]" />
              <ErrorMessage name="subject" component="div" className="text-red text-xs" />
            </div>
          </div>


          <div className="grid grid-cols-2 gap-[calc(24px)]">
            <div className='relative'>
              <label className=" absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-sm text-grey duration-300 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:scale-100 peer-focus:top-2 peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:px-2 rtl:peer-focus:left-auto rtl:peer-focus:translate-x-1/4 dark:text-grey">Describe The Problem<span className="text-red">*</span></label>
              <Field placeholder="Describe The Problem" as="textarea" name="description" rows={6} className="w-full border rounded px-[calc(12px)] py-[calc(10px)]" />
              <ErrorMessage name="description" component="div" className="text-red text-xs" />
            </div>


            <div className="flex flex-col items-center justify-center font-family-montserrat font-normal border-2 border-dashed rounded text-center text-grey">
             <img src={vector} alt="" />
              <span className="block text-xs mb-[calc(4px)]">jpg, .png, .bmp, .gif, .doc, .docx, .xls, .xlsx, .csv, .zip, .txt, .pdf, .mp3, .mp4</span>
              <span className="font-bold">Drag & Drop or <span className="text-primary cursor-pointer">Browse</span></span>
            </div>
          </div>


          <div className="flex justify-center">
            <button type="submit" className="bg-primary text-white px-[calc(32px)] py-[calc(8px)] rounded font-medium hover:bg-primary transition-all">Submit</button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default RaiseQueryForm;