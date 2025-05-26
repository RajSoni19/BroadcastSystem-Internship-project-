// import React from 'react';
// import { Formik, Form, Field, ErrorMessage } from 'formik';
// import * as Yup from 'yup';
// import BackButton from '../../../assets/icons/Back.svg';
// import { Link } from 'react-router-dom';
// import initialValues from '../../../Formik/initialValues/AddContact.initialvalues';
// import validationSchema from '../../../Formik/validationSchema/AddContact.validationschema';
// import USIcon from '../../../assets/icons/USFlagIcon.svg'
// import CaretDown from '../../../assets/icons/caret--down.svg'

// const ContactForm = ({ text, link }) => {
//     return (
//         <div>


//             <Formik
//                 initialValues={initialValues}
//                 validationSchema={validationSchema}
//                 onSubmit={(values) => {
//                     console.log('Form submitted', values);
//                 }}
//             >
//                 {() => (
//                     <div className='w-full pb-[126px] rounded-lg font-Montserrat'>
//                         <div className='pb-6 pt-10 flex justify-between'>
//                             <p className='text-2xl '>{text}</p>
//                             <Link to={link} className='flex gap-2 text-[18px] ' >
//                                 <img src={BackButton} alt="Back Button" className='w-1.5 h-3 mt-[5px] ' />
//                                 Back
//                             </Link>
//                         </div>


//                         <Form className="mx-auto p-6 space-y-6 bg-white rounded shadow font-Montserrat ">
//                             {/* ---------------------------------------------------------------------------Name and Category -------------------------------------------- */}
//                             <div className="grid grid-cols-3 gap-4 ">
//                                 <div>
//                                     <fieldset className=' border-[1.5px] border-[#C4C4C4] p-2 px-3 rounded-lg text-[13px]'>
//                                         <legend>First Name <span className='text-red'>*</span></legend>
//                                         <Field name="firstName" className="w-full text-lg  outline-none  " />
//                                     </fieldset>
//                                     <ErrorMessage name="firstName" component="div" className="text-red text-sm" />
//                                 </div>
//                                 <div>
//                                     <fieldset className='border-[1.5px] border-[#C4C4C4] p-2 px-3 rounded-lg text-[13px]'>
//                                         <legend>Last Name <span className='text-red'>*</span></legend>
//                                         <Field name="lastName" placeholder="Last Name" className="w-full text-lg outline-none " />
//                                     </fieldset>
//                                     <ErrorMessage name="lastName" component="div" className="text-red text-sm" />
//                                 </div>
//                                 <div>
//                                     <fieldset className='border-[1.5px] border-[#C4C4C4] p-2 px-3 rounded-lg text-[13px]'>
//                                         <legend>Category <span className='text-red'>*</span></legend>
//                                         <Field name="cetegory" placeholder="Category" className="w-full text-lg outline-none " />
//                                     </fieldset>
//                                     <ErrorMessage name="category" component="div" className="text-red text-sm" />
//                                 </div>

//                             </div>

//                             {/* ------------------------------------------------------------------Address 1, Address 2, Zipcode -----------------------------------------------*/}
//                             <div className="grid grid-cols-3 gap-4">
//                                 <div>
//                                     <fieldset className='border-[1.5px] border-[#C4C4C4] p-2 px-3 rounded-lg text-[13px]'>
//                                         <legend>Address Line 1 <span className='text-red'>*</span></legend>
//                                         <Field name="address1" placeholder="Address Line 1" className="w-full text-lg outline-none " />
//                                     </fieldset>
//                                     <ErrorMessage name="address1" component="div" className="text-red text-sm" />

//                                 </div>

//                                 <div>
//                                     <fieldset className='border-[1.5px] border-[#C4C4C4] p-2 px-3 rounded-lg text-[13px]'>
//                                         <legend>Address Line 1 <span className='text-red'>*</span></legend>
//                                     <Field name="address2" placeholder="Address Line 2" className="w-full text-lg outline-none " />
//                                     </fieldset>
//                                 </div>

//                                 <div>
//                                     <fieldset className='border-[1.5px] border-[#C4C4C4] p-2 px-3 rounded-lg text-[13px]'>
//                                         <legend>Zipcode <span className='text-red'>*</span></legend> 
//                                     <Field name="zipcode" placeholder="Zipcode" className=" w-full text-lg outline-none" />
//                                     </fieldset>
//                                     <ErrorMessage name="zipcode" component="div" className="text-red text-sm" />
//                                 </div>
//                             </div>

