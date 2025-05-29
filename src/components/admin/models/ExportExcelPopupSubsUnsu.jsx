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
      <div className="bg-white rounded-lg shadow-lg w-[40%] h-auto p-6 flex flex-col gap-5 overflow-y-auto">
        {/*---------------------------------------------------------------------Header---------------------------------------------*/}
        <div className="flex justify-between items-center mb-2">
          <p className="text-[clamp(12px,2.1vw,24px)] font-medium font-Montserrat">Export Subscribe/Unsubscribe Data</p>
          <img src={cross} onClick={onClose} />
        </div>

        {/*---------------------------------------------------------------------Checkboxes for export options---------------------------------------------*/}
        <div>
          <div className='flex items-center gap-2'>
            <input type='checkbox' className='mobile:w-[20px] mobile:h-[20px] tablet:w-[24px] tablet:h-[24px]' ></input>
            <p className='text-[clamp(14px,2.1vw,20px)] font-ml text-blue'>All Data</p>
          </div>
          <div className=' text-lg font-normal mt-[24px]'>
            <div className=' 1408:flex gap-6 items-center mb-[10px]'>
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
            <div className='1408:flex items-center gap-6'>
              <div className='flex items-center gap-2'>
                <input type='checkbox' className='w-[24px] h-[24px]' ></input>
                <p>Broadcast List Name</p>
              </div>
              <div className='flex items-center gap-2'>
                <input type='checkbox' className='w-[24px] h-[24px]' ></input>
                <p>Department Name</p>
              </div>
            </div>
          </div>
        </div>

        {/*---------------------------------------------------------------------Action Buttons---------------------------------------------*/}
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