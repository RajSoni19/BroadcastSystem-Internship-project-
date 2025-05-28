import React, { useState } from "react";
import BillingHeader from "../../../components/admin/billing_components/BillingHeader";
import back from "../../../assets/icons/back.svg";
import BillTable from "../../../components/admin/billing_components/BillTable";
import { Link } from "react-router-dom";
import BillingOverviewPopup from "../../../components/admin/popupbuttons/BillingOverviewPopup";
const BillingUsageSummary = () => {
   const [showModal, setShowModal] = useState(false);
  return (
     <>
     {showModal && <BillingOverviewPopup onClose={() => setShowModal(false)} />}
      <div className="h-full w-full">
        <div className="flex justify-between w-full mt-8">
          {/* ----------------------------usage summary header------------------------------ */}
          <p className="1450:pl-5 mobile:pl-5 font-Montserrat font-medium text-[clamp(18px,2.1vw,24px)]">Usage Summary</p>
          {/* -----------------------------------back button--------------------------------- */}
           <Link to='/admin/billing'>
          <div className="flex 1450:pl-0 mobile:pr-4">
           
            <img src={back} alt="" className="h-3 w-1.5 mt-2 mr-1.5" />
            <p className="font-Montserrat font-medium text-[clamp(16px.2.1vw,18px)]">Back</p>
  
          </div>
          </Link>
        </div>
        {/* ------------------------------------billing header component--------------------------- */}
        <div className="h-[calc(100%-15vh)] w-full bg-white mt-5 laptop:rounded-2xl drop-shadow-[0_30px_50px_rgba(19,23,61,0.08)]">
          <div>
            <BillingHeader />
          </div>
          {/* ------------------------------------------billing table------------------------------- */}
          <div>
            <BillTable />
          </div>
        </div>
      </div>
    </>
  )
}

export default BillingUsageSummary

