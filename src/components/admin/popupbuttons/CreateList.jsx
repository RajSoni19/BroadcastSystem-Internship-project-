
import React from "react";

const CreateList = ({ value, onChange, onCancel }) => {
  return (
    // ---------------------------------------------------------Create List Popup-------------------------------------------------------------------
    <div className="p-4 bg-white rounded w-3xl font-Montserrat">
      <h2 className="text-[18px] font-semibold mb-4 text-center">
        Edit Broadcast List Name
      </h2>
      <input type="text" className="w-full p-2 border border-bordercolor rounded mb-4 outline-none" placeholder="Test-1" value={value} onChange={(e) => onChange(e.target.value)} />
      <div className="flex justify-center gap-4">
        <button className="bg-blue text-white  py-2 px-6 rounded hover:bg-blue-700">
          Update
        </button>
        <button className="border border-blue-600 text-blue-600 py-2 px-6 rounded hover:bg-blue-50 cursor-pointer"
          onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
};

export default CreateList;
