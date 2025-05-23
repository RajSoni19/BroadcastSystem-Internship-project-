import React, { useState, useRef, useEffect } from "react";

const BillingOverviewPopup = ({onClose}) => {
    const [showModal, setShowModal] = useState(false);
    const modalRef = useRef(null);
    useEffect(() => {
    
    const handleClickOutside = (event) => {
    if (modalRef.current && !modalRef.current.contains(event.target)) {
    onClose();
    }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
    document.removeEventListener("mousedown", handleClickOutside);
    };
    }, [onClose]);
  return (
        <div className="fixed inset-0 z-50 bg-black/30 bg-opacity-50 flex justify-center items-center">
          <div
            ref={modalRef}
            className="bg-white rounded-lg p-6 w-[30%] h-[35%] shadow-lg flex flex-col justify-between"
          >
            <h2 className="font-Montserrat text-2xl font-medium">Recurring Charges</h2>
            <p className="font-Montserrat text-lg font-normal">
              We will be charging a sum of {" "}
              <span className="text-tertiary font-Montserrat text-lg font-normal">
                $10.00 every month
              </span>{" "}
              which is mandatory. The following services will be provided in
              this.
            </p>
            <ul className="list-disc list-inside space-y-1 font-Montserrat text-lg font-normal">
              <li>Setting up of the user’s account.</li>
              <li>Providing a dedicated number for messaging.</li>
              <li>Service charge for setting up the WhatsApp number.</li>
              <li>Account maintenance.</li>
            </ul>
            <div className=" w-full flex justify-center font-Montserrat text-xl font-bold">
              <button
                onClick={() => setShowModal(onClose)}
                className="bg-blue text-white px-7 py-2 rounded"
              >
                Close
              </button>
            </div>
          </div>
        </div>
  )
}

export default BillingOverviewPopup
