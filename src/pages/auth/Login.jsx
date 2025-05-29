// ---------------------------------------------------------------- All Imports ----------------------------------------------------------------

import { Field, Form, Formik } from 'formik';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { LoginInitialValues } from '../../Formik/initialValues/Auth.initialvalues';
import closeEye from "../../assets/icons/closeEye.svg";
import openEye from "../../assets/icons/openEye.svg";
import { useLoginMutation } from '../../services/apiQueries/authApiQueries';
import { Link } from 'react-router-dom';

const Login = () => {

  // ---------------------------------------------------------------- state variables ----------------------------------------------------------------

  const [showPassword, setShowPassword] = useState(false);
  const loginMutation = useLoginMutation();

  // ---------------------------------------------------------------- password visibility ----------------------------------------------------------------

  const togglePasswordVisibility = () => {
    setShowPassword(prev => !prev);
  };

  // ---------------------------------------------------------------- handle submit ----------------------------------------------------------------

  const handleSubmit = async (values) => {
    try {
      await loginMutation.mutateAsync(values);
      toast.success('Login successful!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed!');
    }
  };

  return (
    <div className="flex font-Montserrat w-full items-center justify-center tablet:px-4 mobile:px-0">
      <div className="w-full mobile:p-0 tablet:p-8 rounded-md">

        {/* ---------------------------------------------------------------- Heading ---------------------------------------------------------------- */}

        <h2 className="text-[clamp(18px,3.3vw,40px)] font-semibold text-center text-white mb-2">Sign In</h2>
        <p className="text-[calc(14px,2.1vw,16px)] text-center text-white mb-6">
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

              <div className="flex justify-between items-center text-white text-base mobile:flex-col 1188:flex-row">
                <label className="flex items-center font-medium">
                  <Field type="checkbox" name="remember_me" className="mr-2 w-5 h-5" />
                  Remember Me
                </label>
                <div className="space-x-2 font-semibold">
                  <a href="#" className="hover:underline">Forgot Employee ID?</a>
                  <span>|</span>
                  <a href="#" className="hover:underline">Forgot Password?</a>
                </div>
              </div>

              {/* ---------------------------------------------------------------- Submit button ---------------------------------------------------------------- */}

              <button type="submit" className="w-full py-2 text-lg bg-white text-tertiary font-bold rounded-md hover:bg-tertiary hover:text-white transition duration-200">
                Sign In
              </button>
            </Form>
          )}
        </Formik>

        {/* ---------------------------------------------------------------- Sign Up link ---------------------------------------------------------------- */}

        <p className="text-center font-medium text-base text-white mt-8">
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
