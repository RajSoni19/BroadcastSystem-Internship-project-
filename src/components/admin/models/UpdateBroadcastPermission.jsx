import React, { useEffect, useRef } from 'react';

const UpdateBroadcastPermission = ({ onClose }) => {

    {/*---Close  when clicking outside---*/}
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
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <div 
      ref={modalRef}
      className="bg-white rounded-lg shadow-lg w-[40%] h-[75%] p-6 flex flex-col gap-5 overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-2xl font-semibold font-Montserrat">Update Permission</h2>
          
        </div>

        {/* Channel Permission */}
        <div>
          <label className="text-lg font-medium">Channel Permission 
            <span className="text-sm text-red-500 ml-2">(Only for broadcast list)</span>
          </label>
          <p className="text-sm text-tertiary mt-1">Current Channel: <strong>SMS</strong></p>
          <div className="flex gap-6 mt-4">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" />
              Email
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" />
              WhatsApp
            </label>
          </div>
          <hr className="my-4 border-bordercolor" />
        </div>

        {/*-- Broadcast List Permission --*/}
        <div>
          <label className="text-lg font-medium">Broadcast List Permission</label>
          <div className="flex gap-6 mt-3">
            <label className="flex items-center gap-2 text-sm">
              <input type="radio" name="broadcast_permission" defaultChecked />
              View only list name
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="radio" name="broadcast_permission" />
              Show column data
            </label>
          </div>
          <hr className="my-4 border-bordercolor" />
        </div>

        {/*-- Duration --*/}
        <div>
          <label className="text-lg font-medium">Duration</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
            <div>
              <label className="block text-xs mb-1">Start Date</label>
              <input type="datetime-local" className="w-full border border-gray-300 rounded px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs mb-1">End Date</label>
              <input type="datetime-local" className="w-full border border-gray-300 rounded px-3 py-2 text-sm" />
            </div>
          </div>
        </div>

        {/* Buttons */}
         <div className="mt-auto flex justify-end gap-4">
          <button
            onClick={() => {
              
              alert('Permission Updated!');
              onClose();
            }}
            className="px-4 py-2 bg-blue text-white hover:bg-primary-dark rounded text-sm"
          >
            Update
          </button>
         
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white text-blue border-blue border-2 rounded text-sm"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpdateBroadcastPermission;
