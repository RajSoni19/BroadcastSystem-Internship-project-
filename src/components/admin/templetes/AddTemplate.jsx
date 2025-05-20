import React, { useState } from 'react';
import AddWhatsAppTemplate from '../popupbuttons/AddWhatsappTemplate';
import Plusicon from '../../../assets/icons/Plus.svg';
import AddButton from '../../common/AddButton';

const AddTemplate = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const openPopup = () => {
    setIsPopupOpen(true);
  };

  const closePopup = () => {
    setIsPopupOpen(false);
  };

  return (
    <div className="relative font-Montserrat flex flex-col">
      {/* ------------------------------------------------------------------ Add Template Button ---------------------------------------------------------- */}
      <div className="py-[34px] w-full ">

        {/* <AddButton content="Add Template"  /> */}

        <button
          onClick={openPopup}
          className="flex items-center gap-2 border cursor-pointer  bg-blue-600 px-[24px] py-[10px] text-white text-[16px] rounded-[5px]">
          <img src={Plusicon} alt='plus' className="w-4 h-4" />
          Add Template
        </button>
      </div>

      {/* ----------------------------------------------------------------- Add WhatsApp Template Popup-------------------------------------------------- */}
      {isPopupOpen && (
        <div className="fixed inset-0 bg-black/30 bg-opacity-40 flex items-center justify-center z-50 w-full">
          <div className="bg-white rounded-lg shadow-lg w-[959px]">
            <div className="flex justify-between items-center p-4">
              <h2 className="text-lg font-semibold">Add WhatsApp Template</h2>
              <button onClick={closePopup}
                className="text-gray-500 hover:text-gray-800 text-xl font-bold"
              >

              </button>
            </div>

            <div className="p-4">
              <AddWhatsAppTemplate onClose={closePopup} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddTemplate;
