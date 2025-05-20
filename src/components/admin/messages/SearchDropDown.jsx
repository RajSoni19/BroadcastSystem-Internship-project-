import React, { useState } from 'react';
import down from '../../../assets/icons/downarrow.svg'

const SearchDropdown = ({
  label = 'Broadcast List',
  options = ['Param Wellness', 'Health First', 'Zen Life'],
  defaultSelected = []
}) => {
  {/*--------------------------------------State for dropdown open/close------------------------------------------*/}
  const [isOpen, setIsOpen] = useState(false);
  {/*--------------------------------------State for search input------------------------------------------*/}
  const [searchTerm, setSearchTerm] = useState('');
  {/*--------------------------------------State for selected options------------------------------------------*/}
  const [selectedOptions, setSelectedOptions] = useState(defaultSelected);

  {/*--------------------------------------Toggle selection of an option------------------------------------------*/}
  const toggleSelect = (option) => {
    setSelectedOptions((prevSelected) =>
      prevSelected.includes(option)
        ? prevSelected.filter((o) => o !== option)
        : [...prevSelected, option]
    );
  };

  {/*--------------------------------------Select all options------------------------------------------*/}
  const selectAll = () => {
    setSelectedOptions(options);
  };

  {/*--------------------------------------Deselect all options------------------------------------------*/}
  const deselectAll = () => {
    setSelectedOptions([]);
  };

  {/*--------------------------------------Filter options based on search term------------------------------------------*/}
  const filteredOptions = options.filter((option) =>
    option.toLowerCase().includes(searchTerm.toLowerCase())
  );

  {/*--------------------------------------Remove a selected option------------------------------------------*/}
  const handleRemove = (option) => {
    setSelectedOptions((prev) => prev.filter((item) => item !== option));
  };

  return (
    <div className="relative w-full">
      {/*--------------------------------------Label for dropdown------------------------------------------*/}
      <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-gray-500 z-10">
        {label}
      </label>

      {/*--------------------------------------Main dropdown box------------------------------------------*/}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="border border-grey rounded-md px-3 py-2 cursor-pointer flex flex-wrap items-center bg-white min-h-[48px] gap-2"
      >
        {/*--------------------------------------Display selected options as tags------------------------------------------*/}
        {selectedOptions.map((option) => (
          <span
            key={option}
            className="bg-blue-100 text-blue-800 text-sm px-2 py-1 rounded-full flex items-center gap-1"
          >
            {option}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleRemove(option);
              }}
              className="text-blue-600 font-bold hover:text-blue-800"
            >
              ×
            </button>
          </span>
        ))}
        {/*--------------------------------------Dropdown arrow icon------------------------------------------*/}
        <div className="ml-auto">
          <img src={down} alt="down arrow" className="w-4 h-4" />
        </div>
      </div>

      {/*--------------------------------------Dropdown options panel------------------------------------------*/}
      {isOpen && (
        <div className="absolute z-20 w-full bg-white border border-gray-300 rounded-md mt-1 shadow-md">
          {/*--------------------------------------Search input inside dropdown------------------------------------------*/}
          <div className="p-2">
            <input
              type="text"
              placeholder="Search"
              className="w-full border px-2 py-1 rounded-md text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/*--------------------------------------Select all checkbox------------------------------------------*/}
          <div className="px-4 py-2 text-sm">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={selectedOptions.length === options.length}
                onChange={(e) => (e.target.checked ? selectAll() : deselectAll())}
              />
              Select all
            </label>
          </div>

          {/*--------------------------------------Divider------------------------------------------*/}
          <div className="border-dashed border-1 border-grey" />

          {/*--------------------------------------List of filtered options------------------------------------------*/}
          {filteredOptions.map((option) => (
            <div key={option} className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={selectedOptions.includes(option)}
                  onChange={() => toggleSelect(option)}
                />
                {option}
              </label>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchDropdown;