import React from "react";
import udarrow from "../../../assets/icons/updown.svg";
import smallarr from "../../../assets/icons/rightarr.svg";
import greatarr from "../../../assets/icons/leftarr.svg";
import EntitySearch from "../../../components/admin/EntitySearch";
import TitleWithBackButton from "../../../components/common/TitleWithBackButton";
import Pagination from "../../../components/common/Pagination";
import { BillingPaymentHistoryData } from "../../../data/BillingData";

const BillingPaymentHistory = () => {
  return (
    <>
      <div className="py-10 w-full">
        {/*----------------------Payement History Title----------------------*/}
        <div className="text-2xl font-medium mb-4">
          <TitleWithBackButton title="Payment History" path="billing" />
        </div>

        {/*----------------------Main white page----------------------*/}
        <div className="mobile:px-0 laptop:px-5 no-scrollbar w-full h-full drop-shadow-[0_30px_50px_rgba(19,23,61,0.08)]">
          <div className="bg-white  rounded-lg mobile:w-screen laptop:w-full overflow-hidden flex flex-col gap-3  overflow-y-auto no-scrollar">
          <div className="flex flex-col p-6">
            {/*----------------------Container1----------------------*/}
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

            {/*----------------------Container2-----------------------*/}
            
              
            
          </div>
          <EntitySearch />

          {/*----------------------Continer3 (Table)----------------------*/}
          <div className="w-full">
            <table className="w-full text-left mt-6">
              <thead className="text-[clamp(16px,2.5vw,18px)] bg-gray text-black font-medium font-Montserrat">
                <tr>
                  {/*----------------------Table Column Name----------------------*/}
                  <th className="p-4 pr-2 tablet:sticky mobile:sticky left-0 z-2 bg-gray">
                    User ID{" "}
                    <img src={udarrow} className="inline w-3 h-3 ml-1" />
                  </th>
                  <th className="p-4 tablet:sticky left-0 z-2 bg-gray">
                    Date of Payment{" "}
                    <img src={udarrow} className="inline w-3 h-3 ml-1" />
                  </th>
                  <th className="p-4">
                    Amount <img src={udarrow} className="inline w-3 h-3 ml-1" />
                  </th>
                  <th className="p-4">
                    Status <img src={udarrow} className="inline w-3 h-3 ml-1" />
                  </th>
                  <th className="p-4">
                    Type <img src={udarrow} className="inline w-3 h-3 ml-1" />
                  </th>
                </tr>
              </thead>
              {/*----------------------Table Body----------------------*/}
              <tbody>
                {BillingPaymentHistoryData?.map((item, index) => (
                  <tr
                    key={index}
                    className="font-Montserrat even:bg-tabrow hover:bg-gray text-[clamp(16px,2.5vw,18px)] text-black"
                  >
                    <td
                      className={`p-4 mobile:sticky tablet:sticky left-0 z-10 ${
                        index % 2 === 0 ? "bg-white" : "bg-tabrow"
                      }`}
                    >
                      {item.userId}
                    </td>
                    <td
                      className={`p-4 tablet:sticky left-0 z-10 ${
                        index % 2 === 0 ? "bg-white" : "bg-tabrow"
                      }`}
                    >
                      {item.date}
                    </td>
                    <td className="p-4">{item.amount}</td>
                    <td className="p-4">
                      <span className="flex items-center gap-2">
                        <span
                          className={`w-3 h-3 rounded-full ${item.status.color}`}
                        ></span>
                        {item.status.label}
                      </span>
                    </td>
                    <td className="p-4">{item.type}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/*----------------------White page footer section----------------------*/}
          <Pagination />
        </div>
        </div>
      </div>
    </>
  );
};

export default BillingPaymentHistory;
