// import { Formik } from 'formik';
// import { useState } from 'react';
// import * as Yup from 'yup';
// import Buttons from './Buttons';
// import i1 from '../../../assets/icons/Vector.png'; 
// import UsageSummary from '../../../pages/admin/billing/BillingUsageSummary';
// import { Link } from 'react-router-dom';

// const billingSchema = Yup.object().shape({
//   balance: Yup.number()
//     .typeError('Amount must be a number')
//     .min(20, 'Minimum amount is $20')
//     .max(2000, 'Maximum amount is $2000')
//     .required('Billing amount is required'),
// });

// function BillDetails() {
//   const [focused, setFocused] = useState(false);

//   return (
//     <div className="w-full rounded-l-lg bg-white p-4.5 flex flex-col gap-10 h-full">
//       {/* --------------------------------------Three Button Navigation-------------------------- */}
//       <div className="flex gap-4 font-family-montserrat">
//         <Buttons content="Usage Summary" />
//         <Buttons content="Pricing" />
//         <Buttons content="Payment History" />
//       </div>

//       {/* Current Balance */}
//       <div className="">
//         <h2 className="text-2xl font-bold font-family-montserrat">Current Balance</h2>
//         <p className="text-4xl font-bold text-litegreen font-family-montserrat">$ 5.00</p>
//       </div>

//       {/*------------------------------------- Add Account Balance ---------------------------------------*/}
//       <div className="">
//         <Formik
//   initialValues={{ balance: '' }}
//   validationSchema={billingSchema}
//   validateOnChange={true}
//   validateOnBlur={true}
//   onSubmit={() => {}} 
// >
//   {({ values, errors, touched, handleChange, handleBlur }) => (
//     <div>
//       <div className="relative">
//         {/* ---------------------------------------------Floating Label ---------------------------------------------------*/}
//         <label
//           htmlFor="balance"
//           className={`absolute left-3 transition-all duration-200 font-family-montserrat text-black bg-white z-10
//             ${values.balance ? 'text-xs -top-2 px-1' : 'top-3.5 text-lg'}`}
//         >
//           {({ values, errors, touched, handleChange, handleBlur }) => (
//             <div>
//               <div className="relative">
//                 {/* --------------------------------------------------------------Floating Label ---------------------------------------------------*/}
//                 <label
//                   htmlFor="balance"
//                   className={`absolute left-3 transition-all duration-200 font-family-montserrat text-black bg-white z-10
//             ${values.balance ? 'text-xs -top-2 px-1' : 'top-3.5 text-lg'}`}
//                 >
//                   Add Account Balance
//                 </label>

//         {/*----------------------------------------------  Sign --------------------------------------------------------*/}
//         <div className="absolute left-3 top-1/2 -translate-y-1/2 text-black text-lg pointer-events-none">
//           $
//         </div>

//         {/* -------------------------------------Input Field------------------------------------------------- */}
//         <input
//           type="text"
//           name="balance"
//           id="balance"
//           value={values.balance}
//           onChange={handleChange}
//           onBlur={handleBlur}
//           // ------------------------------------------------padding for content------------------------------------------------
//           className="w-full h-[48px] pl-8 pr-3 pt-1 pb-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-tertiary text-lg font-family-montserrat"
//         />
//       </div>

//               <p className="text-sm text-black mt-1 font-family-montserrat">
//                 Enter an amount between $20 and $2,000
//               </p>

//               {/* Validation Error */}
//               {errors.balance && touched.balance && (
//                 <div className="text-red-500 text-sm mt-1">{errors.balance}</div>
//               )}
//             </div>
//                   )}
                  
//         </Formik>

//       </div>

//       {/* -------------------------------------------------Info Notice--------------------------------------------- */}
//       <div className="flex items-start">
//         <div className="text-tertiary mr-2 mt-1 shrink-0">
//           <img src={i1} alt="info icon" className="w-5 h-5" />
//         </div>
//         <p className="text-black font-family-montserrat">
//           You'll be charged $10.00 immediately. Afterwards, you'll be charged $10.00/month in addition to the usage of your account.
//           <a href="#" className="text-tertiary hover:underline">Learn more</a>
//         </p>
//       </div>

//       {/* ------------------------------------------------------Payment Buttons--------------------------------------------- */}
//       {/* -----------mb for button size--------- */}
//       <div className="flex flex-col gap-4 mb-6">
//         <button className="flex items-center justify-center bg-tertiary text-white py-3 rounded hover:bg-tertiary-dark transition">
//           <span className="text-xl font-bold font-family-montserrat">PayPal</span>
//           <span className="ml-2 text-lg font-family-montserrat">Subscribe</span>
//         </button>
//         <button className="flex items-center justify-center gap-2 bg-gray-800 text-white py-3 rounded hover:bg-gray-900 transition">
//           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 mr-2">
//             <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
//           </svg>
//           <span className="text-lg font-family-montserrat">Debit or Credit Card</span>
//         </button>
//       </div>

