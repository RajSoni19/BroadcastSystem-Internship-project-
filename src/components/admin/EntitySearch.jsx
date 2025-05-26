import React from 'react';
import { useState } from 'react';
import down from '../../assets/icons/downarrow.svg';
import search from '../../assets/icons/Search.svg';

const EntitySearch = () => {
  const [selected, setSelected] = useState('100');
  const [isOpen, setIsOpen] = useState(false);
  const options = ['50', '100', '200'];

  return (
    <div className="w-full flex justify-between items-center   mt-[30px]">
      {/* ---------------------------------------------------------------- Entity dropdown on the left----------------------------------------------------------------- */}
      <div className="relative">
        <label className="absolute -top-7  px-1 text-lg text-grey  font-normal">
          Entities:
        </label>
        <div
          onClick={() => setIsOpen(!isOpen)}
          className="border border-bordercolor rounded-md px-4 py-2 w-42 cursor-pointer flex justify-between items-center bg-white"
        >
          <span>{selected}</span>
          <span className="text-gray-500">
            <img src={down} alt="" />
          </span>
        </div>
        {isOpen && (
          <ul className="absolute z-20 w-full bg-white border border-grey-400 rounded-md mt-1 shadow-md">
            {options.map((option) => (
              <li
                key={option}
                onClick={() => {
                  setSelected(option);
                  setIsOpen(false);
                }}
                className="px-4 py-2  cursor-pointer"
              >
                {option}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* {/---------------------------------------------------------------------- Search box on the right -----------------------------------------------------------------------------/} */}
      <div className="  flex relative ">
        <input
          type="text"
          placeholder="Search"
          className=" bg-gray  rounded-full px-4 py-2 text-lg font-normal  h-[50px] outline-none mobile:w-[189px] tablet:w-[345px] desktop:w-[422px]"
        />
        <img src={search} className='absolute right-4 pt-3 '/>
      </div>
    </div>
  );
};

export default EntitySearch;