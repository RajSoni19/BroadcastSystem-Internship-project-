import React from "react";
import bigCircle from "../../../assets/images/bigCircle.png";
import smallCircle from "../../../assets/images/smallCircle.png";
function OrderSummary() {
  return (
    <>
      <div className=" bg-liteblue relative w-full h-full  p-6 rounded-r-lg overflow-hidden">
        {/* -------------------------------------Order Summary Header------------------------------------ */}
        <div className="mb-6 mt-3">
          <h2 className="text-3xl font-bold text-black font-Montserrat">
            Order Summary
          </h2>
        </div>

        {/* -------------------------------------------Account Balance & Recurring Charges------------------------------------- */}
        <div className="space-y-3 mb-6">
          <div className="flex justify-between items-center">
            <p className="text-lg text-gray-700 font-Montserrat">
              Account Balance
            </p>
            <p className="text-lg font-medium font-montserrat">$ 20.00</p>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <p className="text-lg text-gray-700 font-Montserrat">
                Recurring Charges
              </p>
              <a
                href="#"
                className="text-tertiary ml-2 text-sm font-Montserrat"
              >
                Learn More
              </a>
            </div>
            <p className="text-lg font-medium font-montserrat">$ 10.00</p>
          </div>
        </div>

        {/*------------------------------------------ Divider Line------------------------------------------ */}
        <div className="border-t border-gray-300 my-4"></div>

        {/* -----------------------------------------------Total---------------------------------------------- */}
        <div className="flex justify-between items-center mt-6">
          <p className="text-2xl font-bold text-black font-montserrat">Total</p>
          <p className="text-2xl font-bold text-black font-montserrat">
            $ 30.00
          </p>
        </div>

        <img
          src={bigCircle}
          alt="Abc"
          className="absolute -right-4 h-[60%] mt-10"
        />
        <img
          src={smallCircle}
          alt="Abc"
          className="absolute bottom-0 -left-1"
        />
      </div>
    </>
  );
}

export default OrderSummary;
