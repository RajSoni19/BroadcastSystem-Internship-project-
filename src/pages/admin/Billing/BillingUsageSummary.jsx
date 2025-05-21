import React from "react";
import BillingHeader from "../../../components/admin/billing_components/BillingHeader";
import back from "../../../assets/icons/back.svg";
import BillTable from "../../../components/admin/billing_components/BillTable";
import { Link } from "react-router-dom";
const BillingUsageSummary = () => {
  return (
     <>
      <div className="h-full w-full">
        <div className="flex justify-between w-full mt-8">
          <p className="pl-5 font-Montserrat font-medium text-2xl">Usage Summary</p>
           <Link to='/admin/billing'>
          <div className="flex">
           
            <img src={back} alt="" className="h-3 w-1.5 mt-2 mr-1.5" />
            <p className="font-Montserrat font-medium text-lg">Back</p>
           
          </div>
          </Link>
        </div>
        <div className="h-[calc(100%-15vh)] w-full bg-white mt-5 rounded-2xl drop-shadow-[0_30px_50px_rgba(19,23,61,0.08)]">
          <div>
            <BillingHeader />
          </div>
          <div>
            <BillTable />
          </div>
        </div>
      </div>
    </>
  )
}

export default BillingUsageSummary

