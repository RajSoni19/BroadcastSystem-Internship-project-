import React, { useState, useEffect, useRef } from "react";
import ViewCategoryPop from "./ViewCategoryPop";

const AddCategoryPop = ({ onClose }) => {
  const [categoryName, setCategoryName] = useState("");
  const [showAllPopup, setShowAllPopup] = useState(false);
  const categories = [
    "Category 1",
    "Category 2",
    "Category 3",
    "Category 4",
    "Category 5",
  ];

  const handleSave = () => {
    onClose();
  };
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
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 bg-opacity-40">
        {/*--------------------------------------------- Add Category--------------------------------------------- */}
        <div
          ref={modalRef}
          className="bg-white rounded-lg p-6 w-[40%] h-[30%] shadow-lg relative flex flex-col justify-between"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-ml font-Montserrat">Add Category</h2>
            <button
              className="bg-tertiary text-white font-Montserrat font-bold text-lg px-4 py-2 rounded-lg"
              onClick={() => setShowAllPopup(true)}
            >
              View Category
            </button>
            {showAllPopup && (
              <ViewCategoryPop
                categories={categories}
                onClose={() => setShowAllPopup(false)}
              />
            )}
          </div>
          {/* -----------------------------------------------text field----------------------------------------------- */}
          <input
            type="text"
            placeholder="Category Name"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
            className="w-full border border-grey-font rounded-lg px-4 py-3 mb-6 text-base font-Montserrat font-normal text-grey-font"
          />
          {/*----------------------------------------- Two Buttons----------------------------------------------------- */}
          <div className="flex justify-center gap-4">
            <button
              onClick={handleSave}
              className="bg-tertiary text-white px-7 py-2 text-lg font-Montserrat font-bold rounded-md"
            >
              Save
            </button>
            <button
              onClick={onClose}
              className="border border-tertiary font-medium font-Montserrat text-blue-600 px-7 py-2 text-lg rounded-md"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddCategoryPop;
