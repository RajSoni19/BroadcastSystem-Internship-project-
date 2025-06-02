import React, { useState } from 'react';

const Filter = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedColumns, setSelectedColumns] = useState({
    name: true,
    sms1: true,
    sms2: false,
    whatsapp: true,
    email: true,
    category: false,
    department: false,
    address1: false,
    address2: false,
    zipcode: false,
    country: false,
    state: false,
    city: false
  });

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

  const handleCheckboxChange = (key) => {
    setSelectedColumns((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const columnOptions = [
    { key: 'name', label: 'Name' },
    { key: 'sms1', label: 'SMS No. 1' },
    { key: 'sms2', label: 'SMS No. 2' },
    { key: 'whatsapp', label: 'WhatsApp No.' },
    { key: 'email', label: 'Email' },
    { key: 'category', label: 'Category' },
    { key: 'department', label: 'Department Name' },
    { key: 'address1', label: 'Address Line 1' },
    { key: 'address2', label: 'Address Line 2' },
    { key: 'zipcode', label: 'Zipcode' },
    { key: 'country', label: 'Country' },
    { key: 'state', label: 'State' },
    { key: 'city', label: 'City' },
  ];

  return (
    <div className="font-Montserrat flex 768:flex-row mobile:flex-col mobile:justify-start pl-11 768:justify-end gap-5 pb-[55px] relative z-30">
      <div className="flex items-center gap-2">
        <label htmlFor="filter" className="text-gray-700 font-medium">
          Filter:
        </label>
        <div className="relative 1150:w-[485px] laptop:w-[350px] mobile:w-[464px]  ">
          <button
            onClick={toggleDropdown}
            className="border border-gray-300 rounded-md px-4 py-2 w-full text-left bg-white"
          >
            Columns
          </button>
          {isDropdownOpen && (
            <div className="absolute mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-[400px] overflow-y-auto z-10">
              {columnOptions.map((option) => (
                <label
                  key={option.key}
                  className="flex items-center px-4 py-2 hover:bg-gray"
                >
                  <input
                    type="checkbox"
                    checked={selectedColumns[option.key]}
                    onChange={() => handleCheckboxChange(option.key)}
                    className="mr-2"
                  />
                  {option.label}
                </label>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className='flex justify-center '>
        <button className="border border-blue px-[24px] py-[10px] text-blue text-base rounded-[5px]">
          Apply Filter
        </button>
      </div>
    </div>
  );
};

export default Filter;
