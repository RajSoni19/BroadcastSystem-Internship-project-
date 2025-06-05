import { React, useRef, useEffect } from 'react';

const GrantPermissionPopup = ({ onClose }) => {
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
      <div className="bg-white rounded-lg shadow-lg tablet:w-[40%] tablet:h-[75%] mobile:w-[60%] mobile:h-[70%] p-6 flex flex-col gap-5  overflow-y-auto">
        {/*---------------------------------------------------------------------Header---------------------------------------------*/}
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-2xl font-medium font-Montserrat">Grant Permission</h2>
        </div>

        {/*---------------------------------------------------------------------Channel Permission Section---------------------------------------------*/}
        <div>
          <label className="text-xl font-normal">Channel Permission
            <span className="text-sm text-red-500 ml-2">(*Only for broadcast list)</span>
          </label>
          <div className="flex gap-6 mt-4">
            <label className="flex items-center gap-2">
              <input type="checkbox" className='w-[24px] h-[24px] border border-blue' />
              <p className='text-clamp:[(16px,2.1vw,18px)] font-normal'>SMS</p>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" className='w-[24px] h-[24px] border border-blue' />
              <p className='text-clamp:[(16px,2.1vw,18px)] font-normal'>Email</p>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" className='w-[24px] h-[24px] border border-blue' />
              <p className='text-clamp:[(16px,2.1vw,18px)] font-normal'>Whatsapp</p>
            </label>
          </div>
          <hr className="mt-[32px] border-bordercolor" />
        </div>

        {/*---------------------------------------------------------------------Broadcast List Permission Section---------------------------------------------*/}
        <div className='mt-[32px]'>
          <label className="text-xl font-normal">Broadcast List Permission</label>
          <div className="flex mobile:flex-wrap gap-6 mt-3">
            <label className="flex items-center gap-2 text-lg font-normal">
              <input type="radio" name="broadcast_permission"  className='w-6 h-6' />
              View only list name
            </label>
            <label className="flex items-center gap-2 text-lg font-normal">
              <input type="radio" name="broadcast_permission" className='w-6 h-6' />
              Show column data
            </label>
          </div>
          <hr className="my-4 border-bordercolor" />
        </div>

        {/*---------------------------------------------------------------------Duration Section---------------------------------------------*/}
        <div>
          <label className="text-lg font-medium">Duration</label>
          <div className="grid mobile:grid-cols-1  tablet:grid-cols-2 gap-4 mt-2">
            <div>
              <label className="block text-xs mb-1">Start Date</label>
              <input type="datetime-local" className="w-full border border-gray-300 rounded px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs mb-1">End Date</label>
              <input type="datetime-local" className="w-full border border-gray-300 rounded px-3 py-2 text-sm" />
            </div>
          </div>
        </div>

        {/*---------------------------------------------------------------------Action Buttons---------------------------------------------*/}
        <div className="mt-auto flex justify-end gap-4 text-clamp:[(16px,2.1vw,18px)]">
          <button
            className="px-[32px] py-[10px] bg-blue text-white hover:bg-primary-dark rounded text-lg font-bold"
          >
            Done
          </button>

          <button
            onClick={onClose}
            className="px-[32px] py-[10px] bg-white text-blue border-blue border-2 rounded text-lg"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default GrantPermissionPopup;