import React, { useState } from 'react'
import deleteicon from "../../../assets/icons/delete_blue.svg"
const DeleteEmailTemplatePopup = ({ onClose }) => {
  

  
  return (
   <>
     <div className="fixed inset-0 bg-black/15 bg-opacity-30 flex justify-center items-center z-50 mobile:px-6"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            onClose();
          }
        }}
      >
      <div  className="bg-white rounded-lg shadow-lg p-6 laptop:w-[20%] mobile:w-full tablet:w-[50%] laptop:h-[30%] mobile:h-[25%] flex flex-col justify-between">
        <img src={deleteicon} alt="Revoke Icon" className=" h-[80px] w-[68px] mx-auto" />
        <h2 className="text-xl font-ml text-center font-Montserrat text-black">
          Are you sure you want to Delete this category?
        </h2>
        <div className="flex justify-center gap-3 mt-6">
          <button className="bg-tertiary text-white px-7 py-1 rounded font-bold text-lg font-Montserrat">
            Yes
          </button>
        
          <button
            className="border border-blue text-tertiary px-7 py-1 rounded font-medium text-lg font-Montserrat"
            onClick={onClose}
          >
            NO
          </button>
        </div>
      </div>
    </div>
    
   </>
  )
}

export default DeleteEmailTemplatePopup





