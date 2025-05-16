import React from "react";
import BillingHeader from "../../../components/admin/BillingComponents/BillingHeader";
import back from "../../../assets/icons/back.png";
import BillTable from "../../../components/admin/BillingComponents/BillTable";
function BillingUsageSummary() {
  return (
    <>
      <div className="h-full ml-5 mr-8">
        <div className="flex justify-between w-full mt-4 ">
          <p className="font-family-Montserrat pl-5">Usage Summary</p>
          <div className="flex">
            <img src={back} alt="" className="h-3 mt-2 mr-1.5" />
            <p className="font-family-Montserrat">Back</p>
          </div>
        </div>
        <div className="h-full w-full bg-white mt-5 rounded-2xl">
          <div>
            <BillingHeader />
          </div>
          <div className="">
            <BillTable />
          </div>
        </div>
      </div>
    </>
  );
}

export default BillingUsageSummary;
