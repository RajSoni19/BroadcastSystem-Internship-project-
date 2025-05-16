import React, { useState } from 'react';
import UpArrow from '../../../assets/icons/uparrow.png';
import DownArrow from '../../../assets/icons/downarrow.png';
import VectorIcon from '../../../assets/icons/vector.png';

function BillTable() {
  const [showChannels, setShowChannels] = useState(true);
  const [showMessages, setShowMessages] = useState(true);
  const [showEmail, setShowEmail] = useState(true);

  return (
    <div className="rounded-b-lg bg-white text-sm text-black overflow-hidden mt-8 font-Montserrat">
      {/*--------------------------------------- Table Header -----------------------------------------*/}
      <div className="grid grid-cols-4 bg-[#F5F5F5] px-4 py-3 font-semibold border-y border-gray-100 items-center">
        <div>Services</div>
        <div>Units</div>
        <div>Quantity</div>
        <div className="text-right">Cost</div>
      </div>

      {/*--------------------------------------------------- All Services Total----------------------------------------- */}
      <div className="grid grid-cols-4 px-5 py-6 font-bold border-y border-gray-100 items-center">
        <div>All Services Total</div>
        <div></div>
        <div></div>
        <div className="text-right">$123.00</div>
      </div>

      {/*--------------------------------------------- Recurring Charges------------------------------------------------- */}
      <div className="grid grid-cols-4 px-4 py-6 border-y border-gray-100 items-center">
        <div className="flex items-center gap-1">
          Recurring Charges
          <img src={VectorIcon} alt="info" className="h-4 w-4 object-contain" />
        </div>
        <div></div>
        <div></div>
        <div className="text-right">$10.00</div>
      </div>

      {/* ----------------------------------------------Channels Section------------------------------------------------ */}
      <div
        className="grid grid-cols-4 px-4 py-6 border-y border-gray-100 cursor-pointer hover:bg-litegray items-center"
        onClick={() => setShowChannels(!showChannels)}
      >
        <div className="flex items-center gap-2 font-medium">
          Channels
          <img
            src={showChannels ? UpArrow : DownArrow}
            alt="toggle"
            className="h-4 w-4 object-contain"
          />
        </div>
        <div></div>
        <div></div>
        <div></div>
      </div>

      {showChannels && (
        <>
          {/* -----------------------------------------Messages Section----------------------------------------- */}
          <div
            className="grid grid-cols-4 px-4.5 py-6 border-y border-gray-100 cursor-pointer hover:bg-litegray items-center"
            onClick={() => setShowMessages(!showMessages)}
          >
            <div className="flex items-center gap-2 font-medium font-family-Montserrat">
              Messages
              <img
                src={showMessages ? UpArrow : DownArrow}
                alt="toggle"
                className="h-4 w-4 object-contain"
              />
            </div>
            <div></div>
            <div></div>
            <div></div>
          </div>

          {showMessages && (
            <>
              <div className="grid grid-cols-4 px-4.5 py-6 border-y border-gray-100 items-center">
                <div className="flex items-center gap-1">
                  SMS/MMS Channel
                  <img src={VectorIcon} alt="info" className="h-4 w-4" />
                </div>
                <div>Segments</div>
                <div>1300</div>
                <div className="text-right">$71.50</div>
              </div>

              <div className="grid grid-cols-4 px-4.5 py-6 border-y border-gray-100 items-center">
                <div>WhatsApp Channel</div>
                <div>Messages</div>
                <div>50</div>
                <div className="text-right">$1.50</div>
              </div>
            </>
          )}

          {/*----------------------------------------- Email Section----------------------------------------- */}
          <div
            className="grid grid-cols-4 px-4.5 py-6 border-y border-gray-100 cursor-pointer hover:bg-litegray items-center"
            onClick={() => setShowEmail(!showEmail)}
          >
            <div className="flex items-center gap-2 font-medium">
              Email
              <img
                src={showEmail ? UpArrow : DownArrow}
                alt="toggle"
                className="h-4 w-4 object-contain"
              />
            </div>
            <div></div>
            <div></div>
            <div></div>
          </div>

          {showEmail && (
            <div className="grid grid-cols-4 px-4.5 py-6 border-y border-gray-100 items-center">
              <div>Email Channel</div>
              <div>Email</div>
              <div>2000</div>
              <div className="text-right">$40.00</div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default BillTable;