//                             {/* ----------------------------------------------------------------------- City, State, Country --------------------------------------------------------------------------*/}
//                             <div className="grid grid-cols-3 gap-4">
//                                 <div>
//                                     <fieldset className=' border-[1.5px] border-[#C4C4C4] px-3 rounded-lg text-[13px]'>
//                                         <legend className=''>Country</legend>
//                                         <select name="" id="" className='outline-none w-full text-[#232323] py-[8px] px-[16px] flex justify-center text-[16px]'>
//                                             <option value="Whatsapp Template" className='' >USA</option>
//                                             <option value="1" className='w-3'>India</option>
//                                         </select>
//                                     </fieldset>
//                                     <ErrorMessage name="country" component="div" className="text-red-500 text-sm" />
//                                 </div>


//                                 <div>
//                                     <fieldset className=' border-[1.5px] border-[#C4C4C4] px-3 rounded-lg text-[13px]'>
//                                         <legend className=''>State</legend>
//                                         <select name="" id="" className='outline-none w-full text-[#232323] py-[8px] px-[16px] flex justify-center text-[16px]'>
//                                             <option value="Whatsapp Template" className='' >Gujarat</option>
//                                             <option value="1" className='w-3'>Maharastra</option>
//                                         </select>
//                                     </fieldset>
//                                     <ErrorMessage name="state" component="div" className="text-red-500 text-sm" />
//                                 </div>
//                                 <div>
//                                     <fieldset className=' border-[1.5px] border-[#C4C4C4] px-3 rounded-lg text-[13px]'>
//                                         <legend className=''>City</legend>
//                                         <select name="" id="" className='outline-none w-full text-[#232323] py-[8px] px-[16px] flex justify-center text-[16px]'>
//                                             <option value="Whatsapp Template" className='' >Select City</option>
//                                             <option value="1" className='w-3'> Option </option>
//                                         </select>
//                                     </fieldset>
//                                     <ErrorMessage name="city" component="div" className="text-red-500 text-sm" />
//                                 </div>
//                             </div>

//                             {/* --------------------------------------------------------------------------- SMS 1, SMS 2 ---------------------------------------------------------------------------------*/}
//                             <div className="grid grid-cols-2 gap-4">
//                                 <div>
//                                     <fieldset className=' border-[1.5px] py-3.5 border-[#C4C4C4]  px-3 rounded-lg text-[13px]'>
//                                         <legend className=''>SMS No. 1 <span className='text-red'>*</span></legend>
//                                         <div className="flex items-center rounded  w-full   outline-none">
//                                             <img src={USIcon} alt="US Flag" className="w-6 h-4 mr-2" />
//                                             <img src={CaretDown} alt="Down icon" className='mr-2' />
//                                             <span className="mr-2"> +1 </span>
//                                             <Field name="sms1" className="flex-1 outline-none text-[16px]" />

//                                         </div>
//                                     </fieldset>
//                                     <ErrorMessage name="sms1" component="div" className="text-red-500 text-sm" />
//                                 </div>

//                                 <div>
//                                     <fieldset className=' border-[1.5px] py-3.5 border-[#C4C4C4]  px-3 rounded-lg text-[13px]'>
//                                         <legend className=''>SMS No. 2 </legend>
//                                         <div className="flex items-center rounded  w-full   outline-none">
//                                             <img src={USIcon} alt="US Flag" className="w-6 h-4 mr-2" />
//                                             <img src={CaretDown} alt="Down icon" className='mr-2' />
//                                             <span className="mr-2"> +1 </span>
//                                             <Field name="sms2" className="flex-1 outline-none text-[16px] " />

//                                         </div>
//                                     </fieldset>
                                  
//                                 </div>

//                             </div>

//                             {/* -----------------------------------------------------------------------------Email, WhatsApp---------------------------------------------------------------------- */}
//                             <div className="grid grid-cols-2 gap-4">
//                                 <div >
//                                     <fieldset className='border-[1.5px] border-[#C4C4C4] p-2 px-3 rounded-lg text-[13px]'>
//                                         <legend>Email <span className='text-red'>*</span></legend> 
//                                     <Field name="email" type="email" placeholder="Email" className=" w-full text-lg outline-none" />
//                                     </fieldset>
//                                     <ErrorMessage name="email" component="div" className="text-red-500 text-sm" />
//                                 </div>
//                                 <div>
//                                     <fieldset className=' border-[1.5px] py-3.5 border-[#C4C4C4]  px-3 rounded-lg text-[13px]'>
//                                         <legend className=''>WhatsApp No. <span className='text-red'>*</span></legend>
//                                         <div className="flex items-center rounded  w-full   outline-none">
//                                             <img src={USIcon} alt="US Flag" className="w-6 h-4 mr-2" />
//                                             <img src={CaretDown} alt="Down icon" className='mr-2' />
//                                             <span className="mr-2"> +1 </span>
//                                             <Field name="whatsapp" className="flex-1 outline-none text-[16px] " />

