import React from 'react';
import { Link } from 'react-router-dom';


const ProfileDropdown = ({onClose}) => {
  return (
    <div className='laptop:pt-0 mobile:pt-45 pr-3 font-Montserrat ' onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}>
    <div className=" rounded-lg  bg-[#ECF7FE] font-Montserra w-[100%]  "  >
      <div className=" divide-y  divide-bordercolor " >
        <Link
          to="/admin/view_profile" className="block px-4 py-2 text-blue font-medium text-sm hover:bg-blue-100">
          View Profile
        </Link>
        
        <Link
          to="/admin/RequestPermision" className="block px-[16px] py-[8px] font-normal text-sm text-gray-700 hover:bg-[#CCECFE]">
         Request Permission
        </Link>

        <Link
          to="/auth/login" className="block px-[16px] py-[8px] font-normal text-sm text-red hover:bg-[#CCECFE]">
          Log Out
          </Link>
        </div>
      
      </div>
    </div>
  );
};

export default ProfileDropdown;


