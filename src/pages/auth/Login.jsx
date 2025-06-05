// ---------------------------------------------------------------- All Imports ----------------------------------------------------------------

import { Field, Form, Formik } from 'formik';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { LoginInitialValues } from '../../Formik/initialValues/Auth.initialvalues';
import closeEye from "../../assets/icons/closeEye.svg";
import openEye from "../../assets/icons/openEye.svg";
import { useLoginMutation } from '../../services/apiQueries/authApiQueries';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {

  // ---------------------------------------------------------------- state variables ----------------------------------------------------------------

  const [showPassword, setShowPassword] = useState(false);
  const loginMutation = useLoginMutation();
  const navigate = useNavigate();
  // ---------------------------------------------------------------- password visibility ----------------------------------------------------------------

  const togglePasswordVisibility = () => {
    setShowPassword(prev => !prev);
  };

  // ---------------------------------------------------------------- handle submit ----------------------------------------------------------------

  const handleSubmit = async (values) => {
    const payload = {
      user_id: values?.userID,
      user_name: values?.username,
      password: values?.password,
    }
    try {
      await loginMutation.mutateAsync(payload);
      toast.success('Login successful!');
      if (loginMutation?.data?.status === 200) {
        navigate("/admin/dashboard")
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed!');
    }
  };

  return (
    <div className="flex font-Montserrat mobile:w-screen tablet:w-screen laptop:w-full items-center justify-center tablet:px-8 mobile:px-8 ">
      <div className="w-full mobile:p-0 tablet:p-8 rounded-md">

        {/* ---------------------------------------------------------------- Heading ---------------------------------------------------------------- */}

        <h2 className="mobile:text-[18px] tablet:text-[24px] laptop:text-[40px] font-semibold text-center text-white mb-2">Sign In</h2>
        <p className="mobile:text-[14px] tablet:text-[16px] text-center text-white mb-6">
          Welcome to the Message Broadcast System, Please login to your account
        </p>

        {/* ---------------------------------------------------------------- Formik form for login ---------------------------------------------------------------- */}

        <Formik initialValues={LoginInitialValues} onSubmit={handleSubmit}>
          {() => (
            <Form className="flex flex-col gap-6 mt-10">

              {/* ---------------------------------------------------------------- Employee ID input ---------------------------------------------------------------- */}

              <Field name="userID" type="text" placeholder="Employee ID" className="w-full px-4 py-3 bg-white rounded-md focus:border-0 focus:outline-0 focus:ring-0" />

              {/* ---------------------------------------------------------------- User Name input ---------------------------------------------------------------- */}

              <Field name="username" type="text" placeholder="User Name" className="w-full px-4 py-3 bg-white rounded-md focus:border-0 focus:outline-0 focus:ring-0" />

              {/* ---------------------------------------------------------------- Password input with toggle visibility ---------------------------------------------------------------- */}

              <div className="relative">
                <Field name="password" type={showPassword ? 'text' : 'password'} placeholder="Password" className="w-full px-4 py-3 bg-white rounded-md focus:border-0 focus:outline-0 focus:ring-0" />
                <span className="absolute right-3 top-4 cursor-pointer" onClick={togglePasswordVisibility}>
                  {showPassword ? <img src={closeEye} /> : <img src={openEye} />}
                </span>
              </div>

              {/* ---------------------------------------------------------------- Remember Me checkbox and Forgot links ---------------------------------------------------------------- */}

              <div className="flex justify-between items-center text-white text-base mobile:flex-row 1188:flex-row">
                <div className=''>
                  <label className="flex items-center font-medium gap-2">
                  <Field type="checkbox" name="remember_me" className=" w-5 h-5" />
                  Remember Me
                </label>
                </div>
                <div className="space-x-2 font-semibold">
                  <Link to="/auth/forgotemployeeid" className="hover:underline">Forgot Employee ID?</Link>
                  <span>|</span>
                  <Link to="/auth/forgotpassword" className="hover:underline">Forgot Password?</Link>
                </div>
              </div>

              {/* ---------------------------------------------------------------- Submit button ---------------------------------------------------------------- */}

              <div className='pt-3'>
                <button type="submit" className="w-full py-2 text-lg bg-white text-tertiary font-bold rounded-md hover:bg-tertiary hover:text-white transition duration-200">
                Sign In
              </button>
              </div>
            </Form>
          )}
        </Formik>

        {/* ---------------------------------------------------------------- Sign Up link ---------------------------------------------------------------- */}

        <p className="text-center font-medium text-[16px] text-white mt-8">
          Don’t have an account?{' '}
          <Link to={"/auth/signup"} className="font-semibold hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