//                                         </div>
//                                     </fieldset>
//                                     <ErrorMessage name="whatsapp" component="div" className="text-red-500 text-sm" />
//                                 </div>

//                             </div>

//                             {/* --------------------------------------------------------------------------------Department, Broadcast----------------------------------------------------------------------- */}
//                             <div className="grid grid-cols-2 gap-4">

//                                 <div>
//                                     <fieldset className='border-[1.5px] border-[#C4C4C4] p-2 px-3 rounded-lg text-[13px]'>
//                                         <legend>Department <span className='text-red'>*</span></legend> 
//                                     <Field name="department" placeholder="Department name" className=" w-full text-lg outline-none" />
//                                     </fieldset>
//                                     <ErrorMessage name="department" component="div" className="text-red-500 text-sm" />
//                                 </div>

//                                 <div>
//                                     <fieldset className=' border-[1.5px]  bg-gray-100 border-[#C4C4C4]  px-3 rounded-lg text-[13px]'>
//                                         <legend className=''>Broadcast List</legend>
//                                         <div className="flex items-center rounded  w-full   outline-none">

//                                             <Field name="broadcastList" className=" w-full  p-2 border-[#C4C4C4] rounded bg-gray-100 text-gray-500 text-[16px]" disabled />


//                                         </div>
//                                     </fieldset>
                                    
//                                 </div>
//                             </div>

//                             {/*------------------------------------------------------------------------------Subscriptions ---------------------------------------------------*/}
//                             <div className="">
//                                 <p className="font-medium">Subscribe:</p>
//                                 <div className="flex space-x-6 mt-2">
//                                     <label className="flex items-center space-x-2 ">
//                                         <Field type="checkbox" name="subscribeSMS" />
//                                         <span>SMS</span>
//                                     </label>
//                                     <label className="flex items-center space-x-2">
//                                         <Field type="checkbox" name="subscribeEmail" />
//                                         <span>Email</span>
//                                     </label>
//                                     <label className="flex items-center space-x-2">
//                                         <Field type="checkbox" name="subscribeWhatsApp" />
//                                         <span>WhatsApp</span>
//                                     </label>
//                                 </div>
//                             </div>

//                             {/* ----------------------------------------------------------------------------------Submit Button---------------------------------------------------- */}
//                             <div className="text-center pt-4">
//                                 <button type="submit" className="bg-blue text-white px-6 py-2 rounded ">
//                                     {text}
//                                 </button>
//                             </div>
//                         </Form>
//                     </div>
//                 )}
//             </Formik>
//         </div>
//     )
// }

// export default ContactForm
import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import BackButton from '../../../assets/icons/Back.svg';
import { Link } from 'react-router-dom';
import initialValues from '../../../Formik/initialValues/AddContact.initialvalues';
import validationSchema from '../../../Formik/validationSchema/AddContact.validationschema';
import USIcon from '../../../assets/icons/USFlagIcon.svg'
import CaretDown from '../../../assets/icons/caret--down.svg'

