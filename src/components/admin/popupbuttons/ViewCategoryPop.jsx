import React, { useState } from "react";
import editIcon from "../../../assets/icons/edit.svg";
import deleteIcon from "../../../assets/icons/delete_red.svg";
import closeIcon from "../../../assets/icons/close.svg";
import EditEmailTemplatePop from "./EditEmailTemplatePop";
import DeleteEmailTemplatePopup from "./DeleteEmailTemplatePopup";

const ViewCategoryPop = ({ categories: initialCategories, onClose }) => {
  const [categories, setCategories] = useState(initialCategories || []);
  const [editingIndex, setEditingIndex] = useState(null);
  const [showPopup, setShowPopup] = useState(false);

  const handleOpenPopup = () => {
    setShowPopup(true);
  };

  const handleClosePopup = () => {
    setShowPopup(false);
  };

  const handleUpdate = (updatedName) => {
    const updated = [...categories];
    updated[editingIndex] = updatedName;
    setCategories(updated);
    setEditingIndex(null);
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
        <div
        
          className="bg-white rounded-lg p-6 laptop:w-[45%] mobile:w-full tablet:w-[60%] overflow-y-scroll relative shadow-xl"
        >
          {/* ---------------------------------------Close Button-------------------------------------- */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-600 hover:text-black"
          >
            <img src={closeIcon} alt="Close" className="w-5 h-5" />
          </button>

          {/* -----------------------------------------Heading(View category) ---------------------------------------*/}
          <h2 className="text-xl font-ml font-Montserrat mb-6">All Category</h2>

          {/* -----------------------------------------------List----------------------------------------- */}
          <div className="divide-y divide-bordercolor">
            {categories.map((cat, index) => (
              <div
                key={index}
                className="flex justify-between items-center py-4"
              >
                <span className="text-lg font-normal font-Montserrat">
                  {cat}
                </span>
                <div className="flex gap-6">
                  <button onClick={() => setEditingIndex(index)}>
                    <img src={editIcon} alt="Edit" className="w-5 h-6" />
                  </button>
                  {editingIndex !== null && (
                    <EditEmailTemplatePop
                      currentName={categories[editingIndex]}
                      onUpdate={handleUpdate}
                      onCancel={() => setEditingIndex(null)}
                    />
                  )}
                  <button onClick={handleOpenPopup}>
                    <img src={deleteIcon} alt="Delete" className="w-5 h-6" />
                  </button>
                  {showPopup && (
                    <DeleteEmailTemplatePopup onClose={handleClosePopup} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default ViewCategoryPop;
