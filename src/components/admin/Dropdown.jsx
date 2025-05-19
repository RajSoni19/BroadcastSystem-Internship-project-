import React, { useState } from 'react';
import down from '../../assets/icons/downarrow.svg';

// const Dropdown = () => {
////------------------------------------------ added by vatsal --------------------------------------------------------


  // const [selectedValue, setSelectedValue] = useState('100');
  // const [isOpen, setIsOpen] = useState(false);
  
  // const options = [
  //   { value: '50', label: '50' },
  //   { value: '100', label: '100' },
  //   { value: '200', label: '200' },
  // ];

  // return (
  //   <div className="dropdown-container cursor-pointer">
  //     <label>Entities:</label>
  //     <div className="dropdown" onClick={() => setIsOpen(!isOpen)}>
  //       <div className="dropdown-selected">
  //         {selectedValue}
  //         <span className="dropdown-arrow">▼</span>
  //       </div>
  //       {isOpen && (
  //         <div className="dropdown-options">
  //           {options.map(option => (
  //             <div 
  //               key={option.value}
  //               className="dropdown-option"
  //               onClick={() => {
  //                 setSelectedValue(option.value);
  //                 setIsOpen(false);
  //               }}
  //             >
  //               {option.label}
  //             </div>
  //           ))}
  //         </div>
  //       )}
  //     </div>

  
  
  
  //// ---------------------------------------------- added by raj ----------------------------------
// const Dropdown = ({ label = 'Broadcast List', options = ['All', 'Health First', 'Zen Life'], defaultSelected }) => {
//   const [selected, setSelected] = useState(defaultSelected || options[0]);
const Dropdown = ({ label = 'Broadcast List', options = ['Param Wellness', 'Health First', 'Zen Life'], defaultSelected }) => {
  /*----------------------------------------------------- State for selected option -----------------------------------------------------*/
  const [selected, setSelected] = useState(defaultSelected || options[0]);

  /*----------------------------------------------------- State to control dropdown visibility -----------------------------------------------------*/
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative w-100 mt-6">
      {/*---------- Floating label ---------*/}
      <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-gray-500 z-10">
        {label}
      </label>

      {/*---------------- Dropdown box---------- */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="border border-gray-300 rounded-md px-4 py-2 cursor-pointer flex justify-between items-center bg-white "
      >
        <span>{selected}</span>
        <span className="text-gray-500"><img src={down} alt=""/></span>
      </div>

      {/*--------------Dropdown options-----------*/}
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
  );
};
export default Dropdown;