// ---------------------------------------------------------------- Parent Component ----------------------------------------------------------------
import React from 'react';
import UChatGlobal from '../../assets/icons/UChatGlobal.png';
import bellicon from '../../assets/icons/bellicon.png';
import ProfileImage from '../../assets/images/profile.jpg';
import SidebarComponent from './SidebarComponent';

const Parent = () => {
  return (
    <div className="w-full flex h-[100vh]">
      <SidebarComponent />

      <div className="flex-1 flex flex-col">
        {/* ---------------------- Top Bar ---------------------- */}
        <div className="h-[100px] py-[18px] w-full bg-white flex justify-center items-center shadow">
          <div className="w-[90%] flex justify-between items-center">
            <div></div>
            <div className="flex items-center">
              <img src={UChatGlobal} alt="UChat Global" />
            </div>
            <div className="flex items-center gap-4">
              <img src={bellicon} className="h-[30px] w-[30px]" alt="Notifications" />
              <img src={ProfileImage} className="h-[60px] w-[60px] rounded-full object-cover" alt="Profile" />
              <div className="text-left text-sm">
                <p className="font-semibold">Tiana Levin</p>
                <p className="text-gray-500">Super Admin</p>
                <p className="text-gray-400 text-xs">ID: 1234</p>
              </div>
            </div>
          </div>
        </div>

        {/* ---------------------- Main Content ---------------------- */}
        <div className="overflow-auto p-4 bg-gray-50 flex-1">Your Content Here</div>
      </div>
    </div>
  );
}

export default Parent;
