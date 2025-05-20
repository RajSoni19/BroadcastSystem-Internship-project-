import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import BackButton from '../../../assets/icons/BackButton.svg';
import { Link } from 'react-router-dom';
import initialValues from '../../../Formik/initialValues/AddContact.initialvalues';
import validationSchema from '../../../Formik/validationSchema/AddContact.validationschema';
import USIcon from '../../../assets/icons/USFlagIcon.svg'
import CaretDown from '../../../assets/icons/caret--down.svg'

const ContactForm = ({text}) => {
  return (
    <div>


        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={(values) => {
                console.log('Form submitted', values);
            }}
        >
            {() => (
                <div className='w-full pb-[126px] rounded-lg font-Montserrat'>
                    <div className='pb-6 pt-10 flex justify-between'>
                        <p className='text-2xl '>{text}</p>
                        <Link to="/admin/ManageContactsTest1" >
                            <img src={BackButton} alt="Back Button" />
                        </Link>
                    </div>


                    <Form className="mx-auto p-6 space-y-6 bg-white rounded shadow font-Montserrat ">
                        {/* ----------------------------------------------------------Name and Category ---------------------------------------- */}
                        <div className="grid grid-cols-3 gap-4 ">
                            <div>
                                <label className="block text-sm font-medium ">First Name <span className='text-red'>*</span></label>
                                <Field name="firstName" className="mt-1 w-full border p-2 rounded  border-[#C4C4C4]" />
                                <ErrorMessage name="firstName" component="div" className="text-red-500 text-sm" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium">Last Name <span className='text-red'>*</span></label>
                                <Field name="lastName" className="mt-1 w-full border p-2 rounded border-[#C4C4C4]" />
                                <ErrorMessage name="lastName" component="div" className="text-red-500 text-sm" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium">Category  <span className='text-red'>*</span></label>
                                <Field name="category" className="mt-1 w-full border p-2 rounded border-[#C4C4C4]" />
                                 <ErrorMessage name="category" component="div" className="text-red-500 text-sm" />
                            </div>
                        </div>

                        {/* -----------------------------------------------------------Address 1, Address 2, Zipcode -----------------------------------------------*/}
                        <div className="grid grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-medium">Address Line 1<span className='text-red'>*</span></label>
                                <Field name="address1" className="mt-1 w-full border border-[#C4C4C4] p-2 rounded" />
                                <ErrorMessage name="address1" component="div" className="text-red-500 text-sm" />

                            </div>
                            <div>
                                <label className="block text-sm font-medium">Address Line 2 </label>
                                <Field name="address2" className="mt-1 w-full border p-2 border-[#C4C4C4] rounded" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium">Zipcode<span className='text-red'>*</span></label>
                                <Field name="zipcode" className="mt-1 w-full border p-2 rounded border-[#C4C4C4]" />
                                <ErrorMessage name="zipcode" component="div" className="text-red-500 text-sm" />
                            </div>
                        </div>

                        {/* ----------------------------------------------------------------- City, State, Country --------------------------------------------------------------------------*/}
                        <div className="grid grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-medium">City <span className='text-red'>*</span></label>
                                <Field name="city" className="mt-1 w-full border p-2 rounded border-[#C4C4C4]" />
                                <ErrorMessage name="city" component="div" className="text-red-500 text-sm" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium">State<span className='text-red'>*</span></label>
                                <Field name="state" className="mt-1 w-full border p-2 rounded border-[#C4C4C4]" />
                                <ErrorMessage name="state" component="div" className="text-red-500 text-sm" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium">Country<span className='text-red'>*</span></label>
                                <Field name="country" className="mt-1 w-full border p-2 rounded border-[#C4C4C4]" />
                                <ErrorMessage name="country" component="div" className="text-red-500 text-sm" />
                            </div>
                        </div>

                        {/* -------------------------------------------------------------------- SMS 1, SMS 2 ---------------------------------------------------------------------------------*/}
                          <div className="grid grid-cols-2 gap-4">
                              <div>
                                  <label className="block text-sm font-medium mb-1 ">SMS No. 1<span className='text-red'>*</span> </label>
                                  <div className="flex items-center border rounded px-2 py-2 w-full  border-[#C4C4C4]">
                                      <img src={USIcon} alt="US Flag" className="w-6 h-4 mr-2" />
                                      <img src={CaretDown} alt="Down icon" className='mr-2' />
                                      <span className="mr-2"> +1 </span>
                                      <Field name="sms1" className="flex-1 outline-none " />
                                      
                                  </div>
                                  <ErrorMessage name="sms1" component="div" className="text-red-500 text-sm" /> 
                              </div>

                            <div>
                                  <label className="block text-sm font-medium mb-1">SMS No. 2</label>
                                  <div className="flex items-center border rounded px-2 py-2 w-full border-[#C4C4C4]">
                                      <img src={USIcon} alt="US Flag" className="w-6 h-4 mr-2" />
                                      <img src={CaretDown} alt="Down icon" className='mr-2' />
                                      <span className="mr-2"> +1 </span>
                                      <Field name="sms1" className="flex-1 outline-none" />
                                      
                                  </div>
                                  
                              </div>

                        </div>

                        {/* -----------------------------------------------------------------------Email, WhatsApp---------------------------------------------------------------------- */}
                        <div className="grid grid-cols-2 gap-4">
                            <div >
                                <label className="block text-sm font-medium">Email <span className='text-red'>*</span></label>
                                <Field name="email" type="email" className="mt-1 w-full border p-2 rounded border-[#C4C4C4]" />
                                <ErrorMessage name="email" component="div" className="text-red-500 text-sm" />
                            </div>
                            <div>
                                  <label className="block text-sm font-medium mb-1">WhatsApp No.</label>
                                  <div className="flex items-center border rounded px-2 py-2 w-full border-[#C4C4C4]">
                                      <img src={USIcon} alt="US Flag" className="w-6 h-4 mr-2" />
                                      <img src={CaretDown} alt="Down icon" className='mr-2' />
                                      <span className="mr-2"> +1 </span>
                                      <Field
                                          name="sms1"
                                          className="flex-1 outline-none"
                                          placeholder=""
                                      />
                                  </div>
                              </div>

                        </div>

                        {/* -------------------------------------------------------------------------Department, Broadcast----------------------------------------------------------------------- */}
                        <div className="grid grid-cols-2 gap-4">

                            <div>
                                <label className="block text-sm font-medium">Department  <span className='text-red'>*</span></label>
                                <Field name="department" className="mt-1 w-full border p-2 rounded border-[#C4C4C4]" />
                                <ErrorMessage name="department" component="div" className="text-red-500 text-sm" />
                            </div>

                            <div>
                                <label className="block text-sm font-medium">Broadcast List</label>
                                <Field name="broadcastList" className="mt-1 w-full border p-2 border-[#C4C4C4] rounded bg-gray-100 text-gray-500" disabled />
                                
                            </div>
                        </div>

                        {/*--------------------------------------------------------Subscriptions ---------------------------------------------------*/}
                        <div className="mt-4">
                            <p className="font-medium">Subscribe:</p>
                            <div className="flex space-x-6 mt-2">
                                <label className="flex items-center space-x-2 ">
                                    <Field type="checkbox" name="subscribeSMS" />
                                    <span>SMS</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                    <Field type="checkbox" name="subscribeEmail" />
                                    <span>Email</span>
                                </label>
                                <label className="flex items-center space-x-2">
                                    <Field type="checkbox" name="subscribeWhatsApp" />
                                    <span>WhatsApp</span>
                                </label>
                            </div>
                        </div>

                        
                        <div className="text-center pt-4">
                            <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
                                Update Contact
                            </button>
                        </div>
                    </Form>
                </div>
            )}
        </Formik>
    </div>
  )
}

export default ContactForm