import React, { useState } from "react";
import BillingHeader from "../../../components/admin/billing_components/BillingHeader";
import back from "../../../assets/icons/back.svg";
import BillTable from "../../../components/admin/billing_components/BillTable";
import { Link } from "react-router-dom";
import BillingOverviewPopup from "../../../components/admin/popupbuttons/BillingOverviewPopup";
import TitleWithBackButton from "../../../components/common/TitleWithBackButton";
const BillingUsageSummary = () => {
  const [showModal, setShowModal] = useState(false);
  return (
    <>
      {showModal && (
        <BillingOverviewPopup onClose={() => setShowModal(false)} />
      )}
      <div className="h-full w-full py-10">
        <div className="w-full"><TitleWithBackButton title="Usage Summary" path="homepage"/></div>
        
        {/* ------------------------------------billing header component--------------------------- */}
        <div className="laptop:px-5 h-full">
          <div className="h-[calc(100%-15vh)] w-full bg-white mt-5 laptop:rounded-lg drop-shadow-[0_30px_50px_rgba(19,23,61,0.08)] no-scrollbar">
            <div>
              <BillingHeader />
            </div>
            {/* ------------------------------------------billing table------------------------------- */}
            <div>
              <BillTable  />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BillingUsageSummary;
