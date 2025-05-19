import React from "react";
import BillDetails from "../../../components/admin/BillingComponents/BillDetails";
import OrderSummery from "../../../components/admin/billingComponents/OrderSummery";

function BillingOverview() {
  return (
    <>
      <div className="h-full w-full">
            <div className="w-full h-full flex flex-col gap-5">
              <p className="flex justify-start font-montserrat text-black pt-2 text-2xl">Billing</p>
              <div className="flex w-full h-full">
                <div className="h-full w-full"><BillDetails/></div>
                <div className="w-full h-full"><OrderSummery/></div>
              </div>
            </div>
      </div>
    </>
  );
}

export default BillingOverview;
