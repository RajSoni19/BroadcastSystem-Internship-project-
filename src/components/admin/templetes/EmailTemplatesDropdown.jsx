import React, { useState } from 'react';
import { UNSAFE_getPatchRoutesOnNavigationFunction, useNavigate } from 'react-router-dom';
import down from '../../../assets/icons/downarrow.svg';

const EmailTemplatesDropdown = ({
  label = 'Broadcast List',
  options = ['WhatsApp Template', 'Email Template'],
  defaultSelected,
}) => {
  const navigate = useNavigate();

  const [selected, setSelected] = useState(defaultSelected || options[0]);
  const [isOpen, setIsOpen] = useState(false);

  
  const handleOptionClick = (option) => {
    setSelected(option);
    setIsOpen(false);

    if (option === 'WhatsApp Template') {
      navigate('/admin/templates');
    } 
     if (option === 'Email Template') {
      navigate('/admin/templates-email');
    }
   
    if(option === 'Broadcast Permission'){
    navigate('/admin/manage_userbroadcast');
    }

    if(option === 'Channel Permission'){
      navigate('/admin/manage-channelpermit');
    }

  };

  return (
    <div className="relative w-full mt-6 text-base font-normal font-Montserrat">
      <label className="absolute -top-2 left-3 bg-white px-1 text-xs font-normal text-black z-10 font-Montserrat">
        {label}
      </label>

      <div
        onClick={() => setIsOpen(!isOpen)}
        className="border border-litegray rounded-md px-4 py-3 cursor-pointer flex justify-between items-center bg-white"
      >
        <span>{selected}</span>
        <span className="text-grey">
          <img src={down} alt="down arrow" />
        </span>
      </div>      {isOpen && (
        <ul className="absolute z-20 w-full bg-white border border-gray-300 rounded-md mt-1 shadow-md">
          {options.map((option) => (
            <li
              key={option}
              onClick={() => handleOptionClick(option)}
              className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default EmailTemplatesDropdown;
