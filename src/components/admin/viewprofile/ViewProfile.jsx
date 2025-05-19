import { ErrorMessage, Field, Form, Formik } from 'formik';
import ProfileImage from '../../../assets/images/Profile.jpg';
import { userProfileInitialValues } from '../viewprofile/initialvalues';
import { userProfileValidation } from '../viewprofile/validationschema';

const ViewProfile = () => {
    return (
        <div className='w-full   font-Montserrat '>
            <p className='text-2xl pb-6 pt-10'> View Profile </p>
            <div className='w-full bg-white rounded-lg '>
                {/* ---------------------------------------------------------------Profile Details------------------------------------------------------------ */}
                <div className="flex items-center space-x-4 p-[40px]">
                    <div className="relative">
                        <img src={ProfileImage} alt="Profile" className="h-[165px] w-[165px] rounded-full object-cover object-top " />

                    </div>
                    <div>
                        <h2 className="text-[32px] font-semibold">Tiana Levin</h2>
                        <p className="text-[#909090] text-[18px]">Super Admin</p>
                    </div>
                </div>
                <div>
                    <Formik
                        initialValues={userProfileInitialValues}
                        validationSchema={userProfileValidation}
                        onSubmit={(values) => console.log(values)}
                    >
                        {() => (
                            <Form className="space-y-6 pl-6 pr-6 font-Montserrat ">

                                <div className="grid grid-cols-3 gap-6">
                                    <fieldset className="relative">
                                        <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-sm text-grey duration-300 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:scale-100 peer-focus:top-2 peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:px-2 rtl:peer-focus:left-auto rtl:peer-focus:translate-x-1/4 dark:text-grey">First Name<span className="text-red">*</span></label>
                                        <Field name="firstName" className="w-full border rounded px-3 py-2" />
                                        <ErrorMessage name="firstName" component="div" className="text-red text-xs" />
                                    </fieldset>

                                    <fieldset className="relative">
                                        <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-sm text-grey duration-300 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:scale-100 peer-focus:top-2 peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:px-2 rtl:peer-focus:left-auto rtl:peer-focus:translate-x-1/4 dark:text-grey">Last Name<span className="text-red">*</span></label>
                                        <Field name="lastname" className="w-full border rounded px-3 py-2" />
                                        <ErrorMessage name="lastname" component="div" className="text-red text-xs" />
                                    </fieldset>

                                    <fieldset className="relative">
                                        <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-sm 
                                    text-grey duration-300 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:scale-100 
                                    peer-focus:top-2 peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:px-2 rtl:peer-focus:left-auto rtl:peer-focus:translate-x-1/4
                                     dark:text-grey">Mobile No.<span className="text-red">*</span></label>
                                        <Field name="mobile" className="w-full border rounded px-3 py-2" />
                                        <ErrorMessage name="mobile" component="div" className="text-red text-xs" />
                                    </fieldset>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <fieldset className="relative">
                                        <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-sm text-grey duration-300 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 
                                    peer-placeholder-shown:scale-100 peer-focus:top-2 peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:px-2 
                                    rtl:peer-focus:left-auto rtl:peer-focus:translate-x-1/4 dark:text-grey">Organization Name<span className="text-red">*</span></label>
                                        <Field name="organization" className="w-full border rounded px-3 py-2" />
                                    </fieldset>

                                    <fieldset className="relative">
                                        <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-sm text-grey duration-300 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:scale-100 peer-focus:top-2 peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:px-2 rtl:peer-focus:left-auto rtl:peer-focus:translate-x-1/4 dark:text-grey">Job Title <span className="text-red">*</span></label>
                                        <Field name="jobTitle" className="w-full border rounded px-3 py-2" />
                                        <ErrorMessage name="jobTitle" component="div" className="text-red text-xs" />
                                    </fieldset>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <fieldset className="relative">
                                        <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-sm text-grey duration-300 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:scale-100 peer-focus:top-2 peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:px-2 rtl:peer-focus:left-auto rtl:peer-focus:translate-x-1/4 dark:text-grey">User ID <span className="text-red">*</span></label>
                                        <Field name="userId" className="w-full border rounded px-3 py-2" />
                                        <ErrorMessage name="userId" component="div" className="text-red text-xs" />

                                    </fieldset>

                                    <fieldset className="relative">
                                        <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-sm text-grey duration-300 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:scale-100 peer-focus:top-2 peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:px-2 rtl:peer-focus:left-auto rtl:peer-focus:translate-x-1/4 dark:text-grey">Email <span className="text-red">*</span></label>
                                        <Field name="email" className="w-full border rounded px-3 py-2" />
                                        <ErrorMessage name="email" component="div" className="text-red text-xs" />
                                    </fieldset>
                                </div>

                                <div>
                                    <h3 className="text-[24px] text-[#232323] font-semibold mb-2 ">Change Password</h3>
                                    <div className="grid grid-cols-3 gap-6">
                                        <fieldset className="relative">
                                            <label className="block text-sm text-gray-700">Old Password</label>
                                            <Field name="oldPassword" type="password" className="w-full border rounded px-3 py-2" />
                                        </fieldset>

                                        <fieldset className="relative">
                                            <label className="block text-sm text-gray-700">New Password</label>
                                            <Field name="newPassword" type="password" className="w-full border rounded px-3 py-2" />
                                            <ErrorMessage name="newPassword" component="div" className="text-red text-xs" />
                                        </fieldset>

                                        <fieldset className="relative">
                                            <label className="block text-sm text-gray-700">Confirm Password</label>
                                            <Field name="confirmPassword" type="password" className="w-full border rounded px-3 py-2" />
                                            <ErrorMessage name="confirmPassword" component="div" className="text-red text-xs" />
                                        </fieldset>
                                    </div>
                                </div>

                                <div className="flex justify-center gap-4 pb-[73px] pt-10">
                                    <button type="submit" className="bg-tertiary text-white px-6 py-2 rounded hover:bg-primary-dark">
                                        Update
                                    </button>
                                    <button type="button" className="border border-tertiary text-tertiary px-6 py-2 rounded ">
                                        Deactivate Account
                                    </button>
                                </div>
                            </Form>
                        )}
                    </Formik>
                </div>
            </div>
        </div>
    );
};

export default ViewProfile;
