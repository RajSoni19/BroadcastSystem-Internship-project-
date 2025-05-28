import React from "react";
import back from "../../../assets/icons/back.svg";

const BillingHeader = () => {
  return (
    <>
      <div className="w-full h-full">
        {/*---------------------------------usage summary and back button----------------------------------------------- */}

        {/* ------------------------------start date,end date,button------------------------------ */}
        <div className="flex gap-8 1450:flex-row mobile:flex-col">
          

{/* ---------------------------start date ------------------------------*/}
          <div className="mt-8 flex gap-8 mx-6 mobile:flex-col tablet:flex-row">
            <div className="mobile:w-[100%] mobile:h-full 1450:w-100">
              <fieldset className="border border-gray-300 rounded px-3 pt-1 pb-2 text-grey-font font-Montserrat">
                <legend className="text-xs px-1 font-Montserrat">
                  Start Date
                </legend>
                <input
                  type="date"
                  className="w-full outline-none text-sm grey-font font-Montserrat"
                  placeholder="YYYY-MM-DD"
                />
              </fieldset>
            </div>

            {/* ---------------------------end date ------------------------------*/}
            <div className="mobile:w-[100%] mobile:h-full 1450:w-100">
              <fieldset className="border  border-gray-300 rounded px-3 pt-1 pb-2 text-grey-font font-Montserrat">
                <legend className="text-xs text-gray-500 px-1 font-Montserrat">End Date</legend>
                <input
                  type="date"
                  className="w-full outline-none text-sm font-Montserrat"
                  placeholder="YYYY-MM-DD"
                />
              </fieldset>
            </div>
          </div>
          
            {/* ---------------------------button ------------------------------*/}
            <div className="flex mobile:justify-center items-center tablet:justify-end mobile:mr-6">
              <button className="bg-tertiary text-white px-6 py-2 font-Montserrat 1450:mt-10 text-lg rounded font-bold w-42">
                Apply Filters
              </button>
            </div>
          </div>
        </div>
  
    </>
  )
}

export default BillingHeader
