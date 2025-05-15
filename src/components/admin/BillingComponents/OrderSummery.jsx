import React from "react";
import i1 from "../../../assets/images/circle.png";

function OrderSummary() {
  return (
    <>
      <div className=" bg-liteblue p-6 rounded-lg  overflow-hidden">
        {/* Order Summary Header */}
        <div className="mb-6 mt-3">
          <h2 className="text-3xl font-bold text-black font-family-montserrat">
            Order Summary
          </h2>
        </div>

        {/* Account Balance & Recurring Charges */}
        <div className="space-y-3 mb-6">
          <div className="flex justify-between items-center">
            <p className="text-lg text-gray-700 font-family-montserrat">
              Account Balance
            </p>
            <p className="text-lg font-medium font-family-montserrat">
              $ 20.00
            </p>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <p className="text-lg text-gray-700 font-family-montserrat">
                Recurring Charges
              </p>
              <a
                href="#"
                className="text-tertiary ml-2 text-sm font-family-montserrat"
              >
                Learn More
              </a>
            </div>
            <p className="text-lg font-medium font-family-montserrat">
              $ 10.00
            </p>
          </div>
        </div>

        {/* Divider Line */}
        <div className="border-t border-gray-300 my-4"></div>

        {/* Total */}
        <div className="flex justify-between items-center mt-6">
          <p className="text-2xl font-bold text-black font-family-montserrat">
            Total
          </p>
          <p className="text-2xl font-bold text-black font-family-montserrat">
            $ 30.00
          </p>
        </div>

        <div className="">
          <img src={i1} alt="Abc" />
        </div>
      </div>
    </>
  );
}

export default OrderSummary;
