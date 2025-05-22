import React, { useState, useEffect, useRef } from "react";
const EditEmailTemplatePop = ({ currentName, onUpdate, onCancel }) => {
  const [categoryName, setCategoryName] = useState(currentName || "");

  const handleSubmit = () => {
    if (categoryName.trim()) {
      onUpdate(categoryName);
    }
  };
  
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
    <>
      <div className="fixed inset-0 bg-black/15 z-50 flex items-center justify-center">
        {/* -------------------------------------Edit Category------------------------------------------ */}
        <div
          ref={modalRef}
          className="bg-white rounded-lg p-6 w-[30%] h-[25%] shadow-md flex flex-col justify-between"
        >
          <h2 className="text-xl font-ml font-Montserrat mb-4">
            Edit Category
          </h2>
          {/* --------------------------------------------Intput------------------------------------------ */}
          <input
            type="text"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
            className="w-full border border-litegray font-normal text-lg px-4 py-2 font-Montserrat rounded mb-6 outline-none"
          />
          {/* -----------------------------------------Two Buttons------------------------------------------ */}
          <div className="flex justify-center gap-4">
            <button
              onClick={handleSubmit}
              className="bg-tertiary text-lg font-Montserrat font-bold text-white px-7 py-2 rounded"
            >
              Update
            </button>
            <button
              onClick={onCancel}
              className="border border-tertiary text-tertiary font-medium font-Montserrat text-lg px-7 py-2 rounded"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default EditEmailTemplatePop;
