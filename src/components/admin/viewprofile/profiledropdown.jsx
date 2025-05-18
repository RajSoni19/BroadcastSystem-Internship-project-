import React from 'react';
import { Link } from 'react-router-dom';
// import ViewProfile from "../viewprofile/ViewProfile.jsx";

const ProfileDropdown = () => {
  return (
    <div className=" rounded-lg bg-[#ECF7FE]  divide-gray-200 font-Montserra w-[187px]">
      <div className="py-[8px]">
        <Link
          to="/admin/view_profile" className="block px-4 py-2 text-blue-600 font-medium hover:bg-blue-100">
          View Profile
        </Link>
        
        <Link
          to="/admin/RequestPermision" className="block px-[16px] py-[8px] text-gray-700 hover:bg-[#CCECFE]">
         Request Permission
        </Link>

        <Link
          to="./viewprofile/ViewProfile.jsx" className="block px-[16px] py-[8px] text-[#D02F44] hover:bg-[#CCECFE]">
          Log Out
        </Link>
      
      </div>
    </div>
  );
};

export default ProfileDropdown;


