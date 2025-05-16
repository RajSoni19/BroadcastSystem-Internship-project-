import React from 'react'
import arrow from '../../assets/icons/Vector.svg';
import RaiseQueryForm from '../../components/admin/RaiseQueryForm';
import AddUsersForm from '../../components/admin/AddUsersForm';
const AddUsers = () => {
  return (
    <>
        {/* This is the main big div of the wholw page  */}
        <div className="w-full bg-gray-100 p-6 font-[Montserrat]">
            {/* this is the header div of the page  */}
        <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-800">Add Users</h2>
                <div className="flex items-center gap-2 cursor-pointer text-blue-600">
                  <img src={arrow} alt="Back" />
                  <p className="text-sm font-medium">Back</p>
                </div>
              </div>
              
        {/* This is the div of the white container */}
         <div className="bg-white rounded-xl shadow-md w-full h-[calc(100vh-140px)] overflow-auto p-6">
                <AddUsersForm/>
                <div className='mt-[40px]'>
                  <p className='text-xl font-Montserrat font-medium'>Channel Users</p>
                  <div className='flex gap-10 mt-[24px]'>
                    <div className='flex gap-[8px] '>
                      <input type='checkbox' className='w-[24px] h-[24px]'></input>
                      <p className='font-Montserrat font-normal text-lg'>SMS</p>
                    </div>
                    <div className='flex gap-[8px]'>
                      <input type='checkbox' className='w-[24px] h-[24px]'></input>
                      <p className='font-Montserrat font-normal text-lg'>Email</p>
                    </div>
                    <div className='flex gap-[8px]'>
                      <input type='checkbox' className='w-[24px] h-[24px]'></input>
                      <p className='font-Montserrat font-normal text-lg'>Whatsapp</p>
                    </div>
                  </div>
                </div>
                <div className=' fixed justify-end right-18 bottom-6  flex gap-[20px]'>
                  <button className='text-lg font-bold font-Montserrat text-white px-[40px] py-[13px] bg-tertiary rounded-[5px]'>
                    Add User
                  </button>
                  <button className='text-lg font-bold font-Montserrat text-tertiary px-[40px] py-[13px] bg-white rounded-[5px] border-[1.5px] border-tertiary'>
                    Cancel
                  </button>
                </div>
            </div>     
        </div>
    </>
  )
}

export default AddUsers