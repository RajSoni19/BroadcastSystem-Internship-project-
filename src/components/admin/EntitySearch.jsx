import React from 'react';
import { useState } from 'react';
import down from '../../assets/icons/downarrow.svg';
import search from '../../assets/icons/Search.svg';

const EntitySearch = () => {
  const [selected, setSelected] = useState('100');
  const [isOpen, setIsOpen] = useState(false);
  const options = ['50', '100', '200'];

  return (
    <div className="flex justify-between items-center mt-[30px] mobile:px-4 tablet:px-8 laptop:px-6 mb-[32px] gap-4">
      {/* ---------------------------------------------------------------- Entity dropdown on the left----------------------------------------------------------------- */}
      <div className="relative">
        <label className="absolute -top-7  px-1 text-[clamp(16px,2.1vw,18px)] text-dgrey  font-normal font-Lato ">
          Entities:
        </label>
        <div
          onClick={() => setIsOpen(!isOpen)}
          className="border border-cardborder rounded-md px-4 py-3 cursor-pointer  flex justify-between items-center bg-white mobile:w-[150px] 768:w-[196px]"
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
      <div className="flex relative">
        <input
          type="text"
          placeholder="Search"
          className=" bg-gray placeholder-grey-font  rounded-full px-4 py-3 text-lg font-normal  outline-none mobile:w-[164px] tablet:w-[345px] 1200:w-[422px]"
        />
        <img src={search} className='absolute  pt-3 right-4 '/>
      </div>
    </div>
  );
};

export default EntitySearch;