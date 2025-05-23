import React, { useRef, useEffect } from "react";

const CreateList = ({ value, onChange, onCancel }) => {
  const modalRef = useRef(null);
  
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onCancel();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onCancel]);

  return (
    // ---------------------------------------------------------Create List Popup-------------------------------------------------------------------
    <div ref={modalRef} className="p-4 bg-white rounded  font-Montserrat">
      <h2 className="text-[20px] pb-6  font-semibold text-center">
        Add Broadcast List Name
      </h2>
      <input type="text" className="w-full p-2 border border-bordercolor rounded mb-4 outline-none" placeholder="Test-1" value={value} 
      onChange={(e) => onChange(e.target.value)} />
      <div className="flex justify-center gap-4 text-[18px] pt-4">
        <button className="bg-blue text-white  py-2 px-6 rounded hover:bg-blue-700">
          Add
        </button>
        <button className="border border-blue text-blue py-2 px-6 rounded hover:bg-blue-50 cursor-pointer"
          onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}; 

export default CreateList;