
import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import BackButton from '../../../assets/icons/BackButton.svg';
import { Link } from 'react-router-dom';

const validationSchema = Yup.object({
    firstName: Yup.string().required('Required'),
    lastName: Yup.string().required('Required'),
    category: Yup.string(),
    address1: Yup.string(),
    address2: Yup.string(),
    zipcode: Yup.string(),
    city: Yup.string(),
    state: Yup.string(),
    country: Yup.string(),
    sms1: Yup.string(),
    sms2: Yup.string(),
    whatsapp: Yup.string(),
    email: Yup.string().email('Invalid email'),
    department: Yup.string().required('Required'),
    broadcastList: Yup.string(),
});

const EditContact = () => {
    return (
        <Formik
            initialValues={{
                firstName: '',
                lastName: '',
                category: ' ',
                address1: ' .',
                address2: '',
                zipcode: '',
                city: '',
                state: '',
                country: ' ',
                sms1: '',
                sms2: '',
                whatsapp: '',
                email: '',
                department: ' ',
                broadcastList: 'Test 1',
                subscribeSMS: false,
                subscribeEmail: false,
                subscribeWhatsApp: false,
            }}
            validationSchema={validationSchema}
            onSubmit={(values) => {
                console.log('Form submitted', values);
            }}
        >
            {() => (
                <div className='pl-[20px] pr-[32px] pb-[126px] rounded-lg '>
                    <div className='pb-6 pt-10 flex justify-between'>
                        <p className='text-2xl '>Edit Contact</p>
                        <Link to="/admin/ManageContactsTest1" >
                            <img src={BackButton} alt="Back Button" />
                        </Link>
                    </div>


                    <Form className="mx-auto p-6 space-y-6 bg-white rounded shadow font-Montserrat">
                        {/* ----------------------------------------------------------Name and Category ---------------------------------------- */}
                        <div className="grid grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-medium">First Name <span className='text-red'>*</span></label>
                                <Field name="firstName" className="mt-1 w-full border p-2 rounded" />
                                <ErrorMessage name="firstName" component="div" className="text-red-500 text-sm" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium">Last Name <span className='text-red'>*</span></label>
                                <Field name="lastName" className="mt-1 w-full border p-2 rounded" />
                                <ErrorMessage name="lastName" component="div" className="text-red-500 text-sm" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium">Category</label>
                                <Field name="category" className="mt-1 w-full border p-2 rounded" />
                            </div>
                        </div>

                        {/* -----------------------------------------------------------Address 1, Address 2, Zipcode -----------------------------------------------*/}
                        <div className="grid grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-medium">Address Line 1</label>
                                <Field name="address1" className="mt-1 w-full border p-2 rounded" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium">Address Line 2</label>
                                <Field name="address2" className="mt-1 w-full border p-2 rounded" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium">Zipcode</label>
                                <Field name="zipcode" className="mt-1 w-full border p-2 rounded" />
                            </div>
                        </div>

                        {/* ----------------------------------------------------------------- City, State, Country --------------------------------------------------------------------------*/}
                        <div className="grid grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-medium">City</label>
                                <Field name="city" className="mt-1 w-full border p-2 rounded" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium">State</label>
                                <Field name="state" className="mt-1 w-full border p-2 rounded" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium">Country</label>
                                <Field name="country" className="mt-1 w-full border p-2 rounded" />
                            </div>
                        </div>

                        {/* -------------------------------------------------------------------- SMS 1, SMS 2 ---------------------------------------------------------------------------------*/}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium">SMS No. 1</label>
                                <Field name="sms1" className="mt-1 w-full border p-2 rounded" placeholder="+1" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium">SMS No. 2</label>
                                <Field name="sms2" className="mt-1 w-full border p-2 rounded" placeholder="+1" />
                            </div>

                        </div>

                        {/* -----------------------------------------------------------------------Email, WhatsApp---------------------------------------------------------------------- */}
                        <div className="grid grid-cols-2 gap-4">
                            <div >
                                <label className="block text-sm font-medium">Email</label>
                                <Field name="email" type="email" className="mt-1 w-full border p-2 rounded" />
                                <ErrorMessage name="email" component="div" className="text-red-500 text-sm" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium">WhatsApp No.</label>
                                <Field name="whatsapp" className="mt-1 w-full border p-2 rounded" placeholder="+1" />
                            </div>

                        </div>

                        {/* -------------------------------------------------------------------------Department, Broadcast----------------------------------------------------------------------- */}
                        <div className="grid grid-cols-2 gap-4">

                            <div>
                                <label className="block text-sm font-medium">Department  <span className='text-red'>*</span></label>
                                <Field name="department" className="mt-1 w-full border p-2 rounded" />
                                <ErrorMessage name="department" component="div" className="text-red-500 text-sm" />
                            </div>

                            <div>
                                <label className="block text-sm font-medium">Broadcast List</label>
                                <Field
                                    name="broadcastList"
                                    className="mt-1 w-full border p-2 rounded bg-gray-100 text-gray-500"
                                    disabled
                                />
                            </div>
                        </div>

                        {/*--------------------------------------------------------Subscriptions */}
                        <div className="mt-4">
                            <p className="font-medium">Subscribe:</p>
                            <div className="flex space-x-6 mt-2">
                                <label className="flex items-center space-x-2">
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
    );
};

export default EditContact;