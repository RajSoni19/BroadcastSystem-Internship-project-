import React, { useState, useRef, useEffect } from 'react';
import DustbinIcon from '../../../assets/icons/Dustbin.svg'

const DeletePopup = ({ onCancel, onDelete }) => {
  const [isChecked, setIsChecked] = useState(false);
  const [confirmationText, setConfirmationText] = useState('');
  const modalRef = useRef(null);
  
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onCancel();
      }
    };
    
    // Add a small delay to ensure the modal is fully rendered
    const timer = setTimeout(() => {
      document.addEventListener("mousedown", handleClickOutside);
    }, 100);
    
    return () => {
      clearTimeout(timer);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onCancel]);

  const handleDelete = () => {
    if (isChecked && confirmationText === 'DELETE') {
      onDelete();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 font-Montserrat"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onCancel();
        }
      }}
    >
      <div ref={modalRef} className="bg-white w-[35%] p-6 rounded-lg font-Montserrat">
        <div className="flex flex-col items-center">
          <img src={DustbinIcon} alt="Trash Icon" className="h-20 mb-4" />
          <p className="text-center font-ml text-xl mb-2">
            Broadcast lists contains some data and scheduled messages/email.
          </p>
          <div className="flex justify-center w-full mb-4">
            <input
              type="checkbox"
              checked={isChecked}
              onChange={() => setIsChecked(!isChecked)}
              className="pr-2 pt-1 border border-blue"
            />
            <label className="text-lg pl-1">
             Are you sure you want to delete selected broadcast lists?
            </label>
          </div>
          {isChecked && (
            <div className="w-full mb-4">
              <input
                type="text"
                placeholder="Keyword"
                value={confirmationText}
                onChange={(e) => setConfirmationText(e.target.value)}
                className="w-full border border-gray-300 p-2 rounded outline-none"
              />
              <p className="text-xs text-red-600 mt-1">
                Note: Enter the keyword <strong>"DELETE"</strong> to delete the broadcast list
              </p>
            </div>
          )}
          <div className="flex justify-end gap-4 w-full">
            <button onClick={handleDelete}
              disabled={!isChecked || confirmationText !== 'DELETE'}
              className={`px-4 py-2 rounded-lg text-white cursor-pointer
                ${isChecked && confirmationText === 'DELETE' ? 'bg-blue hover:bg-blue-500' : 'bg-gray-400 cursor-not'}`}>
              Delete
            </button>
            <button
              onClick={onCancel}
              className="px-4 py-2 border border-blue text-blue rounded-lg hover:bg-blue-50"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeletePopup;