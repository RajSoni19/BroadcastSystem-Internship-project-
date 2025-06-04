import React from "react";
import back from "../../../assets/icons/back.svg";

const BillingHeader = () => {
  return (
    <>
      <div className="w-full h-full p-6">
        {/*---------------------------------usage summary and back button----------------------------------------------- */}

        {/* ------------------------------start date,end date,button------------------------------ */}
        <div className="flex mobile:flex-col tablet:flex-col laptop:flex-row gap-4 w-full">
              <div className="flex  mobile:flex-col tablet:flex-row gap-4 ">
                {/*----------------------Start Date----------------------*/}
                <fieldset className=" relative rounded pt-1 pb-2 mobile:w-77 375:w-85 425:w-100 tablet:w-70 875:w-90 laptop:w-35 1100:w-50 1408:w-80 1732:w-130 font-Montserrat border border-bordercolor px-3">
                  <legend className="text-s text-gray-500 px-1">
                    Start Date
                  </legend>
                  <input
                    type="date"
                    className="w-full uppercase outline-none text-base text-grey-font"
                    placeholder="YYYY-MM-DD"
                  />
                </fieldset>

                {/*----------------------End Date----------------------*/}
                <fieldset className="relative rounded pt-1 pb-2 mobile:w-77 375:w-85 425:w-100 tablet:w-70 875:w-90 laptop:w-35 1100:w-50 1408:w-80 1732:w-130 font-Montserrat border border-bordercolor px-3">
                  <legend className="text-s text-gray-500 px-1">
                    End Date
                  </legend>
                  <input
                    type="date"
                    className="w-full outline-none uppercase text-base text-grey-font"
                  />
                </fieldset>
              </div>

              {/*----------------------Apply Button----------------------*/}
              <div className="flex justify-center">
                <button className=" text-white text-center font-bold  flex items-center moible:justify-center mobile:py-2 laptop:py-0 rounded text-[clamp(16px,2vw,18px)] px-8 mt-2 bg-tertiary ">
                Apply Filters
              </button>

              </div>
            </div>
        </div>
  
    </>
  )
}

export default BillingHeader
