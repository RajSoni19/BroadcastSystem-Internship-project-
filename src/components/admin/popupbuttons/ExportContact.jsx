import React from 'react';
import CrossIcon from '../../../assets/icons/Cross.svg'

// -----------------------------------------------------------------CheckBox Fields-----------------------------------------------------------------------
const fields = [
  "First Name", "Last Name", "Address 1", "Address 2", "Zipcode",
  "City", "State", "Country", "Department Name", "Broadcast List",
  "Category", "SMS No. 1", "SMS No. 2", "SMS Subscribe", "Email",
  "Email Subscribe", "WhatsApp No.", "WhatsApp Subscribe"
];

const ExportContact = ({ onClose }) => {

  return (
    <div className="fixed inset-0 bg-black/30 flex justify-center items-center z-50"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="bg-white laptop:w-[60%] mobile:h-[80%] mobile:overflow-scroll laptop:h-fit laptop:overflow-hidden mobile:w-[80%] rounded-lg p-8 shadow-xl font-Montserrat" >
        <div className="flex justify-between items-start mb-6">
          <h2 className="text-2xl font-semibold">Export Contact Information</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-black text-2xl font-bold">
            <img src={CrossIcon} alt="" />
          </button>
        </div>

        <div className="grid 1450:grid-cols-5 laptop:grid-cols-4 768:grid-cols-3  gap-y-4 gap-x-6 mb-6 text-[clamp(16px,1.5vw,18px)] overflow-x-scroll ">
          <label className="flex items-center space-x-2 col-span-full">
            <input type="checkbox" className="form-checkbox text-blue w-4 h-4" />
            <span className="text-blue font-medium">Contact Data</span>
          </label>
          {fields.map((field, index) => (
            <label key={index} className="flex items-center  space-x-2">
              <input type="checkbox" className="form-checkbox text-blue w-4 h-4" />
              <span>{field}</span>
            </label>
          ))}
        </div>

          <div className='flex justify-between '>
        <p className="text-red text-[clamp(0px,2vw,18px)] mobile:hidden laptop:block font-medium mb-4">
          Note: All fields must be selected to import the same file.
        </p>

        <div className="flex justify-end">
          <button className="bg-blue text-white px-6 py-2 text-[clamp(16px,2vw,18px)] font-bold  rounded-md">Export</button>
        </div>
        </div>
      </div>
    </div>
  );
};

export default ExportContact;