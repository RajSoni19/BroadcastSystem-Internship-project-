import React from "react";
import udarrow from "../../../assets/icons/updown.svg";

const Filter = ({
  selected,
  setSelected,
  isOpen,
  setIsOpen,
  options,
  selected1,
  setSelected1,
  isOpen1,
  setIsOpen1,
}) => {
    
  return (
    <>
    <div className="flex flex-wrap items-center justify-between p-[1%] gap-4 w-full">
      <div className="flex gap-16 items-center">
        <div className="flex gap-16">
          {/*----------------------Status----------------------*/}
          <fieldset className="relative rounded px-3 pt-1 pb-2 w-90 font-Montserrat">
            <label className="text-s text-gray-500 px-1">Status</label>
            <div
              onClick={() => setIsOpen(!isOpen)}
              className="px-4 py-2 cursor-pointer flex border rounded justify-between items-center bg-white"
            >
              <span className="font-Montserrat text-grey-font">{selected}</span>
              <img src={udarrow} alt="Toggle dropdown" className="w-3 h-3" />
            </div>

            {isOpen && (
              <ul className="absolute z-20 w-full bg-liteblue border border-liteblue rounded-md mt-1 shadow-md max-h-60 overflow-y-auto">
                {options.map((option) => (
                  <li
                    key={option}
                    onClick={() => {
                      setSelected(option);
                      setIsOpen(false);
                    }}
                    className="px-4 py-2 hover:bg-hoverblue cursor-pointer text-sm font-Montserrat"
                  >
                    {option}
                  </li>
                ))}
              </ul>
            )}
          </fieldset>

          {/*----------------------Submitted----------------------*/}
          <fieldset className="relative rounded px-3 pt-1 pb-2 w-90 font-Montserrat">
            <label className="text-s text-gray-500 px-1">Submitted</label>
            <div
              onClick={() => setIsOpen1(!isOpen1)}
              className="px-4 py-2 cursor-pointer flex border rounded justify-between items-center bg-white"
            >
              <span className="font-Montserrat text-grey-font">
                {selected1}
              </span>
              <img src={udarrow} alt="Toggle dropdown" className="w-3 h-3" />
            </div>

            {isOpen1 && (
              <ul className="absolute z-20 w-full bg-liteblue border border-liteblue rounded-md mt-1 shadow-md max-h-60 overflow-y-auto">
                {options.map((option) => (
                  <li
                    key={option}
                    onClick={() => {
                      setSelected1(option);
                      setIsOpen1(false);
                    }}
                    className="px-4 py-2 hover:bg-hoverblue cursor-pointer text-sm font-Montserrat"
                  >
                    {option}
                  </li>
                ))}
              </ul>
            )}
          </fieldset>
        </div>

        <div className="flex gap-4 mt-1">
          {/*----------------------Apply Button----------------------*/}
          <button className="bg-blue text-white px-5 py-[%] mt-[15px] rounded text-lg">
            Apply Filters
          </button>
          {/*----------------------Clear All Button----------------------*/}
          <button className="border-primary border-2 text-primary px-5 py-[1.2%] mt-[15px] rounded text-lg">
            Clear
          </button>
        </div>
      </div>
    </div>
    </>
  );
};

export default Filter;
