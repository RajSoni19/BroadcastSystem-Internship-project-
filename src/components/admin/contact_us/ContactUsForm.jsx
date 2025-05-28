{
  /*-----------------------------------All imports -----------------------------------*/
}
import { ErrorMessage, Field, Form, Formik } from "formik";
import { initialValues } from "../../../Formik/initialValues/ContactUs.intialValues.js";
import { validationSchema } from "../../../Formik/validationSchema/ContactUs.validation.js";
import usflag from "../../../assets/icons/usflag.svg";
import down from "../../../assets/icons/caret--down.svg";
import { useSelector } from "react-redux";
import { useAddContactusMutation } from "../../../services/apiQueries/contactusApiQueries.js";
import toast from "react-hot-toast";

const countries = [
  { code: "+1", country: "United States", flag: "🇺🇸" },
  { code: "+44", country: "United Kingdom", flag: "🇬🇧" },
  { code: "+91", country: "India", flag: "🇮🇳" },
  { code: "+1", country: "Canada", flag: "🇨🇦" },
  { code: "+61", country: "Australia", flag: "🇦🇺" },
  { code: "+49", country: "Germany", flag: "🇩🇪" },
];


const ContactUsForm = () => {

  const user  = useSelector((state) => state.auth.user)
  console.log("------------", user)

  const addContactUsMutation = useAddContactusMutation(); 

const handleSubmit = async (values) => {
  console.log("Submiited", values);
  const payload = {
    name: values.name,
    email: values.email,
    contact_no: values.number,
    message: values.message,
  }
  try {
    await addContactUsMutation.mutateAsync(payload);
    toast.success("Contact us submitted succesfully.")
  } catch (error) {
      toast.error(error.response?.data?.message || 'failed!');
  }
};

  return (
    <>
      {/*--------------------Main Container----------------------------*/}
      <div className=" pt- pb-8 w-full ">
        <h1 className="text-[clamp(20px,2.8vw,24px)] font-semibold mb-1 font-Montserrat">
          Contact Us
        </h1>
        <h2 className="text-[clamp(16px,2.8vw,18px)] font-normal text-graydot mb-4 font-Montserrat">
          Any question or remark? Just write us a message!
        </h2>

        <Formik
          initialValues={initialValues(user)}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          <Form className="flex flex-col gap-4">
            {/*--------------------Name----------------------------*/}
            <div className="flex mobile:flex-col  tablet:flex-row tablet:gap-4 laptop:flex-col">
              <fieldset className="border border-bordercolor rounded bg-gray px-3 pt-1 pb-2 w-full">
                <legend className="text-s text-black px-1">
                  Name <span className="text-red-500 ">*</span>
                </legend>
                <Field
                  type="text"
                  id="name"
                  name="name"
                  className="w-full outline-none text-base text-black  font-Montserrat"
                  placeholder="Enter your name"
                />
              </fieldset>
              <ErrorMessage
                name="name"
                component="div"
                className="text-red-500 text-sm mt-1"
              />

              {/*-----------------------------------Email-----------------------------------*/}
              <fieldset className="border border-bordercolor rounded px-3 pt-1 pb-2 bg-gray mobile:w-full tablet:w-[50%] laptop:w-full">
                <legend className="text-s text-black px-1">
                  Email <span className="text-red-500">*</span>
                </legend>
                <Field
                  type="email"
                  id="email"
                  name="email"
                  className="w-full outline-none text-base text-black font-Montserrat"
                  placeholder="Enter your email"
                />
              </fieldset>
              <ErrorMessage
                name="email"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            {/*-----------------------------------Contact Number-----------------------------------*/}
            <fieldset className="border border-bordercolor rounded px-3  pb-2 bg-gray flex flex-col">
              <legend className="text-s text-black px-1">
                Contact No. <span className="text-red-500">*</span>
              </legend>
              <div className="flex relative items-center w-full">
                <div className="flex items-center px-1 bg-gray gap-3 cursor-pointer justify-between h-full">
                  <img src={usflag} alt="US Flag" />
                  {/*-----------------------------------Dropdown Arrow-----------------------------------*/}
                  <img src={down} alt="Dropdown Arrow" />
                </div>

                {/*-----------------------------------Phone Number Input-----------------------------------*/}
                <Field
                  type="tel"
                  id="number"
                  name="number"
                  className="flex-1 px-1 bg-gray focus:outline-none focus:ring-1 focus:ring-tertiary font-Montserrat"
                />
              </div>
            </fieldset>
            <ErrorMessage
              name="number"
              component="div"
              className="text-red-500 text-sm mt-1"
            />

            {/*---------------------------------------Message----------------------------------------*/}
            <div className="flex flex-col mb-[5%]">
              <label
                htmlFor="message"
                className="text-sm font-medium mb-1 font-Montserrat"
              ></label>
              <Field
                as="textarea"
                id="message"
                name="message"
                rows="4"
                className="p-2 border bg-white border-bordercolor rounded resize-none font-Montserrat focus:outline-none focus:ring-1 focus:ring-tertiary"
                placeholder="Message *"
              />
              <ErrorMessage
                name="message"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            {/*-----------------------------------Send-----------------------------------*/}
            <button
              type="submit"
              className="bg-tertiary text-[clamp(16px,2vw,18px)] text-white font-semibold py-2 font-Montserrat rounded transition-all"
            >
              Send
            </button>
          </Form>
        </Formik>
      </div>
    </>
  );
};

export default ContactUsForm;
