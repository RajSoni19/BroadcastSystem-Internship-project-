import { React, useRef, useEffect, useState } from 'react';
import cross from '../../../assets/icons/Cross.svg';

const ExportExcelPopupSubsUnsu = ({ onClose }) => {
  {/*------------------------------------------------State for managing checkbox selections----------------------------------*/}
  const [checkboxes, setCheckboxes] = useState({
    allData: false,
    firstName: false,
    lastName: false,
    from: false,
    status: false,
    broadcastListName: false,
    departmentName: false
  });

  {/*------------------------------------------------Handle All Data checkbox change - selects/deselects all----------------------------------*/}
  const handleAllDataChange = (e) => {
    const isChecked = e.target.checked;
    setCheckboxes({
      allData: isChecked,
      firstName: isChecked,
      lastName: isChecked,
      from: isChecked,
      status: isChecked,
      broadcastListName: isChecked,
      departmentName: isChecked
    });
  };

  {/*------------------------------------------------Handle individual checkbox changes - updates All Data checkbox accordingly----------------------------------*/}
  const handleIndividualChange = (field) => (e) => {
    const newCheckboxes = {
      ...checkboxes,
      [field]: e.target.checked
    };
    
    {/*------------------------------------------------Check if all individual checkboxes are selected----------------------------------*/}
    const allIndividualSelected = newCheckboxes.firstName && 
                                 newCheckboxes.lastName && 
                                 newCheckboxes.from && 
                                 newCheckboxes.status && 
                                 newCheckboxes.broadcastListName && 
                                 newCheckboxes.departmentName;
    
    {/*------------------------------------------------Update All Data checkbox based on individual selections----------------------------------*/}
    newCheckboxes.allData = allIndividualSelected;
    
    setCheckboxes(newCheckboxes);
  };

  return (
    <div
      className="fixed inset-0 bg-black/30 flex items-center justify-center z-50"
      onClick={(e) => {
        {/*------------------------------------------------close modal when clicking outside----------------------------------*/}
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="bg-white rounded-lg shadow-lg mobile:w-full 500:w-[40%] h-auto p-6 flex flex-col gap-5 overflow-y-auto">
        {/*------------------------------------------------Header----------------------------------*/}
        <div className="flex justify-between items-center mb-2">
          <p className="text-[clamp(12px,2.1vw,24px)] font-medium font-Montserrat">Export Subscribe/Unsubscribe Data</p>
          <img src={cross} onClick={onClose} className='cursor-pointer' />
        </div>

        {/*------------------------------------------------All Data main checkbox----------------------------------*/}
        <div>
          <div className='flex items-center gap-2'>
            <input 
              type='checkbox' 
              className='mobile:w-[20px] mobile:h-[20px] tablet:w-[24px] tablet:h-[24px]'
              checked={checkboxes.allData}
              onChange={handleAllDataChange}
            />
            <p className='text-[clamp(14px,2.1vw,20px)] font-ml text-blue'>All Data</p>
          </div>
          {/*------------------------------------------------Individual checkboxes section----------------------------------*/}
          <div className=' text-lg font-normal mt-[24px]'>
            {/*------------------------------------------------First row of individual checkboxes----------------------------------*/}
            <div className=' 1408:flex gap-6 items-center mb-[10px]'>
              <div className='flex items-center gap-2'>
                <input 
                  type='checkbox' 
                  className='w-[24px] h-[24px]'
                  checked={checkboxes.firstName}
                  onChange={handleIndividualChange('firstName')}
                />
                <p>First Name</p>
              </div>
              <div className='flex items-center gap-2'>
                <input 
                  type='checkbox' 
                  className='w-[24px] h-[24px]'
                  checked={checkboxes.lastName}
                  onChange={handleIndividualChange('lastName')}
                />
                <p>Last Name</p>
              </div>
              <div className='flex items-center gap-2'>
                <input 
                  type='checkbox' 
                  className='w-[24px] h-[24px]'
                  checked={checkboxes.from}
                  onChange={handleIndividualChange('from')}
                />
                <p>From</p>
              </div>
              <div className='flex items-center gap-2'>
                <input 
                  type='checkbox' 
                  className='w-[24px] h-[24px]'
                  checked={checkboxes.status}
                  onChange={handleIndividualChange('status')}
                />
                <p>Status</p>
              </div>
            </div>
            {/*------------------------------------------------Second row of individual checkboxes----------------------------------*/}
            <div className='1408:flex items-center gap-6'>
              <div className='flex items-center gap-2'>
                <input 
                  type='checkbox' 
                  className='w-[24px] h-[24px]'
                  checked={checkboxes.broadcastListName}
                  onChange={handleIndividualChange('broadcastListName')}
                />
                <p>Broadcast List Name</p>
              </div>
              <div className='flex items-center gap-2'>
                <input 
                  type='checkbox' 
                  className='w-[24px] h-[24px]'
                  checked={checkboxes.departmentName}
                  onChange={handleIndividualChange('departmentName')}
                />
                <p>Department Name</p>
              </div>
            </div>
          </div>
        </div>

        {/*------------------------------------------------Action Buttons----------------------------------*/}
        <div className="mt-auto flex justify-end gap-4">
          <button
            className="px-8 py-2.5 bg-blue text-white hover:bg-primary-dark rounded text-lg font-bold"
          >
            Export
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExportExcelPopupSubsUnsu;