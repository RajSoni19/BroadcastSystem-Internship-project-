import React, { useState} from "react";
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
  
  return (
    <>
       <div className="fixed inset-0 bg-black/15 bg-opacity-30 flex justify-center items-center z-50 mobile:px-6"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            onClose();
          }
        }}
      >
        {/*--------------------------------------------- Add Category--------------------------------------------- */}
        <div className="bg-white rounded-lg p-6 laptop:w-[35%] laptop:h-[28%] shadow-lg relative flex flex-col justify-between mobile:w-full mobile:h-[30%] tablet:w-[65%]">
          <div className="flex 440:justify-between w-full items-center laptop:gap-0 tablet:mb-0 440:mb-6 mobile:flex-col-reverse mobile:gap-3 440:gap-0 440:flex-row">
            <div className="flex mobile:justify-start w-full">
              <h2 className="text-xl font-ml font-Montserrat whitespace-nowrap">Add Category</h2>
              </div>
            <div className="flex mobile:justify-end w-full">
              <button
              className="bg-tertiary text-white font-Montserrat font-bold text-lg px-4 py-2 rounded-lg 440:w-auto 440:h-auto"
              onClick={() => setShowAllPopup(true)}
            >
              View Category
            </button>
            </div>
           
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
            className="w-full border border-grey-font rounded-lg px-4 py-3  text-base font-Montserrat font-normal text-grey-font"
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
