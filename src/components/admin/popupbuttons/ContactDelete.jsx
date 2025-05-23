import React, { useRef, useEffect } from 'react';
import TrashIcon from '../../../assets/icons/Dustbin.svg'

const ContactDelete = ({ onClose, onConfirm }) => {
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
    <div 
      className="fixed inset-0 bg-black/30  flex justify-center items-center z-50 font-Montserrat"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div ref={modalRef} className="bg-white p-8 rounded-lg text-center ">
        <img src={TrashIcon} alt="trash" className="mx-auto mb-4 w-12" />
        <p className="text-lg  mb-6">Are you sure you want to delete selected contacts?</p>
        <div className="flex justify-center space-x-4">
          <button onClick={onConfirm} className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 cursor-pointer">
            Delete
          </button>
          <button onClick={onClose} className="border border-blue-600 text-blue-600 px-6 py-2 rounded hover:bg-blue-50 cursor-pointer">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContactDelete;