import React from 'react';
import revoke from '../../../assets/icons/revoke.svg'
import enable from'../../../assets/icons/enable.svg'

const EnableAdmin = ({ onClose,title }) => {
  return (
    <div className="fixed inset-0 bg-black/30 bg-opacity-30 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-[550px]">
        <img src={enable} alt="Revoke Icon" className="mx-auto mb-4" />
        <h2 className="text-xl font-ml text-center text-black">
          Are you sure you want to enable {title}?
        </h2>
        <div className="flex justify-center gap-3 mt-6">
          <button className="bg-blue text-white px-7 py-1 rounded">
            Enable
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

export default EnableAdmin;
