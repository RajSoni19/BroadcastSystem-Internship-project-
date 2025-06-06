import React, { useState } from "react";

const BillingOverviewPopup = ({onClose}) => {
    const [showModal, setShowModal] = useState(false);
 
  return (

    // --------------------------------------outside click------------------------
        <div className="fixed inset-0 bg-black/15 bg-opacity-30 flex justify-center items-center z-50 mobile:px-6"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            onClose();
          }
        }}
      >
         {/*------------------------------Main Container----------------------------*/}
          <div
            className="bg-white rounded-lg p-6 laptop:w-[32%] mobile:w-full tablet:w-[70%] mobile:gap-3 shadow-lg flex flex-col justify-between"
          >
            <h2 className="font-Montserrat text-[clamp(20px,2.1vw,24px)] font-medium">Recurring Charges</h2>
            <p className="font-Montserrat text-[clamp(16px,2.1vw,18px)] font-normal">
              We will be charging a sum of {" "}
              <span className="text-tertiary font-Montserrat text-[clamp(16px,2.1vw,18px)] font-normal">
                $10.00 every month
              </span>{" "}
              which is mandatory. The following services will be provided in
              this.
            </p>
            <ul className="list-disc list-inside space-y-1 font-Montserrat text-[clamp(16px,2.1vw,18px)] font-normal pl-6">
              <li>Setting up of the user’s account.</li>
              <li>Providing a dedicated number for messaging.</li>
              <li>Service charge for setting up the WhatsApp number.</li>
              <li>Account maintenance.</li>
            </ul>
            {/*------------------------------Button----------------------------*/}
            <div className=" w-full flex justify-center font-Montserrat text-xl font-bold">
              <button
                onClick={() => setShowModal(onClose)}
                className="bg-blue text-white px-7 py-2 rounded-md"
              >
                Close
              </button>
            </div>
          </div>
        </div>
  )
}

export default BillingOverviewPopup
