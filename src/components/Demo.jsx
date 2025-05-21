import React from 'react'
import { useState } from 'react';
const Demo = () => {
  const [showModal, setShowModal] = useState(false);

  const [isOpen, setIsOpen] = useState(false);

  return (
    
  <div className='bg-white'>
     <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-tertiary text-white rounded"
      >
        Show Permission Modal
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black flex items-center justify-center z-50 gap-5">
          <div className="bg-white rounded-lg shadow-lg w-[40%] h-[60%] p-6 flex flex-col gap-3">
            {/*-------------------------------------------Header ----------------------------*/}
            <h2 className="text-2xl font-mediun font-Montserrat mb-4">Update Permission</h2>

            {/* -------------------------------------Channel Permission---------------------- */}
            <div className="mb-4 font-Montserrat ">
              <div>
                <label className="text-xl font-normal text-black">
                Channel Permission <span className="text-xl font-normal text-red">(*Only for broadcast list)</span>
                <span className="text-xl font-Montserrat font-medium mb-2 text-tertiary ml-5"> 
                Current Channel: <span className="text-xl font-Montserrat font-medium mb-2 text-tertiary">SMS</span>
              </span>
              </label>
              </div>
             
              <div className="flex items-center gap-4 mt-4">
                <label className="flex items-center gap-2 text-lg font-normal border-tertiary">
                  <input type="checkbox" className="text-tertiary text-lg font-normal border-tertiary" />
                  Email
                </label>
                <label className="flex items-center gap-2 text-lg font-normal border-tertiary">
                  <input type="checkbox" className="text-lg font-normal border-tertiary" />
                  WhatsApp
                </label>
              </div>
              <hr className='mt-6 text-bordercolor'></hr>
            </div>

            {/*-------------------------------------- Broadcast List Permission --------------------------------*/}
            <div className="mb-4">
              <label className="text-xl font-normal font-Montserrat block mb-2 gap-4">Broadcast List Permission</label>
              <div className="flex items-center gap-4 mt-4">
                <label className="flex items-center gap-2 text-sm">
                  <input type="radio" name="broadcast" defaultChecked className="text-lg font-normal border-tertiary font-Montserrat" />
                  View only list name
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input type="radio" name="broadcast" className="text-lg font-normal border-tertiary font-Montserrat" />
                  Show column data
                </label>
              </div>
              <hr className='mt-6 text-bordercolor'></hr>
            </div>

            {/* ----------------------------------------Duration------------------------------------- */}
            <div className="mb-6">
              <label className="text-xl font-normal block mb-2 font-Montserrat">Duration</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-Montserrat text-black mb-1">Start Date</label>
                  <input
                    type="datetime-local"
                    className="w-full border font-Montserrat border-gray-300 rounded px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-Montserrat text-black mb-1">End Date</label>
                  <input
                    type="datetime-local"
                    className="w-full border font-Montserrat border-gray-300 rounded px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* --------------------------------------Buttons------------------------------------------ */}
            <div className="flex justify-end gap-5 mt-auto">
              <button className="px-5 py-2 font-Montserrat bg-tertiary text-white rounded text-sm">
                Update
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="px-5 py-2 border font-Montserrat border-tertiary text-tertiary rounded text-sm"
              >
                Cancel
              </button>
              
            </div>
          </div>
        </div>
      )}
    </div>
  
   
  )
}

export default Demo