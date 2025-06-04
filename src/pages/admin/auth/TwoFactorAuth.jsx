// ------------------------- ALL IMPORTS -----------------

import { ErrorMessage, Field, Form, Formik } from "formik";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import usflag from "../../../assets/icons/usflag.svg";
import img from "../../../assets/images/authimg.png";
import circlebig from "../../../assets/images/circle1.png";
import circlesmall from "../../../assets/images/circle2.png";
import { initialValues } from "../../../Formik/initialValues/TwoFactorAuth.initialValues";
import { validationSchema } from "../../../Formik/validationSchema/TwoFactorAuth.validation";
import { useSendOtpMutation } from "../../../services/apiQueries/authApiQueries";

const TwoFactorAuth = () => {
  // ---------------------------------------------------------------- Integration code ------------------------------------------------------

  const user = useSelector((state) => state.auth.user);
  console.log("pppppppppp", user)

  const sendOTPMutation = useSendOtpMutation();

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      await sendOTPMutation.mutateAsync(values);
      toast.success("OTP sent successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "OTP send failed!");
    } finally {
      setSubmitting(false);
    }
  };
  // ---------------------------------------------------------------- Integration code ------------------------------------------------------

  return (
    <>
      {/*-------------------------Main page-----------------*/}
      <div className="w-full h-screen bg-white relative overflow-hidden">
        {/*-------------------------Top circle images-----------------*/}
        <div className="flex  laptop:mt-[-5%]  mobile:mt-[-18%] justify-center mobile:gap-[50%] laptop:gap-[80%]">
          <img src={circlesmall} className="laptop:w-[7%] laptop:h-[7%] rotate-90 ml-10 mobile:w-[25%]" />
          <img
            src={circlesmall}
            className="laptop:w-[7%] laptop:h-[7%] rotate-90 mr-[32px] mobile:w-[25%]   "/>
        </div>

        {/*-------------------------Mid circle image-----------------*/}
        <div className="z-0">
          <img src={circlebig} className="rotate-180 laptop:mt-[20%] mobile:w-20 tablet:w-30 laptop:w-fit mobile:mt-[150%] tablet:mt-[70%] " />
        </div>

        {/*-------------------------Content-----------------*/}
        <div className="w-full flex justify-center 1250:mt-[-43%] tablet:mt-[-120%] mobile:mt-[-195%] laptop:mt-[-50%] ">
          <div className="flex flex-col gap-2">
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting }) => (
                <Form className="w-full space-y-6  font-Montserrat font-medium">
                  {/*------------------------------Title----------------------------*/}
                  <div className="flex flex-col  laptop:text-start mobile:text-center space-y-4">
                    <p className="font-medium laptop:px-0 mobile:px-5 text-[clamp(20px,2.1vw,36px)] text-black">
                      Secure your account with two-factor authentication
                    </p>
                    <p className="text-[clamp(16px,2.1vw,24px)] laptop:px-0 mobile:px-5 font-normal">
                      Enter a mobile phone you would like to use for SMS
                      verification.
                    </p>
                  </div>

                  {/*------------------------------Input field----------------------------*/}
                  <div className=" flex flex-col laptop:items-start w-full mobile:items-center mobile:px-4 laptop:px-0 tablet:px-20 z-200 pt- ">
                   
                    <fieldset className=' border-[1.5px] py-1 pb-2 laptop:w-[50%] mobile:w-full border-bordercolor bg-gray  px-3 rounded-lg text-[13px]'>
                      <legend className=''>Mobile No.<span className='text-red'>*</span></legend>
                      <div className="flex items-center rounded  w-full   outline-none">
                        <img src={usflag} alt="US Flag" className="w-6 h-4 mr-2" />
                        <span className="mr-2"> +1 </span>
                        <Field name="phoneNumber" className="flex-1 outline-none text-[16px]" />
                      </div>
                    </fieldset>
                    <ErrorMessage name="phoneNumber" component="div" className="text-red-500 text-sm" />
                  </div>

                  {/*------------------------------Button----------------------------*/}
                  <div className="flex laptop:pl-[0%] mobile:justify-start mobile:px-7.5 tablet:pl-[20%] pt-4">
                    <button
                      type="submit"
                      className="bg-tertiary text-white px-2 py-2 rounded font-bold font-Montserrat text-lg"
                      disabled={isSubmitting}
                    >
                      Send Code via SMS
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>

        {/*------------------------------Large image----------------------------*/}
        <div className="flex  absolute laptop:right-15 laptop:left-130 1250:left-160 desktop:left-310 laptop:bottom-5 768:right-20 mobile:bottom-25 mobile:left-25 mobile:pr-4 tablet:pr-4 tablet:left-75 1250:w-[560px] 830:w-[450px] 550:w-[338px] mobile:w-auto z-0  ">
          <img src={img} alt="" className="" />
        </div>

        {/*------------------------------Cricle small image----------------------------*/}
        <div className=" justify-center mobile:mt-[31.5%] mobile:ml-[40%] tablet:mt-[110%]  laptop:mt-[55%] desktop:mt-[31.5%] ">
          <img src={circlesmall} className="w-[9%] h-[7%] rotate-270" />
        </div>
      </div>
    </>
  );
};

export default TwoFactorAuth;
