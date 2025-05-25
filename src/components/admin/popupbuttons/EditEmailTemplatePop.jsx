import React, { useState } from "react";
const EditEmailTemplatePop = ({ currentName, onUpdate, onCancel }) => {
  const [categoryName, setCategoryName] = useState(currentName || "");

  const handleSubmit = () => {
    if (categoryName.trim()) {
      onUpdate(categoryName);
    }
  };
  
 

  return (
    <>
       <div className="fixed inset-0 bg-black/15 bg-opacity-30 flex justify-center items-center z-50 mobile:px-6"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            onCancel();
          }
        }}
      >
        {/* -------------------------------------Edit Category------------------------------------------ */}
        <div
          
          className="bg-white rounded-lg p-6 laptop:w-[30%] mobile:w-full tablet:w-[50%] h-[25%] shadow-md flex flex-col justify-between"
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
