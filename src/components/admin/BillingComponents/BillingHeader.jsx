import React from "react";
import back from "../../../assets/icons/back.svg";

const BillingHeader = () => {
  return (
    <>
      <div className=" w-full h-full">
        {/*---------------------------------usage summary and back button----------------------------------------------- */}

        {/* ------------------------------start date,end date,button------------------------------ */}
        <div className="flex flex-row gap-8">
          {/* ---------------------------start date ------------------------------*/}
          <div className="mt-8 flex gap-8 ml-6">
            <div className="">
              <fieldset className="border border-gray-300 rounded px-3 pt-1 pb-2 w-100">
                <legend className="text-xs text-gray-500 px-1">
                  Start Date
                </legend>
                <input
                  type="date"
                  className="w-full outline-none text-sm"
                  placeholder="YYYY-MM-DD"
                />
              </fieldset>
            </div>

            {/* ---------------------------end date ------------------------------*/}
            <div className="">
              <fieldset className="border  border-gray-300 rounded px-3 pt-1 pb-2 w-100">
                <legend className="text-xs text-gray-500 px-1">End Date</legend>
                <input
                  type="date"
                  className="w-full outline-none text-sm"
                  placeholder="YYYY-MM-DD"
                />
              </fieldset>
            </div>

            {/* ---------------------------button ------------------------------*/}
            <div>
              <button className="bg-tertiary text-white px-5 py-3 mt-2 rounded text-sm font-semibold  w-40">
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default BillingHeader
