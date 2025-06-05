import React from 'react';
import { Link } from 'react-router-dom';


const ProfileDropdown = () => {

      const handleLogout = () => {
        removeCookie('auth_token');
        // removeCookie('refreshToken');
        window.location.href='auth/signin'
        setSidebarOpen(false);
    };

  return (
    <div className="relative rounded-lg bg-[#ECF7FE]  divide-bordercolor font-Montserra w-[187px] z-100 ">
      <div className="py-[8px]">
        <Link
          to="/admin/view_profile" className="block px-4 py-2 text-blue font-medium hover:bg-blue-100">
          View Profile
        </Link>
        
        <Link
          to="/admin/RequestPermision" className="block px-[16px] py-[8px] font-normal text-gray-700 hover:bg-[#CCECFE]">
         Request Permission
        </Link>

        <div
          onClick={handleLogout} className="block px-[16px] py-[8px] font-normal text-red hover:bg-[#CCECFE]">
          Log Out
        </div>
      
      </div>
    </div>
  );
};

export default ProfileDropdown;


