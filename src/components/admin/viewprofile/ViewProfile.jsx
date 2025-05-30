import { ErrorMessage, Field, Form, Formik } from "formik";
import { useState } from "react";
import ProfileImage from "../../../assets/images/Profile.jpg";
import { userProfileInitialValues } from "../viewprofile/initialvalues";
import { userProfileValidation } from "../viewprofile/validationschema";
import TitleWithBackButton from "../../common/TitleWithBackButton";
import Usicon from "../../../assets/icons/usflag.svg";
import DeactivateAccount from "../popupbuttons/DeactivateAccount"; 

const ViewProfile = () => {
  const [showDeactivateModal, setShowDeactivateModal] = useState(false);

  const handleDeactivateClick = () => {
    setShowDeactivateModal(true);
  };

  const handleCancelDeactivate = () => {
    setShowDeactivateModal(false);
  };

  const handleConfirmDeactivate = () => {
   
    setShowDeactivateModal(false);
  };

  return (
    <div className="w-full font-Montserrat mobile:w-screen laptop:w-full mobile:py-8 laptop:py-10">
      <div className="text-2xl font-medium mb-4">
        <TitleWithBackButton title="View Profile" path="homepage" />
      </div>

      <div className="w-full bg-white drop-shadow-[0_30px_50px_rgba(19,23,61,0.08)] rounded-lg">
        {/* ---------------------------------------------------------------Profile Details------------------------------------------------------------ */}
        <div className="flex items-center space-x-4 p-[40px]">
          <div className="relative">
            <img
              src={ProfileImage}
              alt="Profile"
              className="h-[165px] w-[165px] rounded-full object-cover object-top"
            />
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
              <Form className="mx-auto p-6 space-y-6 bg-white rounded shadow font-Montserrat">
                {/*--------------------------------------------------------------------------- First Name, Last name, Mobile No.----------------------------------------------------------------------*/}
                <div className="grid 300:grid-cols-1 768:grid-cols-2 1585:grid-cols-3 gap-4">
                  <div className=''>
                    <fieldset className='border-[1.5px] border-[#C4C4C4] p-2 px-3 rounded-lg text-[13px]'>
                      <legend>First Name <span className='text-red'>*</span></legend>
                      <Field name="firstName" placeholder="First Name" className="w-full text-lg outline-none" />
                    </fieldset>
                    <ErrorMessage name="firstName" component="div" className="text-red text-sm" />
                  </div>

                  <div className=''>
                    <fieldset className='border-[1.5px] border-[#C4C4C4] p-2 px-3 rounded-lg text-[13px]'>
                      <legend>Last Name <span className='text-red'>*</span></legend>
                      <Field name="lastname" placeholder="Last Name" className="w-full text-lg outline-none" />
                    </fieldset>
                    <ErrorMessage name="lastname" component="div" className="text-red text-sm" />
                  </div>

                  <div className=''>
                    <fieldset className='border-[1.5px] py-1.5 border-[#C4C4C4] px-3 rounded-lg text-[13px]'>
                      <legend>Mobile No. <span className='text-red'>*</span></legend>
                      <div className="flex items-center rounded w-full outline-none">
                        <img src={Usicon} alt="US Flag" className="w-6 h-4 mr-2" />
                        <span className="mr-2">+1</span>
                        <Field name="mobile" className="flex-1 outline-none text-[16px]" />
                      </div>
                    </fieldset>
                    <ErrorMessage name="mobile" component="div" className="text-red text-sm" />
                  </div>
                </div>

                {/* --------------------------------------------------------------------------Organization name, Job Title------------------------------------------------------------------------------------*/}
                <div className="grid 300:grid-cols-1 768:grid-cols-2 gap-4">
                  <div className=''>
                    <fieldset className='border-[1.5px] border-[#C4C4C4] p-2 px-3 rounded-lg text-[13px]'>
                      <legend>Organization Name <span className='text-red'>*</span></legend>
                      <Field name="organization" placeholder="Organization Name" className="w-full text-lg outline-none" />
                    </fieldset>
                    <ErrorMessage name="organization" component="div" className="text-red text-sm" />
                  </div>

                  <div className=''>
                    <fieldset className='border-[1.5px] border-[#C4C4C4] p-2 px-3 rounded-lg text-[13px]'>
                      <legend>Job Title <span className='text-red'>*</span></legend>
                      <Field name="jobTitle" placeholder="Job Title" className="w-full text-lg outline-none" />
                    </fieldset>
                    <ErrorMessage name="jobTitle" component="div" className="text-red text-sm" />
                  </div>
                </div>

                {/* ---------------------------------------------------------------------------------------User ID, Email--------------------------------------------------------------------------------------------------------- */}
                <div className="grid 300:grid-cols-1 768:grid-cols-2 gap-4">
                  <div className=''>
                    <fieldset className='border-[1.5px] border-[#C4C4C4] p-2 px-3 rounded-lg text-[13px]'>
                      <legend>User ID <span className='text-red'>*</span></legend>
                      <Field name="userId" placeholder="User ID" className="w-full text-lg outline-none" />
                    </fieldset>
                    <ErrorMessage name="userId" component="div" className="text-red text-sm" />
                  </div>

                  <div className=''>
                    <fieldset className='border-[1.5px] border-[#C4C4C4] p-2 px-3 rounded-lg text-[13px]'>
                      <legend>Email <span className='text-red'>*</span></legend>
                      <Field name="email" placeholder="Email" className="w-full text-lg outline-none" />
                    </fieldset>
                    <ErrorMessage name="email" component="div" className="text-red text-sm" />
                  </div>
                </div>

                <div>
                  <h3 className="text-[24px] text-black font-semibold mb-6">
                    Change Password
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className='border-[1.5px] border-[#C4C4C4] p-2 px-3 rounded-lg text-[13px]'>
                        <Field name="oldPassword" type="password" placeholder="Old Password" className="w-full text-lg outline-none" />
                      <ErrorMessage name="oldPassword" component="div" className="text-red text-sm" />
                    </div>

                    <div className='border-[1.5px] border-[#C4C4C4] p-2 px-3 rounded-lg text-[13px]'>
                        <Field name="newPassword" type="password" placeholder="New Password" className="w-full text-lg outline-none" />
                      <ErrorMessage name="newPassword" component="div" className="text-red text-sm" />
                    </div>

                    <div className='border-[1.5px] border-[#C4C4C4] p-2 px-3 rounded-lg text-[13px]'>
                        <Field name="confirmPassword" type="password" placeholder="Confirm Password" className="w-full text-lg outline-none" />
                      <ErrorMessage name="confirmPassword" component="div" className="text-red text-sm" />
                    </div>
                  </div>
                </div>

                <div className="text-center pt-4">
                  <div className="flex justify-center gap-4 font-medium">
                    <button
                      type="submit"
                      className="bg-tertiary text-white px-6 py-2 rounded hover:bg-primary-dark text-[clamp(16px,2.5vw,18px)]"
                    >
                      Update
                    </button>
                    <button
                      type="button"
                      onClick={handleDeactivateClick}
                      className="border border-tertiary text-tertiary px-6 py-2 rounded text-[clamp(16px,2.5vw,18px)] cursor-pointer"
                    >
                      Deactivate Account
                    </button>
                  </div>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>

      {/* Deactivate Account Modal */}
      {showDeactivateModal && (
        <DeactivateAccount
          onCancel={handleCancelDeactivate}
          onDeactivate={handleConfirmDeactivate}
        />
      )}
    </div>
  );
};

export default ViewProfile;