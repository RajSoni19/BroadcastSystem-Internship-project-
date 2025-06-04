import { React, useRef, useEffect, useState } from 'react';

const ChannelPermission = ({ onClose }) => {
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
      <div className="bg-white rounded-lg shadow-lg mobile:w-[full] 500:w-[40%] h-[75%] p-6 flex flex-col gap-5 overflow-y-auto">
        {/*---------------------------------------------------------------------Header---------------------------------------------*/}
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-[clamp(18px,2.2vw,24px)] font-medium font-Montserrat">Channel Permission</h2>
        </div>

        {/*---------------------------------------------------------------------Current Channel Section---------------------------------------------*/}
        <div>
          <p className="text-[clamp(14px,2.1vw,18px)] font-medium text-tertiary">Current Channel.</p>
          <div className='mt-[16px]'>
            <p className='text-base text-black font-normal'>
              SMS <span className='text-[clamp(14px,2.1vw,16px)] text-red font-normal'>(2024-01-02 to 2024-01-10)</span>
            </p>
            <p className='text-base text-black font-normal'>
              Email <span className='text-[clamp(14px,2.1vw,16px)] text-red font-normal'>(2024-01-02 to 2024-01-10)</span>
            </p>
          </div>
          <div className='mt-[32px]'>
            <p className='text-lg text-black font-normal'>Available Channels:</p>
            <div className='flex items-center gap-[8px] mt-[18px]'>
              <input type='radio' className='w-[24px] h-[24px] rounded-md border border-blue' />
              <p className='text-base font-normal'>Whatsapp</p>
            </div>
          </div>
          <hr className="my-4 border-bordercolor" />
        </div>

        {/*---------------------------------------------------------------------Duration Section---------------------------------------------*/}
        <div>
          <label className="text-xl text-black font-normal">Duration</label>
          <div className=" mobile:flex-none 768:flex gap-4 mt-2 w-full">
            <div className='768:w-1/2 mobile:w-full'>
              <label className="block text-xs mb-1">Start Date</label>
              <input type="datetime-local" className="w-full border border-gray-300 rounded px-3 py-2 text-s" />
            </div>
            <div className='768:w-1/2 mobile:w-full'>
              <label className="block text-xs mb-1 ">End Date</label>
              <input type="datetime-local" className="w-full border border-gray-300 rounded px-3 py-2 text-s" />
            </div>
          </div>
        </div>

        {/*---------------------------------------------------------------------Action Buttons---------------------------------------------*/}
        <div className="mt-auto mobile:justify-center mobile:flex tablet:justify-end gap-4">
          <button className="px-[32px] py-[10px] bg-blue text-white hover:bg-primary-dark rounded text-lg font-bold">
            Done
          </button>
          <button
            onClick={onClose}
            className="px-[32px] py-[10px] bg-white text-blue border-blue border-2 rounded text-lg font-medium"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChannelPermission;