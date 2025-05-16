import React, { useState } from 'react';

const Dropdown = () => {
  const [selectedValue, setSelectedValue] = useState('100');
  const [isOpen, setIsOpen] = useState(false);
  
  const options = [
    { value: '50', label: '50' },
    { value: '100', label: '100' },
    { value: '200', label: '200' },
  ];

  return (
    <div className="dropdown-container cursor-pointer">
      <label>Entities:</label>
      <div className="dropdown" onClick={() => setIsOpen(!isOpen)}>
        <div className="dropdown-selected">
          {selectedValue}
          <span className="dropdown-arrow">▼</span>
        </div>
        {isOpen && (
          <div className="dropdown-options">
            {options.map(option => (
              <div 
                key={option.value}
                className="dropdown-option"
                onClick={() => {
                  setSelectedValue(option.value);
                  setIsOpen(false);
                }}
              >
                {option.label}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dropdown;