//       {/*---------------------------------------------------- Footer------------------------------------------------------------ */}
//       <div className="text-center text-black text-sm  font-family-montserrat">
//         Powered by PayPal
//       </div>
//     </div>
//   );
// }

// export default BillDetails;

import React, { useState } from 'react';
import { Field, Formik, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import Buttons from './Buttons';
import i1 from '../../../assets/icons/Vector.png';
import UsageSummary from '../../../pages/admin/billing/BillingUsageSummary';
import { Link } from 'react-router-dom';

const billingSchema = Yup.object().shape({
balance: Yup.number()
.typeError('Amount must be a number')
.min(20, 'Minimum amount is $20')
.max(2000, 'Maximum amount is $2000')
.required('Billing amount is required'),
});

function BillDetails() {
const [focused, setFocused] = useState(false);

return (
<div className="w-full rounded-l-lg bg-white p-4.5 flex flex-col gap-10 h-full">
{/* --------------------------------------Three Button Navigation-------------------------- */}
<div className="flex gap-4 font-family-montserrat">
<Buttons content="Usage Summary" />
<Buttons content="Pricing" />
<Buttons content="Payment History" />
</div>

{/* Current Balance */}
<div className="">
<h2 className="text-2xl font-bold font-family-montserrat">Current Balance</h2>
<p className="text-4xl font-bold text-litegreen font-family-montserrat">$ 5.00</p>
</div>

{/------------------------------------- Add Account Balance ---------------------------------------/}
<div className="">
<Formik
initialValues={{ balance: '' }}
validationSchema={billingSchema}
validateOnChange={true}
validateOnBlur={true}
onSubmit={() => {}}
>
{({ values, errors, touched, handleChange, handleBlur }) => (
<div>
<div className="relative">
{/* ---------------------------------------------Floating Label ---------------------------------------------------*/}
<label
htmlFor="balance"
className={`absolute left-3 transition-all duration-200 font-family-montserrat text-black bg-white z-10
${values.balance ? 'text-xs -top-2 px-1' : 'top-3.5 text-lg'}`}
>
Add Account Balance
</label>

{/---------------------------------------------- Sign --------------------------------------------------------/}
<div className="absolute left-3 top-1/2 -translate-y-1/2 text-black text-lg pointer-events-none">
$
</div>

{/* -------------------------------------Input Field------------------------------------------------- */}
<input
type="text"
name="balance"
id="balance"
value={values.balance}
onChange={handleChange}
onBlur={handleBlur}
// ------------------------------------------------padding for content------------------------------------------------
className="w-full h-[48px] pl-8 pr-3 pt-1 pb-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-tertiary text-lg font-family-montserrat"
/>
</div>

<p className="text-sm text-black mt-1 font-family-montserrat">
Enter an amount between $20 and $2,000
</p>

{/* Validation Error */}
{errors.balance && touched.balance && (
<div className="text-red-500 text-sm mt-1">{errors.balance}</div>
)}
</div>
)}
</Formik>

</div>

{/* -------------------------------------------------Info Notice--------------------------------------------- */}
<div className="flex items-start">
<div className="text-tertiary mr-2 mt-1 shrink-0">
<img src={i1} alt="info icon" className="w-5 h-5" />
</div>
<p className="text-black font-family-montserrat">
You'll be charged $10.00 immediately. Afterwards, you'll be charged $10.00/month in addition to the usage of your account.
<a href="#" className="text-tertiary hover:underline">Learn more</a>
</p>
</div>

{/* ------------------------------------------------------Payment Buttons--------------------------------------------- */}
{/* -----------mb for button size--------- */}
<div className="flex flex-col gap-4 mb-6">
<button className="flex items-center justify-center bg-tertiary text-white py-3 rounded hover:bg-tertiary-dark transition">
<span className="text-xl font-bold font-family-montserrat">PayPal</span>
<span className="ml-2 text-lg font-family-montserrat">Subscribe</span>
</button>
<button className="flex items-center justify-center gap-2 bg-gray-800 text-white py-3 rounded hover:bg-gray-900 transition">
<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 mr-2">
<path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
</svg>
<span className="text-lg font-family-montserrat">Debit or Credit Card</span>
</button>
</div>

{/*---------------------------------------------------- Footer------------------------------------------------------------ */}
<div className="text-center text-black text-sm font-family-montserrat">
Powered by PayPal
</div>
</div>
);
}

export default BillDetails;