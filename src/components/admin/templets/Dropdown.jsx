import React, { useState } from "react";
import down from "../../../assets/icons/downarrow.svg";

const Dropdown = ({
  title = "Broadcast List",
  options = ["Param Wellness", "Health First", "Zen Life"],
  placeholder = "Select an option",
}) => {
  const [selected, setSelected] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative w-full">
      {/* ------------------------------------------Floating label----------------------------------------- */}
      <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-gray-500 z-10">
        {title}
      </label>

      {/* ------------------------------------------Dropdown box-------------------------------------------- */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="border border-gray-300 rounded-md px-4 py-2 cursor-pointer flex justify-between items-center bg-white"
      >
        <span className={selected ? "" : "text-gray-400"}>
          {selected || placeholder}
        </span>
        <span className="text-gray-500">
          <img src={down} alt="Toggle dropdown" />
        </span>
      </div>

      {/*------------------------------------------ Dropdown options----------------------------- */}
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
