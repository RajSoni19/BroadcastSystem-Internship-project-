import React from 'react';
import TrashIcon from '../../../assets/icons/Dustbin.svg'

const ContactDelete = ({ onClose, onConfirm }) => {
  
  


  return (
    <div className="fixed inset-0 bg-black/15 bg-opacity-30 flex justify-center items-center z-50"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            onClose();
          }
        }}
      >
      <div className="bg-white laptop:w-[40%] mobile:w-[70%] p-8 rounded-lg text-center ">
        <img src={TrashIcon} alt="trash" className="mx-auto mb-4 w-18" />
        <p className="text-xl font-semibold  mb-6">Are you sure you want to delete selected contacts?</p>
        <div className="flex text-lg 428:flex-row justify-center mobile:flex-col gap-4">
          <button onClick={onConfirm} className="bg-blue text-white font-bold px-6 py-2 rounded cursor-pointer">
            Delete
          </button>
          <button onClick={onClose} className="border border-blue text-blue px-6 py-2 rounded font-medium hover:bg-blue-50 cursor-pointer">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContactDelete;