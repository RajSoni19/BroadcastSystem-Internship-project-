// import React, { useState, useRef, useEffect } from "react";
// import UpArrow from "../../../assets/icons/uparrow.png";
// import DownArrow from "../../../assets/icons/downarrow.png";
// import VectorIcon from "../../../assets/icons/vector.png";



// function BillTable() {
//   const [showChannels, setShowChannels] = useState(true);
//   const [showMessages, setShowMessages] = useState(true);
//   const [showEmail, setShowEmail] = useState(true);

//   function RecurringCharges() {
//   const [showModal, setShowModal] = useState(false);
//   const modalRef = useRef(null);

//   // Close modal on outside click
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (modalRef.current && !modalRef.current.contains(event.target)) {
//         setShowModal(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, []);
//   }
//   return (
//     <div className="rounded-b-lg bg-white text-sm text-black overflow-hidden mt-8 font-Montserrat">
//       {/*--------------------------------------- Table Header -----------------------------------------*/}
//       <div className="grid grid-cols-4 bg-[#F5F5F5] px-4 py-3 font-semibold border-y border-gray-100 items-center">
//         <div>Services</div>
//         <div>Units</div>
//         <div>Quantity</div>
//         <div className="text-right">Cost</div>
//       </div>

//       {/*--------------------------------------------------- All Services Total----------------------------------------- */}
//       <div className="grid grid-cols-4 px-5 py-6 font-bold border-y border-gray-100 items-center">
//         <div>All Services Total</div>
//         <div></div>
//         <div></div>
//         <div className="text-right">$123.00</div>
//       </div>

//       {/*--------------------------------------------- Recurring Charges------------------------------------------------- */}
//       {/* <div className="grid grid-cols-4 px-4 py-6 border-y border-gray-100 items-center">
//         <div className="flex items-center gap-1">
//           Recurring Charges
//           <img src={VectorIcon} alt="info" className="h-4 w-4 object-contain" />
//         </div>
//         <div></div>
//         <div></div>
//         <div className="text-right">$10.00</div>
//       </div> */}

//        <div
//         className="grid grid-cols-4 px-4 py-6 border-y border-gray-100 items-center cursor-pointer"
//         onClick={() => setShowModal(true)}
//       >
//         <div className="flex items-center gap-1">
//           Recurring Charges
//           <img src={VectorIcon} alt="info" className="h-4 w-4 object-contain" />
//         </div>
//         <div></div>
//         <div></div>
//         <div className="text-right">$10.00</div>
//       </div>

//       {/* Modal */}
//       {showModal && (
//         <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex justify-center items-center">
//           <div
//             ref={modalRef}
//             className="bg-white rounded-lg p-6 max-w-md w-full shadow-lg"
//           >
//             <h2 className="text-xl font-semibold mb-4">Recurring Charges</h2>
//             <p className="mb-4">
//               We will be charging a sum of{" "}
//               <span className="text-blue-600 font-medium">$10.00 every month</span>{" "}
//               which is mandatory. The following services will be provided in this.
//             </p>
//             <ul className="list-disc list-inside space-y-1 mb-6">
//               <li>Setting up of the user’s account.</li>
//               <li>Providing a dedicated number for messaging.</li>
//               <li>Service charge for setting up the WhatsApp number.</li>
//               <li>Account maintenance.</li>
//             </ul>
//             <button
//               onClick={() => setShowModal(false)}
//               className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}

//       {/* ----------------------------------------------Channels Section------------------------------------------------ */}
//       <div
//         className="grid grid-cols-4 px-4 py-6 border-y border-gray-100 cursor-pointer hover:bg-litegray items-center"
//         onClick={() => setShowChannels(!showChannels)}
//       >
//         <div className="flex items-center gap-2 font-medium">
//           Channels
//           <img
//             src={showChannels ? UpArrow : DownArrow}
//             alt="toggle"
//             className="h-4 w-4 object-contain"
//           />
//         </div>
//         <div></div>
//         <div></div>
//         <div></div>
//       </div>

//       {showChannels && (
//         <>
//           {/* -----------------------------------------Messages Section----------------------------------------- */}
//           <div
//             className="grid grid-cols-4 px-4.5 py-6 border-y border-gray-100 cursor-pointer hover:bg-litegray items-center"
//             onClick={() => setShowMessages(!showMessages)}
//           >
//             <div className="flex items-center gap-2 font-medium font-family-Montserrat">
//               Messages
//               <img
//                 src={showMessages ? UpArrow : DownArrow}
//                 alt="toggle"
//                 className="h-4 w-4 object-contain"
//               />
//             </div>
//             <div></div>
//             <div></div>
//             <div></div>
//           </div>

//           {showMessages && (
//             <>
//               <div className="grid grid-cols-4 px-4.5 py-6 border-y border-gray-100 items-center">
//                 <div>SMS/MMS Channel</div>
//                 {/* <div className="flex items-center gap-1">Segments
//                   <img src={VectorIcon} alt="info" className="h-4 w-4" />
//                 </div> */}

//                 <div className="relative group flex items-center gap-1 cursor-pointer">
//                   Segments
//                   <img src={VectorIcon} alt="info" className="h-4 w-4" />
//                   {/* --------------------------------Tooltip above---------------------------------- */}
//                   <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-60 rounded-md bg-[#13101F] text-white text-sm p-3 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
//                     <p className="font-black">Segment</p>
//                     <p className="text-sm">
//                       Once your message reaches the maximum limit, we must split
//                       up the messages in order to send them.
//                     </p>

//                     {/* -----------------------------------Tooltip arrow-------------------------------------- */}
//                     <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 rotate-45 bg-[#13101F]"></div>
//                   </div>
//                 </div>

//                 <div>1300</div>
//                 <div className="text-right">$71.50</div>
//               </div>

//               <div className="grid grid-cols-4 px-4.5 py-6 border-y border-gray-100 items-center">
//                 <div>WhatsApp Channel</div>
//                 <div>Messages</div>
//                 <div>50</div>
//                 <div className="text-right">$1.50</div>
//               </div>
//             </>
//           )}

//           {/*----------------------------------------- Email Section----------------------------------------- */}
//           <div
//             className="grid grid-cols-4 px-4.5 py-6 border-y border-gray-100 cursor-pointer hover:bg-litegray items-center"
//             onClick={() => setShowEmail(!showEmail)}
//           >
//             <div className="flex items-center gap-2 font-medium">
//               Email
//               <img
//                 src={showEmail ? UpArrow : DownArrow}
//                 alt="toggle"
//                 className="h-4 w-4 object-contain"
//               />
//             </div>
//             <div></div>
//             <div></div>
//             <div></div>
//           </div>

//           {showEmail && (
//             <div className="grid grid-cols-4 px-4.5 py-6 border-y border-gray-100 items-center">
//               <div>Email Channel</div>
//               <div>Email</div>
//               <div>2000</div>
//               <div className="text-right">$40.00</div>
//             </div>
//           )}
//         </>
//       )}
//     </div>
//   );
// }

// export default BillTable;







import React, { useState, useRef, useEffect } from "react";
import UpArrow from "../../../assets/icons/uparrow.png";
import DownArrow from "../../../assets/icons/downarrow.png";
import VectorIcon from "../../../assets/icons/vector.png";

function BillTable() {
  const [showChannels, setShowChannels] = useState(true);
  const [showMessages, setShowMessages] = useState(true);
  const [showEmail, setShowEmail] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const modalRef = useRef(null);

  // Close modal on outside click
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
      {/* Table Header */}
      <div className="grid grid-cols-4 bg-[#F5F5F5] px-4 py-3 font-semibold border-y border-gray-100 items-center">
        <div>Services</div>
        <div>Units</div>
        <div>Quantity</div>
        <div className="text-right">Cost</div>
      </div>

      {/* All Services Total */}
      <div className="grid grid-cols-4 px-5 py-6 font-bold border-y border-gray-100 items-center">
        <div>All Services Total</div>
        <div></div>
        <div></div>
        <div className="text-right">$123.00</div>
      </div>

      {/* Recurring Charges */}
      <div
        className="grid grid-cols-4 px-4 py-6 border-y border-gray-100 items-center cursor-pointer"
        onClick={() => setShowModal(true)}
      >
        <div className="flex items-center gap-1">
          Recurring Charges
          <img src={VectorIcon} alt="info" className="h-4 w-4 object-contain" />
        </div>
        <div></div>
        <div></div>
        <div className="text-right">$10.00</div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/30 bg-opacity-50 flex justify-center items-center">
          <div
            ref={modalRef}
            className="bg-white rounded-lg p-6 max-w-md w-full shadow-lg"
          >
            <h2 className="text-xl font-semibold mb-4">Recurring Charges</h2>
            <p className="mb-4">
              We will be charging a sum of{" "}
              <span className="text-blue-600 font-medium">$10.00 every month</span>{" "}
              which is mandatory. The following services will be provided in this.
            </p>
            <ul className="list-disc list-inside space-y-1 mb-6 pl-2">
              <li>Setting up of the user’s account.</li>
              <li>Providing a dedicated number for messaging.</li>
              <li>Service charge for setting up the WhatsApp number.</li>
              <li>Account maintenance.</li>
            </ul>
            <div className=" w-full font-Montserrat flex justify-center"><button
              onClick={() => setShowModal(false)}
              className="bg-blue text-white px-6 py-2 rounded"
            >
              Close
            </button></div>
          </div>
        </div>
      )}

      {/* Channels Section */}
      <div
        className="grid grid-cols-4 px-4 py-6 border-y border-gray-100 items-center"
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
          {/* Messages Section */}
          <div
            className="grid grid-cols-4 px-4.5 py-6 border-y border-gray-100 cursor-pointer items-center"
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
                <div>SMS/MMS Channel</div>
                <div className="relative group flex items-center gap-1 cursor-pointer">
                  Segments
                  <img src={VectorIcon} alt="info" className="h-4 w-4" />
                  <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-60 rounded-md bg-black text-white text-sm p-3 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
                    <p className="font-black">Segment</p>
                    <p className="text-sm">
                      Once your message reaches the maximum limit, we must split
                      up the messages in order to send them.
                    </p>
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 rotate-45 bg-[#13101F]"></div>
                  </div>
                </div>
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

          {/* Email Section */}
          <div
            className="grid grid-cols-4 px-4.5 py-6 border-y border-gray-100 items-center"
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
