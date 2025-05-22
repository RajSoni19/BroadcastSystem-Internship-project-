import revoke from '../../../assets/icons/revoke.svg'
import React, { useEffect, useRef } from 'react';

{/*---RevokePermission ---*/}
const RevokePermission = ({ onClose }) => {

  const modalRef = useRef(null);
  useEffect(() => {
    //{/*---Close  when clicking outside---*/}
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
    //{/*---overlay---*/}
    <div className="fixed inset-0 bg-black/30 bg-opacity-30 flex justify-center items-center z-50">
      {/*---content box---*/}
      <div 
        ref={modalRef}
        className="bg-white rounded-lg shadow-lg p-6 w-[550px]">
        {/*---Revoke icon---*/}
        <img src={revoke} alt="Revoke Icon" className="mx-auto mb-4" />
        {/*---Confirmation message---*/}
        <h2 className="text-lg font-semibold text-center">
          Are you sure you want to revoke all the permission?
        </h2>
        {/*---Action buttons---*/}
        <div className="flex justify-center gap-3 mt-6">
          <button className="bg-blue text-white px-7 py-1 rounded">
            Revoke
          </button>
          <button
            className="border border-blue text-blue px-7 py-1 rounded"
            onClick={onClose}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

{/*---Export RevokePermission modal---*/}
export default RevokePermission;
