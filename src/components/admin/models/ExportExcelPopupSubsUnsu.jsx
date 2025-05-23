import { React, useRef, useEffect } from 'react';
import cross from '../../../assets/icons/Cross.svg';

const ExportExcelPopupSubsUnsu = ({ onClose }) => {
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
      <div className="bg-white rounded-lg shadow-lg w-[50%] h-auto p-6 flex flex-col gap-5 overflow-y-auto">
        {/*---------------------------------------------------------------------Header---------------------------------------------*/}
        <div className="flex justify-between items-center mb-2">
          <p className="text-2xl font-medium font-Montserrat">Export Subscribe/Unsubscribe Data</p>
          <img src={cross} />
        </div>

        {/*---------------------------------------------------------------------Checkboxes for export options---------------------------------------------*/}
        <div>
          <div className='flex items-center gap-2'>
            <input type='checkbox' className='w-[24px] h-[24px]' ></input>
            <p className='text-xl font-ml text-blue'>All Data</p>
          </div>
          <div className=' text-lg font-normal mt-[24px]'>
            <div className='grid grid-cols-4 items-center mb-[10px]'>
              <div className='flex items-center gap-2'>
                <input type='checkbox' className='w-[24px] h-[24px]' ></input>
                <p>First Name</p>
              </div>
              <div className='flex items-center gap-2'>
                <input type='checkbox' className='w-[24px] h-[24px]' ></input>
                <p>Last Name</p>
              </div>
              <div className='flex items-center gap-2'>
                <input type='checkbox' className='w-[24px] h-[24px]' ></input>
                <p>From</p>
              </div>
              <div className='flex items-center gap-2'>
                <input type='checkbox' className='w-[24px] h-[24px]' ></input>
                <p>Status</p>
              </div>
            </div>
            <div className='grid grid-cols-4 items-center'>
              <div className='flex items-center gap-2'>
                <input type='checkbox' className='w-[24px] h-[24px]' ></input>
                <p>Message SID</p>
              </div>
              <div className='flex items-center gap-2'>
                <input type='checkbox' className='w-[24px] h-[24px]' ></input>
                <p>Date/Time</p>
              </div>
              <div className='flex items-center gap-2'>
                <input type='checkbox' className='w-[24px] h-[24px]' ></input>
                <p>Status</p>
              </div>
            </div>
          </div>
        </div>

        {/*---------------------------------------------------------------------Action Buttons---------------------------------------------*/}
        <div className="mt-auto flex justify-end gap-4">
          <button
            className="px-4 py-2 bg-blue text-white hover:bg-primary-dark rounded text-sm"
          >
            Done
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white text-blue border-blue border-2 rounded text-sm"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExportExcelPopupSubsUnsu;