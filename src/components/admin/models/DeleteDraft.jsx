import React from 'react';
import { useRef,useEffect,useState } from 'react';
import deleteicon from "../../../assets/icons/delete_blue.svg";

{/*----------DeleteDraft  for confirming draft deletion------*/}
const DeleteDraft = ({ onClose }) => {
  const modalRef = useRef(null);

  useEffect(() => {
    {/*----------Close  when clicking outside of it------*/}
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
     <div   className="fixed inset-0 bg-black/15 bg-opacity-30 flex justify-center items-center z-50">
      {/*----------content box------*/}
      <div
        ref={modalRef}
        
        className="bg-white rounded-lg shadow-lg p-6 w-[705px] h-[266px] flex flex-col justify-between"
      >
        {/*----------Delete icon------*/}
        <img
          src={deleteicon}
          alt="Delete Draft"
          className="h-[80px] w-[68px] mx-auto"
        />
        {/*----------Confirmation message------*/}
        <p className="text-xl text-center font-Montserrat text-black">
          Are you sure you want to delete selected draft messages?
        </p>
        {/*----------Action buttons------*/}
        <div className="flex justify-center gap-3 mt-6">
          <button al className="bg-tertiary text-white px-7 py-1 rounded font-bold text-lg font-Montserrat">
            Delete
          </button>
          <button
            className="border border-blue text-tertiary px-7 py-1 rounded font-medium text-lg font-Montserrat"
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

export default DeleteDraft; 