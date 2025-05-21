import React from 'react';
import revoke from '../../../assets/icons/revoke.svg' // adjust the path to your image

const RevokePermission = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/30 bg-opacity-30 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-[550px]">
        <img src={revoke} alt="Revoke Icon" className="mx-auto mb-4" />
        <h2 className="text-lg font-semibold text-center">
          Are you sure you want to revoke all the permission?
        </h2>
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

export default RevokePermission;
