import React from 'react'
import { useState } from 'react';

// EditDraftName modal for editing and saving draft name
const EditDraftName = ({ onClose, onSave }) => {
  const [draftName, setDraftName] = useState('');
  return (
    //  overlay
    <div className="fixed inset-0 bg-black/30  bg-opacity-30 flex justify-center items-center z-50"
     onClick={(e) => {
          if (e.target === e.currentTarget) {
            onClose();
          }
        }}
    >
      {/*  content box */}
      <div className="bg-white rounded-lg shadow-lg p-6 w-[500px]">
        {/*  title */}
        <h2 className="text-lg font-semibold mb-4 text-center">
          Please enter draft name for this Email
        </h2>
        {/* Draft name input */}
        <input
          type="text"
          placeholder="Draft Name"
          value={draftName}
          onChange={(e) => setDraftName(e.target.value)}
          className="w-full border border-black rounded px-3 py-2 mb-4"
        />
        {/* Action buttons */}
        <div className="flex justify-center gap-3 mt-3">
          <button
            onClick={() => onSave(draftName)}
            className="bg-blue text-white px-7 py-1 rounded"
          >
            Update
          </button>
          <button
            onClick={onClose}
            className="border border-blue text-blue px-7 py-1 rounded"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}

// Export EditDraftName modal
export default EditDraftName
