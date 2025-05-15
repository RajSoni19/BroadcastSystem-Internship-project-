import React from 'react';
import SearchIcon from '../../assets/icons/Search.svg';
const EntitySearch = () => {
  return (
    <div className="font-Montserrat flex items-end justify-between gap-6 px-[24px]">
      <div>
        <label htmlFor="entities" className="font-size-lg text-gray-700 block mb-1 font-medium">
          Entities:
        </label>
        <select
          id="entities"
          className="border border-gray-300 rounded-md px-4 py-2 text-sm w-28"
        >
          <option>100</option>
          <option>200</option>
          <option>300</option>
        </select>
      </div>
      <div className='flex '>
      <input type="text" placeholder="Search" className=" pl-10 pr-4 py-2 rounded-full bg-gray-100 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500" />
      <img src={SearchIcon} alt="Search" className="  " />
      </div>
      {/* <input
        type="text"
        placeholder="Search"
        className="border border-gray-300 rounded-full px-4 py-2 font-size-lg w-60 bg-[#F5F5F5]"
      /> */}
      
    </div>
  );
};

export default EntitySearch;
