import React from "react";

const CreateList = ({ value, onChange, onCancel }) => {
  
  return (
    // ---------------------------------------------------------Create List Popup-------------------------------------------------------------------
    <div className="">
      <h2 className="text-[clamp(16px,2.1vw,20px)] pb-8 pt-6  font-semibold text-center">
        Add Broadcast List Name
      </h2>
      <div className="px-2">
      <input type="text" className="w-full p-2 border border-bordercolor text-base rounded mb-4 outline-none" placeholder="Broadcast List Name" value={value} 
      onChange={(e) => onChange(e.target.value)} />
      </div>
      <div className="flex justify-center gap-4 text-[clamp(16px,2.1vw,18px)] pt-4">
        <button className="bg-blue text-white font-bold py-2 px-6 rounded hover:bg-blue-700">
          Add
        </button>
        <button className="border border-blue text-blue font-bold py-2 px-6 rounded hover:bg-blue-50 cursor-pointer"
          onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}; 

export default CreateList;