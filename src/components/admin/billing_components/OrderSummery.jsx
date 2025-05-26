import React, { useState } from 'react';
import bigCircle from "../../../assets/images/bigCircle.png";
import smallCircle from "../../../assets/images/smallCircle.png";
import BillingOverviewPopup from '../popupbuttons/BillingOverviewPopup';
const OrderSummery = () => {
  const [showModal, setShowModal] = useState(false);
  return (
     <>
     {showModal && <BillingOverviewPopup  onClose={() => setShowModal(false)}/>}
      <div className=" bg-liteblue relative w-full h-full p-6 rounded-r-lg overflow-hidden">
        {/* -------------------------------------Order Summary Header------------------------------------ */}
        <div className="mb-6 mt-3">
          <h2 className="text-[clamp(20px,2.1vw,32px)] font-semibold text-black font-Montserrat">
            Order Summary
          </h2>
        </div>

        {/* ----------------------------------Account Balance & Recurring Charges------------------------------------- */}
        <div className="space-y-3 mb-6">
          <div className="flex justify-between items-center">
            <p className="text-lg text-gray-700 font-Montserrat fornt-normal text-[clamp(16px,2.1vw,18px)]">
              Account Balance
            </p>
            <p className="font-Montserrat text-[clamp(16px,2.1vw,18px)] font-normal">$ 20.00</p>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center" onClick={() => setShowModal(true)}>
              <p className="text-[clamp(16px,2.1vw,18px)] text-gray-700 font-Montserrat font-normal">
                Recurring Charges
              </p>
              <a
                href="#"
                className="text-tertiary ml-2 text-sm font-Montserrat font-medium underline"
              >
                Learn More
              </a>
            </div>
            <p className="text-[clamp(16px,2.1vw,18px)] font-Montserrat font-normal">$ 10.00</p>
          </div>
        </div>

        {/*------------------------------------------ Divider Line------------------------------------------ */}
        <div className="border-t border-gray-300 my-4"></div>

        {/* -----------------------------------------------Total---------------------------------------------- */}
        <div className="flex justify-between items-center mt-6">
          <p className="text-[clamp(20px,2.1vw,32px)] font-semibold text-black font-Montserrat">Total</p>
          <p className="text-[clamp(20px,2.1vw,32px)] font-semibold text-black font-Montserrat">
            $ 30.00
          </p>
        </div>

        <img
          src={bigCircle}
          alt="Abc"
          className="absolute -right-4 1370:h-[60%] tablet:h-[150%] mobile:h-[110%] 1370:rotate-0 1370:mb-25 mobile:-rotate-75 tablet:-bottom-15 mobile:bottom-5"
        />
        <img
          src={smallCircle}
          alt="Abc"
          className="absolute bottom-0 1370:-left-1 1370:rotate-0 1370:w-[25%] 1370:h-[21%] 1370:top-180 mobile:-rotate-35 tablet:right-80 tablet:top-50 tablet:h-[50%] mobile:right-80 mobile:top-52 mobile:h-[40%]"
        />


      </div>
    </>
  )
}

export default OrderSummery
