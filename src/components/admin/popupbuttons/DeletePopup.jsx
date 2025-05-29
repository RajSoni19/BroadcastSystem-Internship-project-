import React, { useState } from 'react';
import DustbinIcon from '../../../assets/icons/Dustbin.svg'

const DeletePopup = ({ onCancel, onDelete }) => {
  const [isChecked, setIsChecked] = useState(false);
  const [confirmationText, setConfirmationText] = useState('');
  
  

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
      <div className="bg-white laptop:w-[50%] 1400:w-[40%] mobile:w-[85%] p-6 rounded-lg font-Montserrat">
        <div className="flex flex-col items-center">
          <img src={DustbinIcon} alt="Trash Icon" className="h-20 mb-4" />
          <p className="text-center font-ml text-[clamp(16px,2vw,20px)] mb-2">
            Broadcast lists contains some data and scheduled messages/email.
          </p>
          <div className="flex justify-center w-full mb-4">
            <input
              type="checkbox"
              checked={isChecked}
              onChange={() => setIsChecked(!isChecked)}
              className="pr-2 pt-1 border border-blue"
            />
            <label className="text-[clamp(16px,2vw,18px)] pl-1">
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
                className=" flex align-center border border-bordercolor w-full p-2 rounded outline-none"
              />
              <p className="text-xs text-red mt-1">
                Note: Enter the keyword <span className='font-ml'>"DELETE"</span> to delete the broadcast list
              </p>
            </div>
          )}
          <div className="flex justify-center gap-4 w-full">
            <button onClick={handleDelete}
              disabled={!isChecked || confirmationText !== 'DELETE'}
              className={`px-4 py-2 rounded-lg text-white cursor-pointer text-lg font-bold
                ${isChecked && confirmationText === 'DELETE' ? 'bg-blue hover:bg-blue-500' : 'bg-gray-400 cursor-not'}`}>
              Delete
            </button>
            <button
              onClick={onCancel}
              className="px-4 py-2 border text-lg font-medium border-blue text-blue rounded-lg hover:bg-blue-50"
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