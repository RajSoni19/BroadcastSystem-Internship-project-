import React from 'react';

/*----------------------------------------------------- Imported from Formik Library -----------------------------------------------------*/
import { Formik, Form, Field, ErrorMessage } from 'formik';

/*----------------------------------------------------- Import Initial Values -----------------------------------------------------*/
import { initialvalues } from '../../Formik/Add_user_initials/AddUserInitialValues';

/*----------------------------------------------------- Import Validation Schema -----------------------------------------------------*/
import { addvalidation } from '../../Formik/Add_User_validation/AddUsersValidation';

import vector from '../../assets/icons/Vector.svg';

const AddUsersForm = () => {
  return (
    /*----------------------------------------------------- Formik wrapper with initial values and validation schema -----------------------------------------------------*/
    <Formik
      initialValues={initialvalues}
      validationSchema={addvalidation}
      onSubmit={(values) => {
        console.log(values); // Replace with actual submission logic
      }}
    >
      {() => (
        /*----------------------------------------------------- Form begins here -----------------------------------------------------*/
        <Form className="space-y-[calc(24px)]">

          {/*----------------------------------------------------- First Row: First and Last Name -----------------------------------------------------*/}
          <div className="grid grid-cols-2 gap-[calc(24px)]">
            <div>
              <Field 
                placeholder="First Name"  
                name="First_name" 
                className="w-full border rounded px-[calc(12px)] py-[calc(8px)]"
              />
              <ErrorMessage 
                name="First_name" 
                component="div" 
                className="text-red text-xs" 
              />
            </div>

            <div>
              <Field 
                placeholder="Last Name" 
                name="Last_name"  
                className="w-full border rounded px-[calc(12px)] py-[calc(8px)]" 
              />
              <ErrorMessage 
                name="Last_name" 
                component="div" 
                className="text-red text-xs" 
              />
            </div>
          </div>

          {/*----------------------------------------------------- Second Row: Email and Mobile Number -----------------------------------------------------*/}
          <div className="grid grid-cols-2 gap-[calc(24px)]">
            <div>
              <Field 
                placeholder="Email" 
                name="email" 
                type="email" 
                className="w-full border rounded px-[calc(12px)] py-[calc(8px)]" 
              />
              <ErrorMessage 
                name="email" 
                component="div" 
                className="text-red text-xs" 
              />
            </div>

            <div className='relative'>
              {/* Label positioned on top of field */}
              <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-sm text-grey duration-300 
                peer-placeholder-shown:top-1/2 
                peer-placeholder-shown:-translate-y-1/2 
                peer-placeholder-shown:scale-100 
                peer-focus:top-2 
                peer-focus:-translate-y-4 
                peer-focus:scale-75 
                peer-focus:px-2 
                rtl:peer-focus:left-auto 
                rtl:peer-focus:translate-x-1/4 ">
                Mobile No<span className="text-red">*</span>
              </label>
              <Field 
                placeholder="+1" 
                name="mob_no" 
                type="mobile" 
                className="w-full border rounded px-[calc(12px)] py-[calc(8px)]" 
              />
              <ErrorMessage 
                name="mob_no" 
                component="div" 
                className="text-red text-xs" 
              />
            </div>
          </div>

          {/*----------------------------------------------------- Third Row: Number, Organization Name, and Job Title -----------------------------------------------------*/}
          <div className="grid grid-cols-3 gap-[calc(24px)]">
            <div>
              <Field 
                placeholder="123" 
                name="number" 
                className="w-full border rounded px-[calc(12px)] py-[calc(8px)] bg-gray" 
              />
            </div>

            <div>
              <Field 
                placeholder="Organization Name" 
                name="org_name" 
                className="w-full border rounded px-[calc(12px)] py-[calc(8px)] bg-gray" 
              />
            </div>

            <div className='relative'>
              <Field 
                placeholder="Job Title" 
                name="use" 
                className="w-full border rounded px-[calc(12px)] py-[calc(8px)]" 
              />
            </div>
          </div>

        </Form>
      )}
    </Formik>
  );
};
export default AddUsersForm;