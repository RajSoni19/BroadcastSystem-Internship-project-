import React from "react";
import BillDetails from "../../../components/admin/billingcomponents/BillDetails";
import OrderSummery from "../../../components/admin/billingcomponents/OrderSummery";

function BillingOverview() {
  return (
    <>
      <div className="h-full w-full drop-shadow-[0_30px_50px_rgba(19,23,61,0.08)]">
            <div className="w-full h-full flex flex-col gap-5">
              <p className="flex justify-start font-Montserrat text-black mt-6 text-2xl font-medium">Billing</p>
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
