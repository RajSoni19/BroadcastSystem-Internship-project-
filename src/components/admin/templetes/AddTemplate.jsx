import React, { useState } from 'react';
import AddWhatsAppTemplate from '../popupbuttons/AddWhatsappTemplate';
import Plusicon from '../../../assets/icons/Plus.svg';


const AddTemplate = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const openPopup = () => {
    setIsPopupOpen(true);
  };

  const closePopup = () => {
    setIsPopupOpen(false);
  };  

  return (
    <>
      <div className="relative w-full font-Montserrat flex flex-col">
        {/* ----------------------------------------------------------------------- Add Template Button --------------------------------------- */}
        <div className="w-full flex mt-5.5 tablet:justify-end">
          <button
            onClick={openPopup}
            className="flex items-center font-bold justify-center gap-2 border cursor-pointer whitespace-nowrap bg-blue px-8 py-3 text-white text-[clamp(16px,2vw,18px)] rounded-[5px] mobile:w-full tablet:w-auto">
            <img src={Plusicon} alt='plus' className="w-4 h-4" />
            Add Template
          </button>
        </div>

        {/* ----------------------------------------------------------------- Add WhatsApp Template Popup-------------------------------------------------- */}
        {isPopupOpen && (
          <div className="fixed inset-0 bg-black/30 flex justify-center items-center z-50"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                onClose();
              }
            }}
          >
            <div className="bg-white rounded-lg shadow-lg w-[959px]">
              <div className="flex justify-between items-center p-4">
                <h2 className="text-2xl font-medium">Add WhatsApp Template</h2>
                <button onClick={closePopup} className="text-grey-font text-xl font-bold">
                </button>
              </div>

              <div className="p-4">
                <AddWhatsAppTemplate onClose={closePopup} />
              </div>
            </div>
          </div>
        )}
      </div>
          
    </>
  );
};

export default AddTemplate;
