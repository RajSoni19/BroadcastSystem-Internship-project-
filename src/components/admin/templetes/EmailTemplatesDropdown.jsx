import React, { useState } from 'react';
import down from '../../../assets/icons/downarrow.svg';

const EmailTemplatesDropdown = ({ label = 'Broadcast List', options = ['WhatsApp Template', 'Health First', 'Zen Life'], defaultSelected }) => {
    //--------------------------------- State for selected option -------------------------------------//
  const [selected, setSelected] = useState(defaultSelected || options[0]);

  //------------------------- State to control dropdown visibility -------------------------------//
  const [isOpen, setIsOpen] = useState(false);

  return (
     <div className="relative w-[100%]  mt-6  text-base font-normal font-Montserrat">
      {/* ------------------------------- Floating label ----------------------------------- */}
      <label className="absolute -top-2 left-3 bg-white px-1 text-xs font-normal text-black z-10 font-Montserrat">
        {label}
      </label>

      {/*------------------------------- Dropdown box------------------------------------ */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="border border-litegray rounded-md px-4 py-3 cursor-pointer flex justify-between items-center bg-white "
      >
        <span>{selected}</span>
        <span className="text-grey"><img src={down} alt=""/></span>
      </div>

      {/* ----------------------------------Dropdown options------------------------------------- */}
      {isOpen && (
        <ul className="absolute z-20 w-full bg-white border border-gray-300 rounded-md mt-1 shadow-md">
          {options.map((option) => (
            <li
              key={option}
              onClick={() => {
                setSelected(option);
                setIsOpen(false);
              }}
              className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default EmailTemplatesDropdown

