import { React, useRef, useEffect } from 'react';
import cross from '../../../assets/icons/Cross.svg';

const ExportExcelPopupSent = ({ onClose }) => {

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
          <p className="text-[clamp(20px,2.2vw,24px)] font-medium font-Montserrat">Export Sent SMS Data</p>
          <img src={cross} onClick={onClose}/>
        </div>

        {/*---------------------------------------------------------------------Checkboxes for export options---------------------------------------------*/}
        <div>
          <div className='flex items-center gap-2'>
            <input type='checkbox' className=' mobile:w-[20px] mobile:h-[20px] tablet:w-[24px] tablet:h-[24px]' ></input>
            <p className='text-[clamp(16px,2.2vw,20px)] font-ml text-blue'>SMS Data</p>
          </div>
          <div className='grid mobile:grid-cols-1 mobile:gap-2 550:grid-cols-2  1275:grid-cols-4 1275:gap-0 text-[clamp(14px,2.2vw,18px)] font-normal mt-[24px] mb-[10px]'>
            <div className='flex items-center gap-2'>
              <input type='checkbox' className='mobile:w-[20px] mobile:h-[20px] tablet:w-[24px] tablet:h-[24px]' ></input>
              <p>Name</p>
            </div>
            <div className='flex items-center gap-2'>
              <input type='checkbox' className='mobile:w-[20px] mobile:h-[20px] tablet:w-[24px] tablet:h-[24px]' ></input>
              <p>To</p>
            </div>
            <div className='flex items-center gap-2'>
              <input type='checkbox' className='mobile:w-[20px] mobile:h-[20px] tablet:w-[24px] tablet:h-[24px]' ></input>
              <p>Message</p>
            </div>
            <div className='flex items-center gap-2'>
              <input type='checkbox' className='mobile:w-[20px] mobile:h-[20px] tablet:w-[24px] tablet:h-[24px]' ></input>
              <p>Whom To Send</p>
            </div>
          </div>
          <div className='grid mobile:grid-cols-1 mobile:gap-2 550:grid-cols-2  1275:grid-cols-4 1275:gap-0 text-[clamp(14px,2.2vw,18px)] font-normal'>
            <div className='flex items-center gap-2'>
              <input type='checkbox' className='mobile:w-[20px] mobile:h-[20px] tablet:w-[24px] tablet:h-[24px]' ></input>
              <p>Message SID</p>
            </div>
            <div className='flex items-center gap-2'>
              <input type='checkbox' className='mobile:w-[20px] mobile:h-[20px] tablet:w-[24px] tablet:h-[24px]' ></input>
              <p>Date/Time</p>
            </div>
            <div className='flex items-center gap-2'>
              <input type='checkbox' className='mobile:w-[20px] mobile:h-[20px] tablet:w-[24px] tablet:h-[24px]' ></input>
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