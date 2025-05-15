import React from 'react';

const EntitySearch = () => {
  return (
    <div className="flex items-end justify-between gap-6 mt-2">
      <div>
        <label htmlFor="entities" className="text-sm text-gray-700 block mb-1 font-medium">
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
      <input
        type="text"
        placeholder="Search"
        className="border border-gray-300 rounded-full px-4 py-2 text-sm w-60"
      />
    </div>
  );
};

export default EntitySearch;
