import { ErrorMessage, Field, Form, Formik } from "formik";
import { useState, useRef } from "react";
import ProfileImage from "../../../assets/images/Profile.jpg";
import { userProfileInitialValues } from "../viewprofile/initialvalues";
import { userProfileValidation } from "../viewprofile/validationschema";
import TitleWithBackButton from "../../common/TitleWithBackButton";
import usflag from "../../../assets/icons/usflag.svg";
import down from "../../../assets/icons/downarrow.svg";
import DeactivateAccount from "../popupbuttons/DeactivateAccount";
import UploadImage from '../../../assets/icons/Uploadimage.svg'

const ViewProfile = () => {
  const [showDeactivateModal, setShowDeactivateModal] = useState(false);
  const [focusedFields, setFocusedFields] = useState({});
  const fileInputRef = useRef(null);

  const handleFocus = (field) => {
    setFocusedFields((prev) => ({ ...prev, [field]: true }));
  };

  const handleBlur = (field, formikBlur) => (e) => {
    setFocusedFields((prev) => ({ ...prev, [field]: false }));
    formikBlur(e);
  };

  const handleDeactivateClick = () => {
    setShowDeactivateModal(true);
  };

  const handleCancelDeactivate = () => {
    setShowDeactivateModal(false);
  };

  const handleConfirmDeactivate = () => {
    setShowDeactivateModal(false);
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

   const onChangeFile = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file); //inbuild function of node.js
      setSelectedImage(imageUrl); // Update profile image preview}};
      }
      };
