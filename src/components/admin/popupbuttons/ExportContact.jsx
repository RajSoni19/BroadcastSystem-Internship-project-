import React, { useRef, useEffect } from 'react';
import CrossIcon from '../../../assets/icons/Cross.svg'

// -----------------------------------------------------------------CheckBox Fields-----------------------------------------------------------------------
const fields = [
  "First Name", "Last Name", "Address 1", "Address 2", "Zipcode",
  "City", "State", "Country", "Department Name", "Broadcast List",
  "Category", "SMS No. 1", "SMS No. 2", "SMS Subscribe", "Email",
  "Email Subscribe", "WhatsApp No.", "WhatsApp Subscribe"
];

const ExportContact = ({ onClose }) => {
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
    <div className="fixed inset-0 bg-black/30 flex justify-center items-center z-50 font-Montserrat">
      <div ref={modalRef} className="bg-white w rounded-lg p-8 shadow-xl font-Montserrat" >
        <div className="flex justify-between items-start mb-6">
          <h2 className="text-2xl font-semibold">Export Contact Information</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-black text-2xl font-bold">
            <img src={CrossIcon} alt="" />
          </button>
        </div>

        <div className="grid grid-cols-5 gap-y-4 gap-x-6 mb-4">
          <label className="flex items-center space-x-2 col-span-4">
            <input type="checkbox" className="form-checkbox text-blue-600 w-4 h-4" />
            <span className="text-blue-600 font-medium">Contact Data</span>
          </label>
          <div></div>
          {fields.map((field, index) => (
            <label key={index} className="flex items-center space-x-2">
              <input type="checkbox" className="form-checkbox text-blue-600 w-4 h-4" />
              <span>{field}</span>
            </label>
          ))}
        </div>

        <p className="text-red-600 text-sm mb-4">
          Note: All fields must be selected to import the same file.
        </p>

        <div className="flex justify-end">
          <button className="bg-blue-600 text-white px-6 py-2 rounded-md">Export</button>
        </div>
      </div>
    </div>
  );
};

export default ExportContact;