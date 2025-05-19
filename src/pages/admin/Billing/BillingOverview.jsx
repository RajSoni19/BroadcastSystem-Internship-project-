import React from "react";
import BillDetails from "../../../components/admin/billing_components/BillDetails";
import OrderSummery from "../../../components/admin/billing_components/OrderSummery";

function BillingOverview() {
  return (
    <>
      {/* <div> */}
        {/* <div className="flex justify-start mt-6 ml-4 text-2xl font-Montserrat font-medium">Billing</div>
        <div className="flex">
            <BillDetails />
            <OrderSummery />
        </div>
      </div> * */}

      <div className="h-full w-full pl-5">
            <div className="w-full h-full flex p-3 flex-col gap-5">
              <p className="flex justify-start font-family-montserrat text-black pt-2 text-2xl">Billing</p>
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
