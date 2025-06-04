import { Field, Form, Formik } from "formik";
import { useState } from "react";
import { Link } from "react-router-dom";
import closeEye from "../../assets/icons/closeEye.svg";
import openEye from "../../assets/icons/openEye.svg";
import { UserInitialValues } from "../../Formik/initialValues/Auth.initialvalues";
import { UserValidationSchema } from "../../Formik/validationSchema/Auth.ValidationSchema";
import TooltipErrorIcon from "../../utils/TooltipErrorIcon";
import { useSignupMutation } from "../../services/apiQueries/authApiQueries";
import toast from "react-hot-toast";

const User_Signup = ({ selectedRole }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const signupMuataion = useSignupMutation();

  // ---------------------------------------------------------------- Form Submission Handler ----------------------------------------------------------------
  const handleSubmit = async (values) => {
    const payload = {
      role: selectedRole,
      account_id: values.org_account_id,
      // organizationName: values.org_name,
      firstname: values.first_name,
      lastname: values.last_name,
      number: values.mobile,
      jobtitle: values.job_title,
      email: values.email,
      password: values.password,
      cnfpassword: values.confirm_password,
    };
    console.log("Form Submitted: user", payload);
    try {
      await signupMuataion.mutateAsync(payload);
      toast.success("Signup successfully.");
    } catch (error) {
      console.log("----------- signup error", error);
      toast.error("signup failed.");
    }
  };

  // <Form className="space-y-4">
  //                     {/* Fields */}
  //                     {[
  //                         { name: "org_account_id", placeholder: "Organization Account ID" },
  //                         { name: "org_name", placeholder: "Organization Name" },
  //                         { name: "first_name", placeholder: "First Name" },
  //                         { name: "last_name", placeholder: "Last Name" },
  //                         { name: "mobile", placeholder: "Mobile No." },
  //                         { name: "email", placeholder: "Email" },
  //                         { name: "job_title", placeholder: "Job Title" },
  //                     ].map(({ name, placeholder }) => (
  //                         <div className="relative">

  //                             <div key={name} className="flex items-center bg-white rounded">
  //                                 <Field
  //                                     name={name}
  //                                     placeholder={placeholder}
  //                                     className={`w-full focus:border-0 focus:outline-0 focus:ring-0 p-2 rounded border ${errors[name] && touched[name]
  //                                         ? "border-red-500  text-black"
  //                                         : "border-gray-300 text-black"
  //                                         }`}
  //                                 />
  //                                 <TooltipErrorIcon name={name} />
  //                             </div>
  //                         </div>
  //                     ))}

  // ---------------------------------------------------------------- JSX ----------------------------------------------------------------
  return (
    <div className=" mobile:w-screen tablet:w-screen laptop:w-full p-8 pt-0 font-Montserrat rounded-lg text-white">
      <Formik
        initialValues={UserInitialValues}
        validationSchema={UserValidationSchema}
        onSubmit={handleSubmit}
      >
        {({ errors, touched }) => (
          <Form className="space-y-4">
            {/*----------------------------Organization Account ID------------------------------*/}
            <div className="relative">
              <div className="flex items-center bg-white rounded">
                <Field
                  name="org_account_id"
                  placeholder="Organization Account ID"
                  className={`w-full focus:border-0 focus:outline-0 focus:ring-0 p-2 rounded border ${
                    errors.org_account_id && touched.org_account_id
                      ? "border-red-500 text-black"
                      : "border-gray-300 text-black"
                  }`}
                />
                <TooltipErrorIcon name="org_account_id" />
              </div>
            </div>

            {/*------------------------------------------Organization Name (Disabled)------------------------------------*/}
            <div className="relative">
              <div className="flex items-center bg-white rounded">
                <Field
                  name="org_name"
                  placeholder="Organization Name"
                  disabled
                  className={`w-full bg-gray-100 cursor-not-allowed focus:border-0 focus:outline-0 focus:ring-0 p-2 rounded border ${
                    errors.org_name && touched.org_name
                      ? "border-red-500 text-black"
                      : "border-gray-300 text-black"
                  }`}
                />
                
              </div>
            </div>

            {/*--------------------------------------------First Name--------------------------------------*/}
            <div className="relative">
              <div className="flex items-center bg-white rounded">
                <Field
                  name="first_name"
                  placeholder="First Name"
                  className={`w-full focus:border-0 focus:outline-0 focus:ring-0 p-2 rounded border ${
                    errors.first_name && touched.first_name
                      ? "border-red-500 text-black"
                      : "border-gray-300 text-black"
                  }`}
                />
                <TooltipErrorIcon name="first_name" />
              </div>
            </div>

            {/*-------------------------------------------------Last Name---------------------------------------------*/}
            <div className="relative">
              <div className="flex items-center bg-white rounded">
                <Field
                  name="last_name"
                  placeholder="Last Name"
                  className={`w-full focus:border-0 focus:outline-0 focus:ring-0 p-2 rounded border ${
                    errors.last_name && touched.last_name
                      ? "border-red-500 text-black"
                      : "border-gray-300 text-black"
                  }`}
                />
                <TooltipErrorIcon name="last_name" />
              </div>
            </div>

            {/*---------------------------------------------Mobile No.------------------------------------*/}
            <div className="relative">
              <div className="flex items-center bg-white rounded">
                <Field
                  name="mobile"
                  placeholder="Mobile No."
                  className={`w-full focus:border-0 focus:outline-0 focus:ring-0 p-2 rounded border ${
                    errors.mobile && touched.mobile
                      ? "border-red-500 text-black"
                      : "border-gray-300 text-black"
                  }`}
                />
                <TooltipErrorIcon name="mobile" />
              </div>
            </div>

            {/*--------------------------------------------Email---------------------------------------------*/}
            <div className="relative">
              <div className="flex items-center bg-white rounded">
                <Field
                  name="email"
                  placeholder="Email"
                  className={`w-full focus:border-0 focus:outline-0 focus:ring-0 p-2 rounded border ${
                    errors.email && touched.email
                      ? "border-red-500 text-black"
                      : "border-gray-300 text-black"
                  }`}
                />
                <TooltipErrorIcon name="email" />
              </div>
            </div>

            {/*--------------------------------------------------Job Title--------------------------------------*/}
            <div className="relative">
              <div className="flex items-center bg-white rounded">
                <Field
                  name="job_title"
                  placeholder="Job Title"
                  className={`w-full focus:border-0 focus:outline-0 focus:ring-0 p-2 rounded border ${
                    errors.job_title && touched.job_title
                      ? "border-red-500 text-black"
                      : "border-gray-300 text-black"
                  }`}
                />
                <TooltipErrorIcon name="job_title" />
              </div>
            </div>

            {/*-----------------------------------------Password-----------------------------------------------*/}
            <div className="relative">
              <Field
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className={`w-full p-2 pr-16 bg-white rounded border ${
                  errors.password && touched.password
                    ? "border-red-500  text-black"
                    : "border-gray-300 text-black"
                }`}
              />

              <div className="absolute top-2 right-3 flex items-center gap-1">
                <span
                  className={`text-black mt-1 cursor-pointer ${
                    errors.password && touched.password ? "mr-10" : ""
                  }`}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <img src={openEye} />
                  ) : (
                    <img src={closeEye} />
                  )}
                </span>
                <TooltipErrorIcon name="password" />
              </div>
            </div>

            {/*---------------------------------------------Confirm Password-----------------------------------------------*/}
            <div className="relative">
              <Field
                name="confirm_password"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm Password"
                className={`w-full p-2 pr-16 bg-white rounded border ${
                  errors.confirm_password && touched.confirm_password
                    ? "border-red-500  text-black"
                    : "border-gray-300 text-black"
                }`}
              />

              <div className="absolute top-2 right-3 flex items-center gap-1">
                <span
                  className={`text-black mt-1 cursor-pointer ${
                    errors.confirm_password && touched.confirm_password
                      ? "mr-10"
                      : ""
                  }`}
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <img src={openEye} />
                  ) : (
                    <img src={closeEye} />
                  )}
                </span>
                <TooltipErrorIcon name="confirm_password" />
              </div>
            </div>

            <div className="pt-6">
              <button
                type="submit"
                className="w-full text-[18px] py-2 bg-white text-blue-600 font-bold rounded hover:bg-gray-100"
              >
                Sign Up
              </button>
            </div>

            <p className="text-[16px] text-white mt-6 text-center">
              Already have an account?{" "}
              <Link
                to="/auth/login"
                className="underline text-white font-semibold"
              >
                Sign In
              </Link>
            </p>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default User_Signup;