const [selectedImage, setSelectedImage] = useState();

      return (
    <div className="w-full font-Montserrat mobile:w-screen laptop:w-full mobile:py-8 laptop:py-10">
      <div className="text-2xl font-medium mb-4">
        <TitleWithBackButton title="View Profile" path="homepage" />
      </div>
      <div>
        <div className="">
        <div className="w-full bg-white drop-shadow-[0_30px_50px_rgba(19,23,61,0.08)] rounded-lg">
          <div className="flex items-center space-x-4 p-10">
            {/* ---------------------------------------------------------------------Profile Image and Upload Image------------------------------------------------- */}
              <div className="relative laptop:w-[165px] laptop:h-[165px] mobile:w-[120px] mobile:h-[120px]">
              <img src={selectedImage || ProfileImage} alt="Profile" className="w-full h-full rounded-full object-cover object-top" />
              <img src={UploadImage} alt="Upload" className="absolute bottom-0 right-0 laptop:w-12 laptop:h-12 mobile:w-10 mobile:h-10 z-10 cursor-pointer" onClick={handleUploadClick} />
              <input
                type="file"
                ref={fileInputRef}
                onChange={onChangeFile}
                accept="image/*"
                style={{ display: 'none' }}
              />
            </div>

            <div>
              <h2 className="text-[clamp(20px,2vw,32px)] font-semibold">Tiana Levin</h2>
              <p className="text-grey-font text-[clamp(16px,2vw,18px)]">Super Admin</p>
            </div>
          </div>

          <Formik
            initialValues={userProfileInitialValues}
            validationSchema={userProfileValidation}
            onSubmit={(values) => console.log(values)}
          >
            {(formik) => {
              const { values, handleBlur: formikHandleBlur } = formik;
              return (
                <Form className="mx-auto p-6 space-y-6 bg-white rounded shadow font-Montserrat">
                  <div className="grid 300:grid-cols-1 768:grid-cols-2 1585:grid-cols-3 gap-4">
                    {/* ---------------------------------------------------------------------------------First Name -----------------------------*/}
                    <div className="relative w-full">
                      <label
                        htmlFor="firstName"
                        className={`absolute left-3 transition-all duration-200 flex items-center font-Montserrat text-graypagination bg-white z-10 ${focusedFields.firstName || values.firstName
                            ? "text-xs -top-2 px-1"
                            : "top-2.5 text-lg"
                          }`}>
                        First Name <span className="text-red">*</span>
                      </label>
                      <Field
                        type="text"
                        id="firstName"
                        name="firstName"
                        className="w-full h-[48px] px-3 pt-4 pb-1 border border-[#C4C4C4] rounded focus:outline-none text-lg font-Montserrat bg-white"
                        onFocus={() => handleFocus("firstName")}
                        onBlur={handleBlur("firstName", formikHandleBlur)}
                      />
                      <ErrorMessage name="firstName" component="div" className="text-red text-sm mt-1" />
                    </div>

                    {/* ---------------------------------------------------------------------------------Last Name-------------------------------- */}
                    <div className="relative w-full">
                      <label bhtmlFor="lastname"
                        className={`absolute left-3 transition-all duration-200 flex items-center font-Montserrat text-graypagination bg-white z-10 ${focusedFields.lastname || values.lastname
                            ? "text-xs -top-2 px-1"
                            : "top-2.5 text-lg"
                          }`}
                      >
                        Last Name <span className="text-red-500">*</span>
                      </label>
                      <Field
                        type="text"
                        id="lastname"
                        name="lastname"
                        className="w-full h-[48px] px-3 pt-4 pb-1 border border-[#C4C4C4] rounded focus:outline-none text-lg font-Montserrat bg-white"
                        onFocus={() => handleFocus("lastname")}
                        onBlur={handleBlur("lastname", formikHandleBlur)}
                      />
                      <ErrorMessage name="lastname" component="div" className="text-red-500 text-sm mt-1" />
                    </div>

                    {/* -------------------------------------------------------------------------- Mobile No. Field ----------------------------------*/}
                    <div className="relative w-full">
                      <label
                        htmlFor="number"
                        className={`absolute transition-all duration-200 flex items-center font-Montserrat text-graypagination bg-white z-10 ${focusedFields.number || values.number
                            ? "text-xs -top-2 px-1 left-3"
                            : "top-6 -translate-y-1/2 text-lg left-16"
                          }`}>
                        Contact No. <span className="text-red">*</span>
                      </label>
                      <div className="flex items-center w-full h-[48px] border border-bordercolor rounded ">
                        <div className="flex items-center px-1  gap-3 cursor-pointer justify-between h-full">
                          <img src={usflag} alt="US Flag" />
                          <img src={down} alt="Dropdown Arrow" />
                        </div>
                        <Field
                          type="tel"
                          id="number"
                          name="number"
                          className="flex-1 px-1   focus:outline-none text-lg font-Montserrat h-full"
                          onFocus={() => handleFocus("number")}
                          onBlur={handleBlur("number", formikHandleBlur)}
                        />
                      </div>
                      <ErrorMessage
                        name="number"
                        component="div"
                        className="text-red-500 text-sm mt-1"
                      />
                    </div>
                  </div>

                  {/* -------------------------------------------------------------------------Organization and Job Title------------------------------------------------------ */}
                  <div className="grid 300:grid-cols-1 768:grid-cols-2 gap-4">
                    {["organization", "jobTitle"].map((name) => (
                      <div className="relative w-full" key={name}>
                        <label
                          htmlFor={name}
                          className={`absolute left-3 transition-all duration-200 flex items-center font-Montserrat text-graypagination bg-white z-10 ${focusedFields[name] || values[name]
                              ? "text-xs -top-2 px-1"
                              : "top-2.5 text-lg"
                            }`}
                        >
                          {name === "organization" ? "Organization Name" : "Job Title"} <span className="text-red">*</span>
                        </label>
                        <Field
                          type="text"
                          id={name}
                          name={name}
                          className="w-full h-[48px] px-3 pt-4 pb-1 border border-[#C4C4C4] rounded focus:outline-none text-lg font-Montserrat bg-white"
                          onFocus={() => handleFocus(name)}
                          onBlur={handleBlur(name, formikHandleBlur)}
                        />
                        <ErrorMessage name={name} component="div" className="text-red text-sm mt-1" />
                      </div>
                    ))}
                  </div>

                  {/*------------------------------------------------------------------------------ User ID and Email------------------------------------------- */}
                  <div className="grid 300:grid-cols-1 768:grid-cols-2 gap-4">
                    {["userId", "email"].map((name) => (
                      <div className="relative w-full" key={name}>
                        <label
                          htmlFor={name}
                          className={`absolute left-3 transition-all duration-200 flex items-center font-Montserrat text-graypagination bg-white z-10 ${focusedFields[name] || values[name]
                              ? "text-xs -top-2 px-1"
                              : "top-2.5 text-lg"
                            }`}
                        >
                          {name === "userId" ? "User ID" : "Email"} <span className="text-red">*</span>
                        </label>
                        <Field
                          type="text"
                          id={name}
                          name={name}
                          className="w-full h-[48px] px-3 pt-4 pb-1 border border-[#C4C4C4] rounded focus:outline-none text-lg font-Montserrat bg-white"
                          onFocus={() => handleFocus(name)}
                          onBlur={handleBlur(name, formikHandleBlur)}
                        />
                        <ErrorMessage name={name} component="div" className="text-red text-sm mt-1" />
                      </div>
                    ))}
                  </div>

                  {/*----------------------------------------------------------------- Change Password------------------------------------------- */}
                  <div>
                    <h3 className="text-[24px] text-black font-semibold mb-6">Change Password</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {["oldPassword", "newPassword", "confirmPassword"].map((name) => (
                        <div className="relative w-full" key={name}>
                          <label
                            htmlFor={name}
                            className={`absolute left-3 transition-all duration-200 flex items-center font-Montserrat text-graypagination bg-white z-10 ${focusedFields[name] || values[name]
                                ? "text-xs -top-2 px-1"
                                : "top-2.5 text-lg"
                              }`}
                          >
                            {name === "oldPassword"
                              ? "Old Password"
                              : name === "newPassword"
                                ? "New Password"
                                : "Confirm Password"}
                          </label>
                          <Field
                            type="password"
                            id={name}
                            name={name}
                            className="w-full h-[48px] px-3 pt-4 pb-1 border border-[#C4C4C4] rounded focus:outline-none text-lg font-Montserrat bg-white"
                            onFocus={() => handleFocus(name)}
                            onBlur={handleBlur(name, formikHandleBlur)}
                          />
                          <ErrorMessage name={name} component="div" className="text-red text-sm mt-1" />
                        </div>
                      ))}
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
              );
            }}
          </Formik>
        </div>
        </div>
      </div>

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