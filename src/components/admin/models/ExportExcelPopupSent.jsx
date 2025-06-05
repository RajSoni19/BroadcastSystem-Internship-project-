import { React, useRef, useEffect, useState } from 'react';
import cross from '../../../assets/icons/Cross.svg';

const ExportExcelPopupSent = ({ onClose }) => {
  {/*---------------------------------------------------------------------State for managing checkbox selections---------------------------------------------*/}
  const [checkboxes, setCheckboxes] = useState({
    smsData: false,
    name: false,
    to: false,
    message: false,
    whomToSend: false,
    messageSID: false,
    dateTime: false,
    status: false
  });

  {/*---------------------------------------------------------------------Handle SMS Data checkbox change - selects/deselects all---------------------------------------------*/}
  const handleSMSDataChange = (e) => {
    const isChecked = e.target.checked;
    setCheckboxes({
      smsData: isChecked,
      name: isChecked,
      to: isChecked,
      message: isChecked,
      whomToSend: isChecked,
      messageSID: isChecked,
      dateTime: isChecked,
      status: isChecked
    });
  };

  {/*---------------------------------------------------------------------Handle individual checkbox changes - updates SMS Data checkbox accordingly---------------------------------------------*/}
  const handleIndividualChange = (field) => (e) => {
    const newCheckboxes = {
      ...checkboxes,
      [field]: e.target.checked
    };
    
    {/*---------------------------------------------------------------------Check if all individual checkboxes are selected---------------------------------------------*/}
    const allIndividualSelected = newCheckboxes.name && 
                                 newCheckboxes.to && 
                                 newCheckboxes.message && 
                                 newCheckboxes.whomToSend && 
                                 newCheckboxes.messageSID && 
                                 newCheckboxes.dateTime && 
                                 newCheckboxes.status;
    
    {/*---------------------------------------------------------------------Update SMS Data checkbox based on individual selections---------------------------------------------*/}
    newCheckboxes.smsData = allIndividualSelected;
    
    setCheckboxes(newCheckboxes);
  };

  return (
    <div
      className="fixed inset-0 bg-black/30 flex items-center justify-center z-50"
      onClick={(e) => {
        {/*---------------------------------------------------------------------close modal when clicking outside---------------------------------------------*/}
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="bg-white rounded-lg shadow-lg mobile:w-full 500:w-[50%] h-auto p-6 flex flex-col gap-5 overflow-y-auto">
        {/*---------------------------------------------------------------------Header---------------------------------------------*/}
        <div className="flex justify-between items-center mb-2">
          <p className="text-[clamp(20px,2.2vw,24px)] font-medium font-Montserrat">Export Sent SMS Data</p>
          <img src={cross} onClick={onClose} className='cursor-pointer'/>
        </div>

        {/*---------------------------------------------------------------------SMS Data main checkbox---------------------------------------------*/}
        <div>
          <div className='flex items-center gap-2'>
            <input 
              type='checkbox' 
              className='mobile:w-[20px] mobile:h-[20px] tablet:w-[24px] tablet:h-[24px]'
              checked={checkboxes.smsData}
              onChange={handleSMSDataChange}
            />
            <p className='text-[clamp(16px,2.2vw,20px)] font-ml text-blue'>SMS Data</p>
          </div>
          {/*---------------------------------------------------------------------First row of individual checkboxes---------------------------------------------*/}
          <div className='grid mobile:grid-cols-1 mobile:gap-2 550:grid-cols-2  1275:grid-cols-4 1275:gap-0 text-[clamp(14px,2.2vw,18px)] font-normal mt-[24px] mb-[10px]'>
            <div className='flex items-center gap-2'>
              <input 
                type='checkbox' 
                className='mobile:w-[20px] mobile:h-[20px] tablet:w-[24px] tablet:h-[24px]'
                checked={checkboxes.name}
                onChange={handleIndividualChange('name')}
              />
              <p>Name</p>
            </div>
            <div className='flex items-center gap-2'>
              <input 
                type='checkbox' 
                className='mobile:w-[20px] mobile:h-[20px] tablet:w-[24px] tablet:h-[24px]'
                checked={checkboxes.to}
                onChange={handleIndividualChange('to')}
              />
              <p>To</p>
            </div>
            <div className='flex items-center gap-2'>
              <input 
                type='checkbox' 
                className='mobile:w-[20px] mobile:h-[20px] tablet:w-[24px] tablet:h-[24px]'
                checked={checkboxes.message}
                onChange={handleIndividualChange('message')}
              />
              <p>Message</p>
            </div>
            <div className='flex items-center gap-2'>
              <input 
                type='checkbox' 
                className='mobile:w-[20px] mobile:h-[20px] tablet:w-[24px] tablet:h-[24px]'
                checked={checkboxes.whomToSend}
                onChange={handleIndividualChange('whomToSend')}
              />
              <p>Whom To Send</p>
            </div>
          </div>
          {/*---------------------------------------------------------------------Second row of individual checkboxes---------------------------------------------*/}
          <div className='grid mobile:grid-cols-1 mobile:gap-2 550:grid-cols-2  1275:grid-cols-4 1275:gap-0 text-[clamp(14px,2.2vw,18px)] font-normal'>
            <div className='flex items-center gap-2'>
              <input 
                type='checkbox' 
                className='mobile:w-[20px] mobile:h-[20px] tablet:w-[24px] tablet:h-[24px]'
                checked={checkboxes.messageSID}
                onChange={handleIndividualChange('messageSID')}
              />
              <p>Message SID</p>
            </div>
            <div className='flex items-center gap-2'>
              <input 
                type='checkbox' 
                className='mobile:w-[20px] mobile:h-[20px] tablet:w-[24px] tablet:h-[24px]'
                checked={checkboxes.dateTime}
                onChange={handleIndividualChange('dateTime')}
              />
              <p>Date/Time</p>
            </div>
            <div className='flex items-center gap-2'>
              <input 
                type='checkbox' 
                className='mobile:w-[20px] mobile:h-[20px] tablet:w-[24px] tablet:h-[24px]'
                checked={checkboxes.status}
                onChange={handleIndividualChange('status')}
              />
              <p>Status</p>
            </div>
          </div>
        </div>

        {/*---------------------------------------------------------------------Action Buttons---------------------------------------------*/}
        <div className="mt-auto flex justify-end gap-4">
          <button
            className=" mobile:px-6 mobile:py-1.5 tablet:px-8 tablet:py-2.5 bg-blue text-white hover:bg-primary-dark rounded text-lg font-bold"
          >
            Export
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExportExcelPopupSent;