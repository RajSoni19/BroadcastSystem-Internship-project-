import React from 'react'

//----------------------------------------------------------------- Importing assets and components -----------------------------------------
import arrow from '../../assets/icons/back.svg';
import AddUsersForm from '../../components/admin/AddUsersForm';
import Header from '../../components/admin/Header';

const AddUsers = () => {
  return (
    <>
        {/*----------------------------------------------------------------- This is the main big div of the whole page -----------------------------------------*/}
        <div className="w-full bg-gray font-Montserrat">

            {/*----------------------------------------------------------------- This is the header section with title and back button -----------------------------------------*/}
            <Header left='Add Users' path={'manage_users'}/>
              
            {/*----------------------------------------------------------------- This is the white container that holds the form and footer buttons -----------------------------------------*/}
            <div className="bg-white drop-shadow-[0_30px_50px_rgba(19,23,61,0.08)] rounded-lg  w-full h-[calc(100vh-140px)] overflow-auto  p-4">

                {/*----------------------------------------------------------------- User form component for adding user details -----------------------------------------*/}
                <AddUsersForm/>

                {/*----------------------------------------------------------------- Section for selecting user communication channels -----------------------------------------*/}
                <div className='mt-[40px]'>
                  <p className='text-xl font-Montserrat font-medium'>Channel Users</p>
                  
                  {/*----------------------------------------------------------------- Checkboxes for channel preferences -----------------------------------------*/}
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

                {/*----------------------------------------------------------------- Action buttons for Add and Cancel -----------------------------------------*/}
                <div className='fixed items-end right-18 bottom-6 flex gap-[20px]'>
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

export default AddUsers;
