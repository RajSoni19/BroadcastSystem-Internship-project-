import React, { useState } from 'react';
import UpArrow from '../../../assets/icons/uparrow.png';
import DownArrow from '../../../assets/icons/downarrow.png';
import vector from '../../../assets/icons/vector.png';

function BillTable() {
  const [showChannels, setShowChannels] = useState(true);
  const [showMessages, setShowMessages] = useState(true);
  const [showEmail, setShowEmail] = useState(true);

  return (
    <div className="border rounded-lg bg-white text-sm text-gray-800 overflow-hidden">
      {/* Header */}
      <div className="grid grid-cols-4 bg-gray-100 p-4 font-semibold border-b">
        <div>Services</div>
        <div>Units</div>
        <div>Quantity</div>
        <div className="text-right">Cost</div>
      </div>

      {/* All Services Total */}
      <div className="grid grid-cols-4 p-4 font-bold border-b">
        <div>All Services Total</div>
        <div></div>
        <div></div>
        <div className="text-right">$123.00</div>
      </div>

      {/* Recurring Charges */}
      <div className="grid grid-cols-4 p-4 border-b">
        <div className="flex items-center gap-1">
          Recurring Charges
          <img
            src={vector}
            alt="info"
            className="h-4 w-4 object-contain text-blue-500"
          />
        </div>
        <div></div>
        <div></div>
        <div className="text-right">$10.00</div>
      </div>

      {/* Channels */}
      <div
        className="flex justify-between items-center p-4 border-b cursor-pointer hover:bg-gray-50"
        onClick={() => setShowChannels(!showChannels)}
      >
        <span className="font-medium">Channels</span>
        <img
          src={showChannels ? UpArrow : DownArrow}
          alt="toggle"
          className="h-4 w-4 object-contain"
        />
      </div>

      {/* Nested: Messages and Email */}
      {showChannels && (
        <>
          {/* Messages */}
          <div
            className="flex justify-between items-center px-8 py-3 border-b cursor-pointer hover:bg-gray-50"
            onClick={() => setShowMessages(!showMessages)}
          >
            <span className="font-medium">Messages</span>
            <img
              src={showMessages ? UpArrow : DownArrow}
              alt="toggle"
              className="h-4 w-4 object-contain"
            />
          </div>

          {showMessages && (
            <>
              {/* SMS/MMS Channel */}
              <div className="grid grid-cols-4 px-12 py-3 border-b">
                <div className="flex items-center gap-1">
                  SMS/MMS Channel
                  <img
                    src={vector}
                    alt="info"
                    className="h-4 w-4 object-contain"
                  />
                </div>
                <div>Segments</div>
                <div>1300</div>
                <div className="text-right">$71.50</div>
              </div>

              {/* WhatsApp Channel */}
              <div className="grid grid-cols-4 px-12 py-3 border-b">
                <div>WhatsApp Channel</div>
                <div>Messages</div>
                <div>50</div>
                <div className="text-right">$1.50</div>
              </div>
            </>
          )}

          {/* Email */}
          <div
            className="flex justify-between items-center px-8 py-3 border-b cursor-pointer hover:bg-gray-50"
            onClick={() => setShowEmail(!showEmail)}
          >
            <span className="font-medium">Email</span>
            <img
              src={showEmail ? UpArrow : DownArrow}
              alt="toggle"
              className="h-4 w-4 object-contain"
            />
          </div>

          {showEmail && (
            <div className="grid grid-cols-4 px-12 py-3 border-b">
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
