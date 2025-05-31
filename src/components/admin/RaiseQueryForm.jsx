import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { invalues } from "../../formik/initialValues/RaiseQuery.initialvalues";
import { validation } from "../../formik/validationSchema/RaiseQuery.validation";
import upload from "../../assets/icons/Uploadimg.svg";
import { useSelector } from "react-redux";

const RaiseQueryForm = () => {
  const user = useSelector((state) => state.auth.user);
  const [selectedFile, setSelectedFile] = useState();

  const handleFileChange = (e) => {
    const file = e.target.files[0]; // Only the first file is selected
    if (file) {
      setSelectedFile(file);
    }        
  };
  return (
    <Formik
      initialValues={invalues(user)}
      validationSchema={validation}
      onSubmit={(values) => {
        console.log(payload);
        const payload = {
          Subject: values?.subject,
          ProblemType: values?.problemType,
          AttachedFile: selectedFile,
          Comment: values?.description,
          Priority: values?.priority,
          
        }
      }}
    >
      {/* {() => ( */}
      <Form className="space-y-[2%]">
        {/* Row 1: Name, Email, User ID */}

          <div className="grid laptop:grid-cols-3 tablet:grid-cols-2 tablet:space-y-5 tablet:mt-10 mobile:grid-cols-1 mobile:space-y-5 mobile:mt-15 gap-[1%] font-Montserrat ">
           <div className='relative'>
              {/* Name Field */}
              <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-s font-normal text-grey duration-300">
                Name<span className="text-red">*</span>
              </label>
              <Field 
                placeholder="Tiana Levin" 
                name="name" 
                className="bg-gray w-full text-base font-normal border-litegray border-2 rounded px-[3%] py-[2%] focus:border-black focus:outline-none" 
              />
              <ErrorMessage name="name" component="div" className="text-red text-xs mt-1" />
           </div>

          <div className="relative">
            {/* Email Field */}
            <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-s text-grey font-normal duration-300">
              Email<span className="text-red">*</span>
            </label>
            <Field
              placeholder="tiana@gmail.com"
              name="email"
              type="email"
              className="text-base font-normal bg-gray w-full border-litegray border-2 rounded px-[3%] py-[2%] focus:border-black focus:outline-none"
            />
            <ErrorMessage
              name="email"
              component="div"
              className="text-red text-xs mt-1"
            />
          </div>

          <div className="relative">
            {/* User ID Field */}
            <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-s font-normal text-grey duration-300">
              User ID<span className="text-red">*</span>
            </label>
            <Field
              placeholder="1234"
              name="userId"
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
         
            <div className='relative'>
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

            <div className="relative">
              {/*----------------------------------------------------------------------------- Subject Field-------------------------------------------------------*/}
              <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-s font-normal text-grey duration-300">
                Subject<span className="text-red">*</span>
              </label>
              <Field
                placeholder="Subject"
                name="subject"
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
            <div className='relative'>
              {/* Description Field */}
              {/* <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2  text-clamp[(14px,2.1vw,18px)] font-normal text-grey duration-300">
                Describe The Problem<span className="text-red">*</span>
              </label> */}
              <Field 
                placeholder="Describe The Problem" 
                as="textarea" 
                onChange={handleFileChange}
                name="description" 
                rows={6} 
                className="text-clamp[(14px,2.1vw,18px)] font-normal w-full bg-gray border-litegray border-2 rounded px-[3%] py-[2%] focus:border-black focus:outline-none resize-none" 
              />
              <ErrorMessage name="description" component="div" className="text-red text-xs mt-1" />
            </div>

            <div className="flex flex-col items-center justify-center font-Montserrat font-normal border-2 border-dashed border-litegray rounded text-center text-grey min-h-[180px] relative hover:bg-gray transition-colors">
              {/*------------------------------------------------------------------ File Upload Field-------------------------------------------------------- */}
              <input 
                type="file" 
                name="file" 
                id="file-upload" 
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10" 
                onChange={e => {
                  if (e.target.files && e.target.files[0]) {
                    alert(`Selected file: ${e.target.files[0].name}`);
                  }
                }} 
                multiple
                accept=".jpg,.jpeg,.png,.bmp,.gif,.doc,.docx,.xls,.xlsx,.csv,.zip,.txt,.pdf,.mp3,.mp4"
              />
              <img src={upload} alt="Upload" className="mb-[1%] desktop:h-50px desktop:w-77.78px tablet:h-40px tablet:w-62.22px mobile:h-40px mobile:w-62.22px" />
              <span className="block text-base font-normal mb-[1%] mt-[1.5%] text-grey">
                .jpg, .png, .bmp, .gif, .doc, .docx, .xls, .xlsx, .csv, .zip, .txt, .pdf, .mp3, .mp4
              </span>
          </div>
        </div>

          {/* Submit Button */}
          <div className="flex justify-center mt-[1%] mb-[5%]">
            <button 
              type="submit" 
              className="bg-blue text-white h-[50px] rounded-lg font-bold text-clamp[(16px,2.1vw,18px)] hover:opacity-90 transition-all w-[149px] shadow "
            >
              Submit
            </button>
          </div>
        </Form>
    </Formik>
  );
};

export default RaiseQueryForm;
