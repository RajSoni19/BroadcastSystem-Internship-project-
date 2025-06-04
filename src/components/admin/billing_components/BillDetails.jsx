import React, { useState } from "react";
import { Field, Formik, ErrorMessage } from "formik";
import * as Yup from "yup";
import Buttons from "./Buttons";
import i1 from "../../../assets/icons/!_icon.svg";
import UsageSummary from "../../../pages/admin/billing/BillingUsageSummary";
import { Link } from "react-router-dom";
import BillingOverviewPopup from "../popupbuttons/BillingOverviewPopup";

const billingSchema = Yup.object().shape({
  balance: Yup.number()
    .typeError("Amount must be a number")
    .min(20, "Minimum amount is $20")
    .max(2000, "Maximum amount is $2000")
    .required("Billing amount is required"),
});

function BillDetails() {
  const [showModal, setShowModal] = useState(false);
  const [focused, setFocused] = useState(false);

  return (
    <>
      {showModal && (
        <BillingOverviewPopup onClose={() => setShowModal(false)} />
      )}
      <div className="w-full h-full rounded-l-lg bg-white drop-shadow-[0_30px_50px_rgba(19,23,61,0.08)] py-8 px-6 flex flex-col laptop:gap-10 mobile:gap-6 no-scrollbar">
        {/* --------------------------------------Three Button Navigation-------------------------- */}

        <div className="flex gap-4 font-Montserrat font-normal text 1370:justify-start mobile:justify-end 500:flex-row mobile:flex-col">
          <div className="flex gap-4 justify-between mobile:w-full 500:w-auto whitespace-nowrap">
            <Link to="/admin/billing-usage-summary" className="w-full">
              <Buttons
                content="Usage Summary"
                className="font-medium text-lg"
              />
            </Link>
            <Link to="/admin/billing-pricing">
            <Buttons content="Pricing" className="font-medium text-lg" /></Link>
          </div>
          <div className="flex mobile:justify-center mobile:w-full 500:w-auto">
            {" "}
            <Link to="/admin/billing-payment-history"><Buttons
              content="Payment History"
              className="font-medium text-lg"
            /></Link>
          </div>
        </div>

        {/* -----------------------------Current Balance-------------------------------- */}
        <div>
          <h2 className="text-[clamp(20px,2.2vw,24px)] font-medium font-Montserrat">
            Current Balance
          </h2>
          <p className="text-[clamp(24px,2.1vw,32px)] font-bold text-litegreen font-Montserrat">
            $ 5.00
          </p>
        </div>

        {/* {/------------------------------------- Add Account Balance ---------------------------------------/} */}
        <div className="">
          <Formik
            initialValues={{ balance: "" }}
            validationSchema={billingSchema}
            validateOnChange={true}
            validateOnBlur={true}
            onSubmit={() => {}}
          >
            {({ values, errors, touched, handleChange, handleBlur }) => (
              <div>
                <div className="relative">
                  {/* -----------------------------------------Floating Label-------------------------------------- */}
                  <label
                    htmlFor="balance"
                    className={`absolute left-3 transition-all duration-200 flex items-center font-Montserrat text-black bg-white z-10 
      ${focused || values.balance ? "text-xs -top-2 px-1" : "top-3.5 text-lg"}`}
                  >
                    Add Account Balance
                  </label>

                  {/* -------------------------------$ Sign--------------------------------------- */}
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-black text-lg ">
                    $
                  </div>

                  {/* ------------------------------------Input Field------------------------------- */}
                  <input
                    type="text"
                    name="balance"
                    id="balance"
                    value={values.balance}
                    onChange={handleChange}
                    onFocus={() => setFocused(true)}
                    onBlur={(e) => {
                      setFocused(false);
                      handleBlur(e);
                    }}
                    className="w-full h-[48px] pl-8 pr-3 pt-1 pb-1 border border-litegray rounded focus:outline-none text-lg font-Montserrat"
                  />
                </div>

                <p className="text-[12px] text-black mt-1 font-Montserrat font-normal">
                  Enter an amount between $20 and $2,000
                </p>

                {/* ---------------------Validation Error----------------- */}
                {errors.balance && touched.balance && (
                  <div className="text-red-500 text-sm mt-1 font-Montserrat">
                    {errors.balance}
                  </div>
                )}
              </div>
            )}
          </Formik>
        </div>

        {/* -------------------------------------------------Info Notice--------------------------------------------- */}
        <div className="flex items-start" onClick={() => setShowModal(true)}>
          <div className="text-tertiary mr-2 mt-1 shrink-0">
            <img src={i1} alt="info icon" className="w-4 h-4" />
          </div>
          <p className="text-black font-Montserrat text-sm font-normal">
            You'll be charged $10.00 immediately. Afterwards, you'll be charged
            $10.00/month in addition to the usage of your account.
            <a
              href="#"
              className="text-tertiary hover:underline text-sm font-normal underline"
            >
              Learn more
            </a>
          </p>
        </div>

        {/* -----------------------------------------Payment Buttons-------------------------------------------- */}
        {/* -----------mb for button size--------- */}
        <div className="flex flex-col gap-4 mb-6">
          <button className="flex items-center justify-center bg-tertiary text-white py-3 rounded hover:bg-tertiary-dark transition">
            <span className="text-xl font-bold font-Montserrat">PayPal</span>
            <span className="ml-2 text-lg font-Montserrat">Subscribe</span>
          </button>
          <button className="flex items-center justify-center gap-2 bg-gray-800 text-white py-3 rounded hover:bg-gray-900 transition">
            <span className="text-lg font-Montserrat">
              Debit or Credit Card
            </span>
          </button>
          {/*-------------------------------------------- Footer------------------------------------------------------------ */}
          <div className="text-center text-black text-sm font-Montserrat">
            Powered by PayPal
          </div>
        </div>
      </div>
    </>
  );
}

export default BillDetails;
