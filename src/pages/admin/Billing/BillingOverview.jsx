import React from "react";
import BillDetails from "../../../components/admin/billing_components/BillDetails";
import OrderSummery from "../../../components/admin/billing_components/OrderSummery";

function BillingOverview() {
  return (
    <>
      <div className="h-full w-full">
        <div className="w-full h-full flex flex-col gap-5">
          <p className="flex justify-start font-Montserrat text-black pt-2 text-2xl mt-2">Billing</p>
          <div className="flex w-full h-full">
            <div className="h-full w-full"><BillDetails /></div>
            <div className="w-full h-full"><OrderSummery /></div>
          </div>
        </div>
      </div>
    </>
  );
}

export default BillingOverview;
