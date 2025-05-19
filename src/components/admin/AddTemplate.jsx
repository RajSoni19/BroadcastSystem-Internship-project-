import React from 'react';
import AddWhatsAppTemplate from '../../components/admin/popupbuttons/AddWhatsappTemplate';

const AddTemplate = () => {
  
  const openPopup = () => {
    const popup = document.getElementById('whatsapp-popup');
    if (popup) popup.style.display = 'flex';
  };

  const closePopup = () => {
    const popup = document.getElementById('whatsapp-popup');
    if (popup) popup.style.display = 'none';
  };

  return (
    <div className="relative font-Montserrat ">
      <div className="py-[34px] w-full ">
        <button
          onClick={openPopup}
          className="border bg-blue-600 px-[24px] py-[10px] text-white font-bold text-[16px] rounded-[5px] "
        >
          <span className="text-[18px] leading-none">+</span> Add Template
        </button> 
      </div>

      <div
        id="whatsapp-popup"
        className="fixed inset-0 bg-black bg-opacity-40 hidden items-center justify-center z-50 w-full "
      >
        <div className="bg-white w-full rounded-lg shadow-lg max-w-2xl ">
          <div className="flex justify-between items-center  p-4">
            <h2 className="text-lg font-semibold">Add WhatsApp Template</h2>
            <button
              onClick={closePopup}
              className="text-gray-500 hover:text-gray-800 text-xl font-bold"
            >
            </button>
          </div>

          <div className="p-4" w-full>
            <AddWhatsAppTemplate onClose={closePopup} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddTemplate;


// fixed inset-0 bg-black/50 hidden