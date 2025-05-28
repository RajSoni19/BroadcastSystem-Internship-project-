import React, { useState } from "react";
import down from "../../assets/icons/downarrow.svg";

const Dropdown = ({
  label = "Broadcast List",
  options = ["Param Wellness", "Health First", "Zen Life"],
  defaultSelected,
}) => {
  /*----------------------------------------------------- State for selected option -----------------------------------------------------*/
  const [selected, setSelected] = useState(defaultSelected || options[0]);

  /*----------------------------------------------------- State to control dropdown visibility -----------------------------------------------------*/
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="w-full">
        <div className={`relative ${dropdownwidth}`}>
          {/*--------------------------------------------------- Floating label -------------------------------------------------------------*/}
          <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-gray-500 z-10">
            {label}
          </label>
          {/*------------------------------------------------- Dropdown box------------------------------------------------------- */}
          <div
            onClick={() => setIsOpen(!isOpen)}
            className={`border border-grey rounded-md px-4 py-2 cursor-pointer flex justify-between items-center bg-white `}
          >
            <span>{selected}</span>
            <span className="text-grey">
              <img src={down} alt="" />
            </span>
          </div>

          {/*---------------------------------------------------------Dropdown options-----------------------------------------------------------*/}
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
      </div>
    </>
  );
};
export default Dropdown;
