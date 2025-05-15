import React from 'react';
import SearchIcon from '../../assets/icons/Search.svg';

const EntitySearch = () => {
  return (
    <div className="font-Montserrat flex items-center justify-between px-6 py-2">
   
      <div className="flex items-center gap-3">
        <label htmlFor="entities" className="text-gray-700 text-sm font-medium">
          Entities:
        </label>
        <select
          id="entities"
          className="border border-gray-300 rounded-md px-4 py-2 text-sm w-24"
        >
          <option>100</option>
          <option>200</option>
          <option>300</option>
        </select>
      </div>

      <div className="relative w-64">
        <input
          type="text"
          placeholder="Search"
          className="w-full pl-4 pr-10 py-2 rounded-full bg-gray-100 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <img
          src={SearchIcon}
          alt="Search"
          className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500"
        />
      </div>
    </div>
  );
};

export default EntitySearch;
