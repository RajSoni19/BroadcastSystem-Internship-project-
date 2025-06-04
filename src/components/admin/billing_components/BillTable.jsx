import React, { useState, useRef, useEffect } from "react";
import UpArrow from "../../../assets/icons/uparrow.svg";
import DownArrow from "../../../assets/icons/downarrow.svg";
import VectorIcon from "../../../assets/icons/note.svg"; 
import RecurringChanges from '../models/RecurringCharges';


const BillTable = ({onRecurringClick}) => {
  const [showChannels, setShowChannels] = useState(false);
  const [showMessages, setShowMessages] = useState(false);
  const [showEmail, setShowEmail] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const modalRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>

      {showModal && <RecurringChanges onClose={() => setShowModal(false)} />}
      
      <div className="bg-white text-black font-Montserrat mt-8">
        <div className="w-full overflow-x-auto">
          <div className="min-w-[800px]">
            {/* --------------------------------Header---------------------------------------- */}
            <div className="grid grid-cols-[200px_1fr_1fr_1fr] px-4 py-3 font-semibold border-y border-gray-100 items-center text-[clamp(16px,2.1vw,18px)] bg-white">
              <div className="sticky left-0 pl-6 bg-white z-10 min-w-[220px]">Services</div>
              <div className="text-right">Units</div>
              <div className="text-right">Quantity</div>
              <div className="text-right">Cost</div>
            </div>

            {/* ----------------------------------All Services Total----------------------------------- */}
            <div className="grid grid-cols-[200px_1fr_1fr_1fr] px-4 py-6 font-bold border-y border-gray-100 items-center text-[clamp(18px,2.1vw,20px)]">
              <div className="sticky left-0 pl-6 bg-white z-10 min-w-[220px]">All Services Total</div>
              <div></div>
              <div></div>
              <div className="text-right">$123.00</div>
            </div>

            {/* -------------------------------------Recurring Charges---------------------------------------- */}
            <div
              className="grid grid-cols-[240px_1fr_1fr_1fr] px-4 py-6 border-y border-bordercolor items-center cursor-pointer text-[clamp(18px,2.1vw,20px)]">
              <div className="sticky left-0 pl-6 bg-white z-10 min-w-[220px] whitespace-nowrap flex items-center gap-1">
                Recurring Charge
                <div className="h-5 w-25 mt-0.5" onClick={(e) => { e.stopPropagation(); setShowModal(true); }}>
                  <img src={VectorIcon} alt="info" className="h-5 w-25 object-contain cursor-pointer" />
                </div>
              </div>
              <div></div>
              <div></div>
              <div className="text-right">$10.00</div>
            </div>

            {/* ---------------------------------------------Channels Section--------------------------------------- */}
            <div
              className="grid grid-cols-[200px_1fr_1fr_1fr] px-4 py-6 border-y border-gray-100 items-center cursor-pointer text-[clamp(18px,2.1vw,20px)]"
              onClick={() => setShowChannels(!showChannels)}
            >
              <div className="sticky left-0 pl-6 bg-white z-10 min-w-[220px] flex items-center gap-2">
                Channels
                <img src={showChannels ? UpArrow : DownArrow} alt="toggle" className="h-4 w-4" />
              </div>
            </div>
              
            {showChannels && (
              <>
                {/* ---------------------------------------------Messages -------------------------------------------*/}
                <div
                  className="grid grid-cols-[200px_1fr_1fr_1fr] px-4 py-6 border-y border-gray-100 items-center cursor-pointer text-[clamp(18px,2.1vw,20px)]"
                  onClick={() => setShowMessages(!showMessages)}
                >
                  <div className="sticky left-0 pl-6 bg-white z-10 min-w-[220px] flex items-center gap-2">
                    Messages
                    <img src={showMessages ? UpArrow : DownArrow} alt="toggle" className="h-4 w-4" />
                  </div>
                </div>

                {showMessages && (
                  <>
                    <div className="grid grid-cols-[200px_1fr_1fr_1fr] px-4 py-6 border-y border-gray-100 items-center text-[clamp(18px,2.1vw,20px)]">
                      <div className="sticky left-0 pl-6 bg-white z-10 min-w-[220px]">SMS/MMS Channel</div>
                      <div className="flex justify-end items-center gap-1">
                        <span>Segments</span>
                        <abbr className="group relative" title="">
                          <img src={VectorIcon} alt="info" className="h-5 w-5" />
                          {/* ----------------------------------------------Tool tip---------------------------- */}
                          <div className="absolute left-1/2 -translate-x-6 bottom-full mb-7 w-72 rounded-md bg-black text-white text-sm p-3 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
                            <p className="font-black">Segment</p>
                            <p>
                              Once your message reaches the maximum limit, we must split up the
                              messages in order to send them.
                            </p>
                            <div className="absolute bottom-0 left-1/2 -translate-x-30 translate-y-1/2 w-2 h-2 rotate-45 bg-black"></div>
                          </div>
                        </abbr>
                      </div>
                      <div className="text-right">1300</div>
                      <div className="text-right">$71.50</div>
                    </div>

                    <div className="grid grid-cols-[200px_1fr_1fr_1fr] px-4 py-6 border-y border-gray-100 items-center text-[clamp(18px,2.1vw,20px)]">
                      <div className="sticky left-0 pl-6 bg-white z-10 min-w-[220px] whitespace-nowrap">WhatsApp Channel</div>
                      <div className="text-right">Messages</div>
                      <div className="text-right">50</div>
                      <div className="text-right">$1.50</div>
                    </div>
                  </>
                )}

                {/* --------------------------------------Email-------------------------------------------*/}
                <div
                  className="grid grid-cols-[200px_1fr_1fr_1fr] px-4 py-6 border-y border-gray-100 items-center cursor-pointer text-[clamp(18px,2.1vw,20px)]"
                  onClick={() => setShowEmail(!showEmail)}
                >
                  <div className="sticky left-0 pl-6 bg-white z-10 min-w-[200px] flex items-center gap-2">
                    Email
                    <img src={showEmail ? UpArrow : DownArrow} alt="toggle" className="h-4 w-4" />
                  </div>
                </div>

                {showEmail && (
                  <div className="grid grid-cols-[200px_1fr_1fr_1fr] px-4 py-6 border-y border-gray-100 items-center text-[clamp(18px,2.1vw,20px)]">
                    <div className="sticky left-0 pl-6 bg-white z-10 min-w-[220px]">Email Channel</div>
                    <div className="text-right">Email</div>
                    <div className="text-right">2000</div>
                    <div className="text-right">$40.00</div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default BillTable;