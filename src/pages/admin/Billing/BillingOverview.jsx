import React from "react";
import BillDetails from "../../../components/admin/billingComponents/BillDetails";
import OrderSummery from "../../../components/admin/billingComponents/OrderSummery";

function BillingOverview() {
  return (
    <>
      <div>
        <div className="flex justify-start mt-6 ml-4 text-2xl font-family-montserrat font-medium">Billing</div>
        <div className="flex">
            <BillDetails />
            <OrderSummery />
        </div>
      </div>
    </>
  );
}

export default BillingOverview;