const ContactForm = ({ text, link }) => {

    return (
        <div>
            <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={(values) => {
                    console.log('Form submitted', values);
                }}
            >
                {({ values, setFieldValue }) => (
                    <div className='w-full pb-[126px] rounded-lg font-Montserrat'>
                        <div className='pb-6 pt-10 flex justify-between'>
                            <p className='text-2xl '>{text}</p>
                            <Link to={link} className='flex gap-2 text-[18px] ' >
                                <img src={BackButton} alt="Back Button" className='w-1.5 h-3 mt-[5px] ' />
                                Back
                            </Link>
                        </div>

                        <Form className="mx-auto p-6 space-y-6 bg-white rounded shadow font-Montserrat ">
                            {/* ---------------------------------------------------------------------------Name and Category -------------------------------------------- */}
                            <div className="grid grid-cols-3 gap-4 ">
                                <div>
                                    <fieldset className=' border-[1.5px] border-[#C4C4C4] p-2 px-3 rounded-lg text-[13px]'>
                                        <legend>First Name <span className='text-red'>*</span></legend>
                                        <Field name="firstName" className="w-full text-lg  outline-none  " />
                                    </fieldset>
                                    <ErrorMessage name="firstName" component="div" className="text-red text-sm" />
                                </div>
                                <div>
                                    <fieldset className='border-[1.5px] border-[#C4C4C4] p-2 px-3 rounded-lg text-[13px]'>
                                        <legend>Last Name <span className='text-red'>*</span></legend>
                                        <Field name="lastName" placeholder="Last Name" className="w-full text-lg outline-none " />
                                    </fieldset>
                                    <ErrorMessage name="lastName" component="div" className="text-red text-sm" />
                                </div>
                                <div>
                                    <fieldset className='border-[1.5px] border-[#C4C4C4] p-2 px-3 rounded-lg text-[13px]'>
                                        <legend>Category <span className='text-red'>*</span></legend>
                                        <Field name="cetegory" placeholder="Category" className="w-full text-lg outline-none " />
                                    </fieldset>
                                    <ErrorMessage name="category" component="div" className="text-red text-sm" />
                                </div>
                            </div>

                            {/* ------------------------------------------------------------------Address 1, Address 2, Zipcode -----------------------------------------------*/}
                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <fieldset className='border-[1.5px] border-[#C4C4C4] p-2 px-3 rounded-lg text-[13px]'>
                                        <legend>Address Line 1 <span className='text-red'>*</span></legend>
                                        <Field name="address1" placeholder="Address Line 1" className="w-full text-lg outline-none " />
                                    </fieldset>
                                    <ErrorMessage name="address1" component="div" className="text-red text-sm" />
                                </div>

                                <div>
                                    <fieldset className='border-[1.5px] border-[#C4C4C4] p-2 px-3 rounded-lg text-[13px]'>
                                        <legend>Address Line 2 <span className='text-red'>*</span></legend>
                                    <Field name="address2" placeholder="Address Line 2" className="w-full text-lg outline-none " />
                                    </fieldset>
                                </div>

                                <div>
                                    <fieldset className='border-[1.5px] border-[#C4C4C4] p-2 px-3 rounded-lg text-[13px]'>
                                        <legend>Zipcode <span className='text-red'>*</span></legend> 
                                    <Field name="zipcode" placeholder="Zipcode" className=" w-full text-lg outline-none" />
                                    </fieldset>
                                    <ErrorMessage name="zipcode" component="div" className="text-red text-sm" />
                                </div>
                            </div>

                            {/* ----------------------------------------------------------------------- City, State, Country --------------------------------------------------------------------------*/}
                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <fieldset className=' border-[1.5px] border-[#C4C4C4] px-3 rounded-lg text-[13px]'>
                                        <legend className=''>Country</legend>
                                        <select name="" id="" className='outline-none w-full text-[#232323] py-[8px] px-[16px] flex justify-center text-[16px]'>
                                            <option value="Whatsapp Template" className='' >USA</option>
                                            <option value="1" className='w-3'>India</option>
                                        </select>
                                    </fieldset>
                                    <ErrorMessage name="country" component="div" className="text-red-500 text-sm" />
                                </div>

                                <div>
                                    <fieldset className=' border-[1.5px] border-[#C4C4C4] px-3 rounded-lg text-[13px]'>
                                        <legend className=''>State</legend>
                                        <select name="" id="" className='outline-none w-full text-[#232323] py-[8px] px-[16px] flex justify-center text-[16px]'>
                                            <option value="Whatsapp Template" className='' >Gujarat</option>
                                            <option value="1" className='w-3'>Maharastra</option>
                                        </select>
                                    </fieldset>
                                    <ErrorMessage name="state" component="div" className="text-red-500 text-sm" />
                                </div>
                                <div>
                                    <fieldset className=' border-[1.5px] border-[#C4C4C4] px-3 rounded-lg text-[13px]'>
                                        <legend className=''>City</legend>
                                        <select name="" id="" className='outline-none w-full text-[#232323] py-[8px] px-[16px] flex justify-center text-[16px]'>
                                            <option value="Whatsapp Template" className='' >Select City</option>
                                            <option value="1" className='w-3'> Option </option>
                                        </select>
                                    </fieldset>
                                    <ErrorMessage name="city" component="div" className="text-red-500 text-sm" />
                                </div>
                            </div>

                            {/* --------------------------------------------------------------------------- SMS 1, SMS 2 ---------------------------------------------------------------------------------*/}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <fieldset className=' border-[1.5px] py-3.5 border-[#C4C4C4]  px-3 rounded-lg text-[13px]'>
                                        <legend className=''>SMS No. 1 <span className='text-red'>*</span></legend>
                                        <div className="flex items-center rounded  w-full   outline-none">
                                            <img src={USIcon} alt="US Flag" className="w-6 h-4 mr-2" />
                                            <img src={CaretDown} alt="Down icon" className='mr-2' />
                                            <span className="mr-2"> +1 </span>
                                            <Field name="sms1" className="flex-1 outline-none text-[16px]" />
                                        </div>
                                    </fieldset>
                                    <ErrorMessage name="sms1" component="div" className="text-red-500 text-sm" />
                                </div>

                                <div>
                                    <fieldset className=' border-[1.5px] py-3.5 border-[#C4C4C4]  px-3 rounded-lg text-[13px]'>
                                        <legend className=''>SMS No. 2 </legend>
                                        <div className="flex items-center rounded  w-full   outline-none">
                                            <img src={USIcon} alt="US Flag" className="w-6 h-4 mr-2" />
                                            <img src={CaretDown} alt="Down icon" className='mr-2' />
                                            <span className="mr-2"> +1 </span>
                                            <Field name="sms2" className="flex-1 outline-none text-[16px] " />
                                        </div>
                                    </fieldset>
                                </div>
                            </div>

                            {/* -----------------------------------------------------------------------------Email, WhatsApp---------------------------------------------------------------------- */}
                            <div className="grid grid-cols-2 gap-4">
                                <div >
                                    <fieldset className='border-[1.5px] border-[#C4C4C4] p-2 px-3 rounded-lg text-[13px]'>
                                        <legend>Email <span className='text-red'>*</span></legend> 
                                    <Field name="email" type="email" placeholder="Email" className=" w-full text-lg outline-none" />
                                    </fieldset>
                                    <ErrorMessage name="email" component="div" className="text-red-500 text-sm" />
                                </div>
                                <div>
                                    <fieldset className=' border-[1.5px] py-3.5 border-[#C4C4C4]  px-3 rounded-lg text-[13px]'>
                                        <legend className=''>WhatsApp No. <span className='text-red'>*</span></legend>
                                        <div className="flex items-center rounded  w-full   outline-none">
                                            <img src={USIcon} alt="US Flag" className="w-6 h-4 mr-2" />
                                            <img src={CaretDown} alt="Down icon" className='mr-2' />
                                            <span className="mr-2"> +1 </span>
                                            <Field name="whatsapp" className="flex-1 outline-none text-[16px] " />
                                        </div>
                                    </fieldset>
                                    <ErrorMessage name="whatsapp" component="div" className="text-red-500 text-sm" />
                                </div>
                            </div>

                            {/* --------------------------------------------------------------------------------Department, Broadcast----------------------------------------------------------------------- */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <fieldset className='border-[1.5px] border-[#C4C4C4] p-2 px-3 rounded-lg text-[13px]'>
                                        <legend>Department <span className='text-red'>*</span></legend> 
                                    <Field name="department" placeholder="Department name" className=" w-full text-lg outline-none" />
                                    </fieldset>
                                    <ErrorMessage name="department" component="div" className="text-red-500 text-sm" />
                                </div>

                                <div>
                                    <fieldset className=' border-[1.5px]  bg-gray-100 border-[#C4C4C4]  px-3 rounded-lg text-[13px]'>
                                        <legend className=''>Broadcast List</legend>
                                        <div className="flex items-center rounded  w-full   outline-none">
                                            <Field name="broadcastList" className=" w-full  p-2 border-[#C4C4C4] rounded bg-gray-100 text-gray-500 text-[16px]" disabled />
                                        </div>
                                    </fieldset>
                                </div>
                            </div>

                            {/*------------------------------------------------------------------------------Subscriptions ---------------------------------------------------*/}
                            <div className="">
                                <p className="font-medium">Subscribe:</p>
                                <div className="flex space-x-6 mt-2">
                                    <label className="flex items-center space-x-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            name="subscribe.sms"
                                            checked={values.subscribe?.sms || false}
                                            onChange={(e) => setFieldValue('subscribe.sms', e.target.checked)}
                                            className="cursor-pointer"
                                        />
                                        <span>SMS</span>
                                    </label>
                                    <label className="flex items-center space-x-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            name="subscribe.email"
                                            checked={values.subscribe?.email || false}
                                            onChange={(e) => setFieldValue('subscribe.email', e.target.checked)}
                                            className="cursor-pointer"
                                        />
                                        <span>Email</span>
                                    </label>
                                    <label className="flex items-center space-x-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            name="subscribe.whatsapp"
                                            checked={values.subscribe?.whatsapp || false}
                                            onChange={(e) => setFieldValue('subscribe.whatsapp', e.target.checked)}
                                            className="cursor-pointer"
                                        />
                                        <span>WhatsApp</span>
                                    </label>
                                </div>
                            </div>

                            {/* ----------------------------------------------------------------------------------Submit Button---------------------------------------------------- */}
                            <div className="text-center pt-4">
                                <button type="submit" className="bg-blue text-white px-6 py-2 rounded ">
                                    {text}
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