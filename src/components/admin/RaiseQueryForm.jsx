import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { invalues } from '../../formik/initialValues/RaiseQueryinitialvalues';
import { validation } from '../../formik/validationSchema/RaiseQueryvalidation';
import vector from '../../assets/icons/Vector.svg';

const RaiseQueryForm = () => {
  return (
    <Formik
      initialValues={invalues}
      validationSchema={validation}
      onSubmit={(values) => {
        console.log(values);
      }}
    >
      {() => (
        <Form className="space-y-[calc(24px)]">
          <div className="grid grid-cols-3 gap-[calc(24px)]">
            <div>
              <label className="block text-sm font-medium mb-[calc(4px)]">Name<span className="text-red">*</span></label>
              <Field name="name" className="w-full border rounded px-[calc(12px)] py-[calc(8px)]" />
              <ErrorMessage name="name" component="div" className="text-red text-xs " />
            </div>
            <div>
              <label className="block text-sm font-medium mb-[calc(4px)]">Email<span className="text-red">*</span></label>
              <Field name="email" type="email" className="w-full border rounded px-[calc(12px)] py-[calc(8px)]" />
              <ErrorMessage name="email" component="div" className="text-red text-xs " />
            </div>
            <div>
              <label className="block text-sm font-medium mb-[calc(4px)]">User ID<span className="text-red">*</span></label>
              <Field name="userId" className="w-full border rounded px-[calc(12px)] py-[calc(8px)]" />
              <ErrorMessage name="userId" component="div" className="text-red text-xs " />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-[calc(24px)]">
            <div>
              <label className="block text-sm font-medium mb-[calc(4px)]">Problem Type<span className="text-red">*</span></label>
              <Field as="select" name="problemType" className="w-full border rounded px-[calc(12px)] py-[calc(8px)]">
                <option value="">Select</option>
                <option value="type1">Type 1</option>
                <option value="type2">Type 2</option>
              </Field>
              <ErrorMessage name="problemType" component="div" className="text-red text-xs " />
            </div>
            <div>
              <label className="block text-sm font-medium mb-[calc(4px)]">Priority<span className="text-red">*</span></label>
              <Field as="select" name="priority" className="w-full border rounded px-[calc(12px)] py-[calc(8px)]">
                <option value="">Select</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </Field>
              <ErrorMessage name="priority" component="div" className="text-red- text-xs" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-[calc(4px)]">Subject<span className="text-red">*</span></label>
              <Field name="subject" className="w-full border rounded px-[calc(12px)] py-[calc(8px)]" />
              <ErrorMessage name="subject" component="div" className="text-red text-xs" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-[calc(24px)]">
            <div>
              <label className="block text-sm font-medium mb-[calc(4px)]">Describe The Problem<span className="text-red">*</span></label>
              <Field as="textarea" name="description" rows={5} className="w-full border rounded px-[calc(12px)] py-[calc(10px)]" />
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

