import React, { useState } from "react";
import { Field, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import Buttons from "./Buttons";
import i1 from "../../../assets/icons/!_icon.svg";
import UsageSummary from "../../../pages/admin/billing/BillingUsageSummary";
import { Link } from "react-router-dom";
import { initialValues } from "../../../Formik/initialValues/BillDetails.initialValues";
import { validationSchema } from "../../../Formik/validationSchema/BillDetails.validation";

const BillDetails = () => {
  const [focused, setFocused] = useState(false);
  return (
    <div className="w-full rounded-l-lg bg-white p-4.5 flex flex-col gap-10 h-full">
      {/* --------------------------------------Three Button Navigation-------------------------- */}
      <div className="flex gap-4 font-montserrat">
        <Buttons content="Usage Summary" className="font-medium text-lg" />
        <Buttons content="Pricing" lassName="font-medium text-lg" />
        <Buttons content="Payment History" lassName="font-medium text-lg" />
      </div>

      {/*---------------------------------------- Current Balance--------------------------------- */}
      <div className="">
        <h2 className="text-2xl font-medium font-Montserrat">
          Current Balance
        </h2>
        <p className="text-[32px] font-bold text-litegreen font-Montserrat">
          $ 5.00
        </p>
      </div>

      {/*------------------------------------- Add Account Balance ----------------------------------*/}
      <div>
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          validateOnChange={true}
          validateOnBlur={true}
          onSubmit={() => {}}
        >
          {({ values, errors, touched, handleChange, handleBlur }) => {
            const [isFocused, setIsFocused] = useState(false);

            return (
              <div>
                <div className="relative">
                  {/* ---------------------------------------Floating Label---------------------------------------- */}
                  <label
                    htmlFor="balance"
                    className={`absolute left-3 transition-all duration-200 font-Montserrat text-black bg-white z-10
              ${
                values.balance || isFocused
                  ? "text-xs -top-2 px-1"
                  : "top-3.5 text-lg"
              }
            `}
                  >
                    <p className="font-litegray"> Add Account Balance</p>
                  </label>

                  {/* --------------------------------------Sign---------------------------------- */}
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-black text-lg">
                    $
                  </div>

                  {/* ----------------------------------------Input------------------------------ */}
                  <input
                    type="text"
                    name="balance"
                    id="balance"
                    value={values.balance}
                    onChange={handleChange}
                    onBlur={(e) => {
                      handleBlur(e);
                      setIsFocused(false);
                    }}
                    onFocus={() => setIsFocused(true)}
                    className="w-full h-[48px] pl-8 pr-3 pt-1 pb-1 border border-gray-300 rounded text-base font-Montserrat outline-none focus:outline-none focus:ring-2 focus:ring-litegray focus:border-transparent"
                  />
                </div>

                <p className="text-xs text-black font-Montserrat font-normal mt-2">
                  Enter an amount between $20 and $2,000
                </p>

                {/*----------------------------------- Validation Error---------------------------------- */}
                {errors.balance && touched.balance && (
                  <div className="text-red-500 text-base mt-1 font-Montserrat">
                    {errors.balance}
                  </div>
                )}
              </div>
            );
          }}
        </Formik>
      </div>

      {/* -------------------------------------------------Info Notice--------------------------------------------- */}
      <div className="flex items-start">
        <div className="text-tertiary mr-2 mt-1 shrink-0">
          <img src={i1} alt="info icon" className="w-4 h-4" />
        </div>
        <p className="text-black font-Montserrat text-sm font-normal">
          You'll be charged $10.00 immediately. Afterwards, you'll be charged
          $10.00/month in addition to the usage of your account.
          <a
            href="#"
            className="text-tertiary hover:underline text-sm font-normal"
          >
            Learn more
          </a>
        </p>
      </div>

      {/* ---------------------------------------Payment Buttons--------------------------------- */}
      {/* -----------mb for button size--------- */}
      <div className="flex flex-col gap-4 mb-6">
        <button className="flex items-center justify-center bg-tertiary text-white py-3 rounded hover:bg-tertiary-dark transition">
          <span className="text-xl font-bold font-family-montserrat">
            PayPal
          </span>
          <span className="ml-2 text-lg font-family-montserrat">Subscribe</span>
        </button>
        <button className="flex items-center justify-center gap-2 bg-gray-800 text-white py-3 rounded hover:bg-gray-900 transition">
          <span className="text-lg font-family-montserrat">
            Debit or Credit Card
          </span>
        </button>
      </div>

      {/*------------------------------------ Footer----------------------------------------- */}
      <div className="text-center text-black text-sm font-family-montserrat">
        Powered by PayPal
      </div>
    </div>
  );
};

export default BillDetails;
