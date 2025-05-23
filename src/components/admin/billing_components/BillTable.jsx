import React, { useState, useRef, useEffect } from "react";
import UpArrow from "../../../assets/icons/uparrow.svg";
import DownArrow from "../../../assets/icons/downarrow.svg";
import VectorIcon from "../../../assets/icons/note.svg";

const BillTable = () => {
  const [showChannels, setShowChannels] = useState(true);
  const [showMessages, setShowMessages] = useState(true);
  const [showEmail, setShowEmail] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const modalRef = useRef(null);

  // ---------------------------------Close modal on outside click (Popup)-------------------------------------
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        setShowModal(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <div className="rounded-b-lg bg-white text-sm text-black overflow-hidden mt-8 font-Montserrat">
      {/* ----------------------------------------------------Table Header---------------------------------------- */}
      <div className="grid grid-cols-4 bg-white px-4 py-3 font-semibold border-y border-gray-100 items-center">
        <div className="font-Montserrat font-medium">Services</div>
        <div className="font-Montserrat font-medium">Units</div>
        <div className="font-Montserrat font-medium">Quantity</div>
        <div className="text-right font-Montserrat font-medium">Cost</div>
      </div>

      {/* ---------------------------------------All Services Total------------------------------------------- */}
      <div className="flex px-5 py-6 font-bold border-y border-gray-100 items-center w-full justify-between">
        <div className="font-Montserrat text-xl font-semibold">
          All Services Total
        </div>
        <div className="text-right font-Montserrat text-xl font-semibold">
          $123.00
        </div>
      </div>

      {/* -------------------------------Recurring Charges---------------------------------------- */}
      <div
        className="flex justify-between px-4 py-6 border-y border-gray-100 items-center cursor-pointer"
        onClick={() => setShowModal(true)}
      >
        <div className="flex items-center gap-1 font-Montserrat text-xl font-normal">
          Recurring Charges
          <img src={VectorIcon} alt="info" className="h-5 w-5 object-contain" />
        </div>

        <div className="text-right font-Montserrat text-xl font-normal">
          $10.00
        </div>
      </div>

      {/* -----------------------------------------------Modal --------------------------------------------*/}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/30 bg-opacity-50 flex justify-center items-center">
          <div
            ref={modalRef}
            className="bg-white rounded-lg p-6 max-w-md w-full shadow-lg"
          >
            <h2 className="mb-4 font-Montserrat text-xl font-normal">
              Recurring Charges
            </h2>
            <p className="mb-4 font-Montserrat text-xl font-normal">
              We will be charging a sum of{" "}
              <span className="text-blue-600 font-Montserrat text-xl font-normal">
                $10.00 every month
              </span>{" "}
              which is mandatory. The following services will be provided in
              this.
            </p>
            <ul className="list-disc list-inside space-y-1 mb-6 pl-2 font-Montserrat text-xl font-normal">
              <li>Setting up of the user’s account.</li>
              <li>Providing a dedicated number for messaging.</li>
              <li>Service charge for setting up the WhatsApp number.</li>
              <li>Account maintenance.</li>
            </ul>
            <div className=" w-full flex justify-center font-Montserrat text-xl font-normal">
              <button
                onClick={() => setShowModal(false)}
                className="bg-blue text-white px-6 py-2 rounded"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --------------------------------------------Channels Section------------------------------------------- */}
      <div
        className="grid grid-cols-4 px-4 py-6 border-y border-gray-100 items-center"
        onClick={() => setShowChannels(!showChannels)}
      >
        <div className="flex items-center gap-2 font-Montserrat text-xl font-normal">
          Channels
          <img
            src={showChannels ? UpArrow : DownArrow}
            alt="toggle"
            className="h-4 w-4 object-contain"
          />
        </div>
      </div>

      {showChannels && (
        <>
          {/* ----------------------------------------Messages Section------------------------------------------ */}
          <div
            className="grid grid-cols-4 px-4.5 py-6 border-y border-gray-100 cursor-pointer items-center"
            onClick={() => setShowMessages(!showMessages)}
          >
            <div className="flex items-center gap-2 font-Montserrat text-xl font-normal">
              Messages
              <img
                src={showMessages ? UpArrow : DownArrow}
                alt="toggle"
                className="h-4 w-4 object-contain"
              />
            </div>
          </div>

          {showMessages && (
            <>
              <div className="grid grid-cols-4 px-4.5 py-6 border-y border-gray-100 items-center">
                <div className="font-Montserrat text-xl font-normal">
                  SMS/MMS Channel
                </div>

                <div className="relative flex items-center gap-1 cursor-pointer font-Montserrat text-xl font-normal">
                  Segments
                  <abbr className="group relative" title="">
                    <img src={VectorIcon} alt="info" className="h-5 w-5" />
                    <div className="absolute left-1/2 -translate-x-5 bottom-full mb-7 w-72 rounded-md bg-black text-white text-sm p-3 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
                      <p className="font-black">Segment</p>
                      <p className="text-sm">
                        Once your message reaches the maximum limit, we must
                        split up the messages in order to send them.
                      </p>
                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 rotate-45 bg-black"></div>
                    </div>
                  </abbr>
                </div>

                <div className="font-Montserrat text-xl font-normal">1300</div>
                <div className="text-right font-Montserrat text-xl font-normal">
                  $71.50
                </div>
              </div>

              <div className="grid grid-cols-4 px-4.5 py-6 border-y border-gray-100 items-center">
                <div className="font-Montserrat text-xl font-normal">
                  WhatsApp Channel
                </div>
                <div className="font-Montserrat text-xl font-normal">
                  Messages
                </div>
                <div className="font-Montserrat text-xl font-normal">50</div>
                <div className="text-right font-Montserrat text-xl font-normal">
                  $1.50
                </div>
              </div>
            </>
          )}

          {/* --------------------------------------------Email Section------------------------------------------------- */}
          <div
            className="grid grid-cols-4 px-4.5 py-6 border-y border-gray-100 items-center"
            onClick={() => setShowEmail(!showEmail)}
          >
            <div className="flex items-center gap-2 font-Montserrat text-xl font-normal">
              Email
              <img
                src={showEmail ? UpArrow : DownArrow}
                alt="toggle"
                className="h-4 w-4 object-contain"
              />
            </div>
          </div>

          {showEmail && (
            <div className="grid grid-cols-4 px-4.5 py-6 border-y border-gray-100 items-center">
              <div className="font-Montserrat text-xl font-normal">
                Email Channel
              </div>
              <div className="font-Montserrat text-xl font-normal">Email</div>
              <div className="font-Montserrat text-xl font-normal">2000</div>
              <div className="text-right font-Montserrat text-xl font-normal">
                $40.00
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default BillTable;
