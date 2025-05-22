import React, { useState, useEffect, useRef } from "react";
import downarror from "../../../assets/icons/downarrow.svg";
import upload from "../../../assets/icons/upload.svg";
const AddEmailTempletesPopup = ({ onClose = () => {} }) => {
  const [templateName, setTemplateName] = useState("");
  const categories = ["Marketing", "Wellness", "Education"];
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const isAllSelected = selectedCategories.length === categories.length;

  const toggleSelectAll = () => {
    if (isAllSelected) {
      setSelectedCategories([]);
    } else {
      setSelectedCategories(categories);
    }
  };

  const toggleCategory = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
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
      <div className="fixed inset-0 bg-black/20 flex justify-center items-center z-50">
        <div
          ref={modalRef}
          className="bg-white rounded-xl shadow-lg w-[50%] h-[60%] p-6 relative flex flex-col justify-between"
        >
          <h2 className="text-2xl font-medium font-Montserrat mb-4">
            Add Email Template
          </h2>
          

          {/* --------------------------Template Name------------------------------ */}

          <fieldset className="border border-gray-300 rounded px-2 py-1 w-full font-Montserrat">
            <legend className="text-sm font-semibold text-grey-font px-1">
              Template Name
            </legend>
            <input
              type="text"
              className="w-full px-2 py-1 outline-none placeholder-grey-font font-Montserrat font-normal text-base"
              placeholder="Name"
              value={templateName}
              onChange={(e) => setTemplateName(e.target.value)}
            />
          </fieldset>

          {/* -----------------------------------Template Category Dropdown------------------------------------------ */}
          <fieldset className="mb-4 border border-gray-300 p-3 rounded relative">
            <legend className="font-semibold text-sm text-grey-font px-1">
              Template Category
            </legend>

            {/*----------------------------------------------- Dropdown Button--------------------------------------------- */}

            {/* ----------------------------------------Dropdown Content---------------------------------------------- */}
            <div
              onClick={() => setShowDropdown((prev) => !prev)}
              className=" flex justify-between text-grey-font border-grey-font"
            >
              {selectedCategories.length > 0
                ? selectedCategories.join(", ")
                : "Select Category"}
              <img src={downarror} alt="dropdown" className="h-4 w-4" />
            </div>

            {showDropdown && (
              <div className="absolute left-3 right-3 top-full mt-1 bg-white border border-gray-200 rounded shadow z-10 max-h-40 overflow-y-auto">
                {/* -------------------------------------Select All--------------------------------------- */}
                <label className="flex items-center gap-2 px-3 py-2 cursor-pointer text-sm">
                  <input
                    type="checkbox"
                    checked={isAllSelected}
                    onChange={toggleSelectAll}
                  />
                  <span>Select All</span>
                </label>

                {/* ----------------------------------Dotted Line--------------------- */}
                <hr className="border-dotted border-t border-gray-300 mx-3" />

                {/*------------------------------ Individual Categories ---------------------------------*/}
                {categories.map((cat) => (
                  <label
                    key={cat}
                    className="flex items-center gap-2 px-3 py-2 cursor-pointer text-sm"
                  >
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(cat)}
                      onChange={() => toggleCategory(cat)}
                    />
                    <span>{cat}</span>
                  </label>
                ))}
              </div>
            )}
          </fieldset>

          {/* ---------------------------------------------Upload Areas------------------------------------- */}
          <div>
            <div className="grid grid-cols-2 gap-4">
              <p className="font-normal text-lg font-Montserrat">Template</p>
              <p className="font-normal text-lg font-Montserrat">
                Thumbnail Image
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4 ">
              {/* ------------------------------------------Template File Upload------------------------------ */}
              <div className="border-dashed border-2 border-grey-font rounded p-4 flex flex-col items-center justify-center text-center h-[220px]">
                <span className="text-lg font-semibold mb-1 h-[50px] w-[70px]">
                  {" "}
                  <img src={upload} alt="" />
                </span>

                <p className="text-sm text-grey-font">.html</p>
                <p className="text-xl font-ml font-Montserrat text-grey-font">
                  Drag & Drop or{" "}
                  <span className="text-tertiary font-Montserrat font-ml text-xl">
                    Browse
                  </span>
                </p>
              </div>

              {/* -------------------------------------------Thumbnail Image Upload---------------------------------- */}
              <div className="border-dashed border-2 border-grey-font rounded p-4 flex flex-col items-center justify-center text-center">
                <span className="text-lg font-semibold mb-1 h-[50px] w-[70px]">
                  {" "}
                  <img src={upload} alt="" />
                </span>
                <p className="text-sm text-grey-font">.jpg, .png</p>
                <p className="text-xl font-ml text-grey-font">
                  Drag & Drop or{" "}
                  <span className="text-tertiary font-Montserrat font-ml text-xl">
                    Browse
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/*------------------------------------------------ Action Buttons-------------------------------------- */}
          <div className="flex justify-end gap-3">
            <button className="bg-tertiary text-white px-7 py-2 font-Montserrat text-lg font-bold rounded">
              Add Template
            </button>
            <button
              className="bg-white border border-tertiary text-tertiary px-7 py-2 rounded text-lg font-medium"
              onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddEmailTempletesPopup;
