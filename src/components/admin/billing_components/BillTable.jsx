import React, { useState, useRef, useEffect } from "react";
import UpArrow from "../../../assets/icons/uparrow.svg";
import DownArrow from "../../../assets/icons/downarrow.svg";
import VectorIcon from "../../../assets/icons/note.svg";
import BillingOverviewPopup from "../popupbuttons/BillingOverviewPopup";

const BillTable = () => {
  const [showChannels, setShowChannels] = useState(false);
  const [showMessages, setShowMessages] = useState(false);
  const [showEmail, setShowEmail] = useState(false);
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
    <>
    {showModal && (
        <BillingOverviewPopup onClose={() => setShowModal(false)} />)}
    <div className="laptop:rounded-b-lg bg-white text-sm text-black overflow-hidden mt-8 font-Montserrat">
      {/* ----------------------------------------------------Table Header---------------------------------------- */}
      <div className="grid grid-cols-4 bg-white px-4 py-3 font-semibold border-y border-gray-100 items-center text-[clamp(16px,2.1vw,18px)]">
        <div className="font-Montserrat font-medium">Services</div>
        <div className="font-Montserrat font-medium text-right">Units</div>
        <div className="font-Montserrat font-medium text-right">Quantity</div>
        <div className="text-right font-Montserrat font-medium">Cost</div>
      </div>

      {/* ---------------------------------------All Services Total------------------------------------------- */}
      <div className="flex px-5 py-6 font-bold border-y border-gray-100 items-center w-full justify-between">
        <div className="font-Montserrat text-[clamp(18px,2.1vw,20px)] font-semibold">
          All Services Total
        </div>
        <div className="text-right font-Montserrat text-[clamp(18px,2.1vw,20px)] font-semibold">
          $123.00
        </div>
      </div>

      {/* -------------------------------Recurring Charges---------------------------------------- */}
      <div
        className="flex justify-between px-4 py-6 border-y border-gray-100 items-center cursor-pointer"
        onClick={() => setShowModal(true)}
      >
        <div className="flex items-center gap-1 font-Montserrat text-[clamp(18px,2.1vw,20px)] font-normal">
          Recurring Charges
          <img src={VectorIcon} alt="info" className="h-5 w-5 object-contain" />
        </div>

        <div className="text-right font-Montserrat text-[clamp(18px,2.1vw,20px)] font-normal">
          $10.00
        </div>
      </div>

      {/* -----------------------------------------------Modal --------------------------------------------*/}
     

      {/* --------------------------------------------Channels Section------------------------------------------- */}
      <div
        className="grid grid-cols-4 px-4 py-6 border-y border-gray-100 items-center"
        onClick={() => setShowChannels(!showChannels)}
      >
        <div className="flex items-center gap-2 font-Montserrat text-[clamp(18px,2.1vw,20px)] font-medium">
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
            <div className="flex items-center gap-2 font-Montserrat text-[clamp(18px,2.1vw,20px)] font-medium">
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
                <div className="font-Montserrat text-[clamp(18px,2.1vw,20px)] font-normal">
                  SMS/MMS Channel
                </div>

                <div className="flex justify-end w-full">
                  <div className="relative flex items-center gap-1 cursor-pointer font-Montserrat text-[clamp(18px,2.1vw,20px)] font-normal">
                    <p>Segments</p>
                    <abbr className="group relative" title="">
                      <img src={VectorIcon} alt="info" className="h-5 w-5" />
                      <div className="absolute left-1/2 -translate-x-6 bottom-full mb-7 w-72 rounded-md bg-black text-white text-sm p-3 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
                        <p className="font-black">Segment</p>
                        <p className="text-sm">
                          Once your message reaches the maximum limit, we must
                          split up the messages in order to send them.
                        </p>
                        <div className="absolute bottom-0 left-1/2 -translate-x-30 translate-y-1/2 w-2 h-2 rotate-45 bg-black"></div>
                      </div>
                    </abbr>
                  </div>
                </div>

                <div className="font-Montserrat text-[clamp(18px,2.1vw,20px)] font-normal text-right">
                  1300
                </div>
                <div className="text-right font-Montserrat text-[clamp(18px,2.1vw,20px)] font-normal">
                  $71.50
                </div>
              </div>

              <div className="grid grid-cols-4 px-4.5 py-6 border-y border-gray-100 items-center">
                <div className="font-Montserrat text-[clamp(18px,2.1vw,20px)] font-normal">
                  WhatsApp Channel
                </div>
                <div className="font-Montserrat text-[clamp(18px,2.1vw,20px)] font-normal text-right">
                  Messages
                </div>
                <div className="font-Montserrat text-[clamp(18px,2.1vw,20px)] font-normal text-right">
                  50
                </div>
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
            <div className="flex items-center gap-2 font-Montserrat text-[clamp(18px,2.1vw,20px)] font-medium">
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
              <div className="font-Montserrat text-[clamp(18px,2.1vw,20px)] font-normal">
                Email Channel
              </div>
              <div className="font-Montserrat text-[clamp(18px,2.1vw,20px)] font-normal text-right">
                Email
              </div>
              <div className="font-Montserrat text-[clamp(18px,2.1vw,20px)] font-normal text-right">
                2000
              </div>
              <div className="text-right font-Montserrat text-[clamp(18px,2.1vw,20px)] font-normal">
                $40.00
              </div>
            </div>
          )}
        </>
      )}
    </div>
    </>
  );
};

export default BillTable;


