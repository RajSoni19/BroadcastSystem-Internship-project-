import React from 'react';
import { useState } from 'react';
import down from '../../assets/icons/downarrow.svg';
import search from '../../assets/icons/Search.svg';

const EntitySearch = () => {
  const [selected, setSelected] = useState('100');
  const [isOpen, setIsOpen] = useState(false);
  const options = ['50', '100', '200'];

  return (
    <div className="flex justify-between items-center mt-[30px]">
      {/* ---------------------------------------------------------------- Entity dropdown on the left----------------------------------------------------------------- */}
      <div className="relative w-screen ">
        <label className="absolute -top-7  px-1 text-lg text-dgrey  font-normal font-Lato ">
          Entities:
        </label>
        <div
          onClick={() => setIsOpen(!isOpen)}
          className="border border-grey rounded-md px-4 py-3 cursor-pointer  flex justify-between items-center bg-white mobile:w-[164px] 768:w-[196px]"
        >
          <span>{selected}</span>
          <span className="text-grey">
            <img src={down} alt = " "/>
          </span>
        </div>
        {isOpen && (
          <ul className="absolute z-20 w-full bg-white rounded-md mt-1 shadow-md">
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
      <div className="  flex relative">
        <input
          type="text"
          placeholder="Search"
          className=" bg-gray  rounded-full px-4 py-3 text-lg font-normal  outline-none mobile:w-[189px] 640:w-[345px] tablet:w-[422px]"
        />
        <img src={search} className='absolute right-4 pt-3 '/>
      </div>
    </div>
  );
};

export default EntitySearch;