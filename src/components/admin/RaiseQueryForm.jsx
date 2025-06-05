import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { invalues } from "../../formik/initialValues/RaiseQuery.initialvalues";
import { validation } from "../../formik/validationSchema/RaiseQuery.validation";
import upload from "../../assets/icons/Uploadimg.svg";
import { useSelector } from "react-redux";
import { useAddRaiseQueryMutation } from "../../services/apiQueries/raiseQueryApiQueries";
import toast from "react-hot-toast";

const RaiseQueryForm = () => {
  const user = useSelector((state) => state.auth.user);
  const [selectedFile, setSelectedFile] = useState();
// ---------------------------------------------------------------------- Submit ticket Mutation -----------------------------------------------------------------

  const addRaiseQuryMutation = useAddRaiseQueryMutation();

// ---------------------------------------------------------------------- File choose  -----------------------------------------------------------------

  const handleFileChange = (e) => {
    const file = e.target.files[0]; 
    if (file) {
      setSelectedFile(file);
    }
  };
// ---------------------------------------------------------------------- Submit ticket integration -----------------------------------------------------------------
  const handleSubmit = async (values) => {
    const formData = new FormData();
    formData.append("subject", values.subject);
    formData.append("problem_type", values.problemType);
    formData.append("comment", values.description);
    formData.append("priority", values.priority);
    formData.append("status", "new");
    formData.append("attached_file", selectedFile);
    try {
      await addRaiseQuryMutation.mutateAsync(formData);
      toast.success("Ticket submitted successfully.");
    } catch (error) {
      toast.error(error?.message || "Submit ticket failed.");
    }
  };

// ---------------------------------------------------------------------- Main code -----------------------------------------------------------------

  return (
    <Formik
      enableReinitialize
      initialValues={invalues(user)}
      validationSchema={validation}
      onSubmit={(values) => {
        handleSubmit(values);
      }}
    >
      {({ setFieldValue }) => (
        <Form className="space-y-[2%]">
          {/* Row 1: Name, Email, User ID */}
          <div className="grid laptop:grid-cols-3 tablet:grid-cols-2 tablet:space-y-5 tablet:mt-10 mobile:grid-cols-1 mobile:space-y-5 mobile:mt-15 gap-[1%] font-Montserrat">
            {/* Name */}
            <div className="relative">
              <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-s font-normal text-black duration-300">
                Name<span className="text-red">*</span>
              </label>
              <Field
                name="name"
                placeholder="Tiana Levin"
                className="bg-gray w-full text-base font-normal border-litegray border-2 rounded px-[3%] py-[2%] focus:border-black focus:outline-none"
              />
              <ErrorMessage
                name="name"
                component="div"
                className="text-red text-xs mt-1"
              />
            </div>

            {/* Email */}
            <div className="relative">
              <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-s font-normal text-black duration-300">
                Email<span className="text-red">*</span>
              </label>
              <Field
                type="email"
                name="email"
                placeholder="tiana@gmail.com"
                className="text-base font-normal bg-gray w-full border-litegray border-2 rounded px-[3%] py-[2%] focus:border-black focus:outline-none"
              />
              <ErrorMessage
                name="email"
                component="div"
                className="text-red text-xs mt-1"
              />
            </div>

            {/* User ID */}
            <div className="relative">
              <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-s font-normal text-black duration-300">
                User ID<span className="text-red">*</span>
              </label>
              <Field
                name="userId"
                placeholder="1234"
                className="text-base font-normal bg-gray w-full border-litegray border-2 rounded px-[3%] py-[2%] focus:border-black focus:outline-none"
              />
              <ErrorMessage
                name="userId"
                component="div"
                className="text-red text-xs mt-1"
              />
            </div>

            {/*--------------------Row 2: Problem Type, Priority, Subject--------------------*/}

            {/*----------------------------------------------------- Row 2: Problem Type, Priority, Subject-------------------------------------------------- */}

            <div className="relative">
              {/* Problem Type Field */}
              <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-s font-normal text-grey duration-300">
                Problem Type<span className="text-red">*</span>
              </label>
              <Field
                as="select"
                name="problemType"
                className="text-base font-normal w-full border-litegray border-2 rounded px-[3%] py-[2.5%] bg-white focus:border-black focus:outline-none"
              >
                <option value=""></option>
                <option className="bg-liteblue" value="general">
                  General Question
                </option>
                <option className="bg-midblue" value="login">
                  Login Issue
                </option>
                <option className="bg-liteblue" value="bug">
                  Bug Report
                </option>
                <option className="bg-liteblue" value="account">
                  My Account
                </option>
                <option className="bg-liteblue" value="payment">
                  Payment Issue
                </option>
              </Field>
              <ErrorMessage
                name="problemType"
                component="div"
                className="text-red text-xs mt-1"
              />
            </div>

            {/* Priority */}
            <div className="relative">
              {/* ----------------------------------------------------------------Priority Field------------------------------------------------------------- */}
              <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-s font-normal text-grey duration-300">
                Priority<span className="text-red">*</span>
              </label>
              <Field
                as="select"
                name="priority"
                className="text-base font-normal w-full border-litegray border-2 rounded px-[3%] py-[2.5%] bg-white focus:border-black focus:outline-none"
              >
                <option value=""></option>
                <option className="bg-liteblue" value="high">
                  High Priority
                </option>
                <option className="bg-midblue" value="medium">
                  Medium Priority
                </option>
                <option className="bg-liteblue" value="low">
                  Low Priority
                </option>
                <option className="bg-liteblue" value="general">
                  General Priority
                </option>
              </Field>
              <ErrorMessage
                name="priority"
                component="div"
                className="text-red text-xs mt-1"
              />
            </div>

            {/* Subject */}
            <div className="relative">
              {/*----------------------------------------------------------------------------- Subject Field-------------------------------------------------------*/}
              <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-s font-normal text-grey duration-300">
                Subject<span className="text-red">*</span>
              </label>
              <Field
                name="subject"
                placeholder="Subject"
                className="text-base font-normal w-full bg-gray border-litegray border-2 rounded px-[3%] py-[2%] focus:border-black focus:outline-none"
              />
              <ErrorMessage
                name="subject"
                component="div"
                className="text-red text-xs mt-1"
              />
            </div>
          </div>

          {/*-------------------------------------------------------------- Row 3: Description and File Upload------------------------------------------------------------------------- */}
          <div className="grid laptop:grid-cols-2  tablet:mt-5 mobile:grid-cols-1 mobile:space-y-3 mobile:mt-11 mb-8 gap-[1.5%]">
            <div className="relative">
              {/* Description Field */}
              {/* <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2  text-clamp[(14px,2.1vw,18px)] font-normal text-grey duration-300">
                Describe The Problem<span className="text-red">*</span>
              </label> */}
              <Field
                placeholder="Describe The Problem"
                as="textarea"
                // onChange={handleFileChange}
                name="description"
                rows={6}
                className="text-clamp[(14px,2.1vw,18px)] font-normal w-full bg-gray border-litegray border-2 rounded px-[3%] py-[2%] focus:border-black focus:outline-none resize-none"
              />
              <ErrorMessage
                name="description"
                component="div"
                className="text-red text-xs mt-1"
              />
            </div>

            <div className="flex flex-col items-center justify-center font-Montserrat font-normal border-2 border-dashed border-litegray rounded text-center text-grey min-h-[180px] relative hover:bg-gray transition-colors">
              {/*------------------------------------------------------------------ File Upload Field-------------------------------------------------------- */}
              <input
                type="file"
                name="file"
                id="file-upload"
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
                multiple
                accept=".jpg,.jpeg,.png,.bmp,.gif,.doc,.docx,.xls,.xlsx,.csv,.zip,.txt,.pdf,.mp3,.mp4"
                onChange={(e) => {
                  const file = e.currentTarget.files[0];
                  setFieldValue("file", file);
                  setSelectedFile(file);
                }}
              />
              <img
                src={upload}
                alt="Upload"
                className="mb-2 h-[40px] w-[60px]"
              />
              <span className="block text-base font-normal mb-[1%] mt-[1.5%] text-grey">
                .jpg, .png, .bmp, .gif, .doc, .docx, .xls, .xlsx, .csv, .zip,
                .txt, .pdf, .mp3, .mp4
              </span>
              <span className="font-ml text-xl text-black">
                Drag & Drop or{" "}
                <span className="text-blue font-ml text-xl cursor-pointer hover:opacity-80">
                  Browse
                </span>
              </span>

              {selectedFile && (
                <span className="mt-1 text-xs text-gray-600 truncate max-w-full">
                  {selectedFile.name}
                </span>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center mt-[1%] mb-[5%]">
            <button
              type="submit"
              className="bg-bluedot text-white h-[50px] rounded-lg font-bold text-clamp[(16px,2.1vw,18px)] hover:opacity-90 transition-all w-[149px] shadow"
            >
              Submit
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default RaiseQueryForm;
