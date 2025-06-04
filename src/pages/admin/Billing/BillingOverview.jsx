import React from "react";
import BillDetails from "../../../components/admin/billing_components/BillDetails";
import OrderSummery from "../../../components/admin/billing_components/OrderSummery";

function BillingOverview() {
  return (
    <>
      <div className="h-full w-full ">
        <div className="w-full h-full flex flex-col gap-5">
          <p className="flex justify-start font-Montserrat text-black pt-2 text-[clamp(18px,2.1vw,24px)] mt-2 mobile:px-4 laptop:px-5 tablet:px-8 font-medium">Billing</p>
          <div className="flex w-full mobile:h-[calc(100%-18vh)] laptop:h-full 1370:flex-row mobile:flex-col laptop:px-5">
            <div className="h-full w-full"><BillDetails /></div>
            <div className="w-full h-full"><OrderSummery /></div>
          </div>
        </div>
      </div>
    </>
  );
}

export default BillingOverview;
