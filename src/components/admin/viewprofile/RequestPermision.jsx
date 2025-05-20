import React, { useState } from 'react';
import BackButton from '../../../assets/icons/BackButton.svg';

const RequestPermision = () => {
  const [permissionType, setPermissionType] = useState('broadcast');
  const [department, setDepartment] = useState('Param Wellness');
  const [channels, setChannels] = useState({
    email: false,
    whatsapp: false,
  });

  const handleChannelChange = (e) => {
    setChannels({
      ...channels,
      [e.target.name]: e.target.checked,
    });
  };

  return (
    <div className=' w-full font-Montserrat '>
      <div className='flex justify-between '>
      <p className='pt-[40px] pb-[24px] text-[24px] '>Request Permision</p>
      
        <img src={BackButton} alt="back button" className='pt-[40px] pb-[24px] '  />
                

        
      </div>
    <div className="p-6 h-[776px] bg-white shadow-sm rounded-md">
  <h2 className="text-[24px] mb-4 text-gray-700">Permission Type</h2>
  <div className="flex items-center gap-8 border-b border-[#C4C4C4] pb-4 mb-6 ">
    <label className="flex items-center space-x-2 text-gray-700 text-[18px] ">
      <input
        type="radio"
        name="permissionType"
        value="broadcast"
        checked={permissionType === 'broadcast'}
        onChange={() => setPermissionType('broadcast')}
        className="text-blue-600 focus:ring-1 focus:ring-blue-500 "
      />
      <span>Broadcast List Permission</span>
    </label>
    <label className="flex items-center space-x-2 text-gray-700 text-[18px]">
      <input
        type="radio"
        name="permissionType"
        value="channel"
        checked={permissionType === 'channel'}
        onChange={() => setPermissionType('channel')}
        className="text-blue-600 focus:ring-1 focus:ring-blue-500"
      />
      <span>Channel Permission</span>
    </label>
  </div>

  {permissionType === 'broadcast' ? (
    <div className="space-y-4 text-[24px]">
      <h3 className="text-[24px] text-gray-800 font-Montserrat">Broadcast List Permission</h3>
      <div>
        <label className=" text-xs text-gray-500 mb-1">Department</label>
        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          className="w-full border border-gray-300 rounded-md px-4 py-2 text-[16px] focus:outline-none focus:ring-1 focus:ring-blue-500"
        >
          <option value="Select Department" >Select Department</option>
          <option value="Param Wellness">Param Wellness</option>
          <option value="Param Adult Day Care">Param Adult Day Care</option>
          <option value="Param Wellness">Param Wellness</option>
          <option value="Param Healthcare">Param Healthcare</option>
          <option value="Param Education">Param Education</option>
          <option value="Param Consultancy">Param Consultancy</option>

        </select>
      </div>
      <button className="bg-tertiary hover:bg-blue-700 transition text-white text-[18px] px-5 py-2 rounded-md">
        Request Broadcast List
      </button>
    </div>
  ) : (
    <div className="space-y-4 font-Montserrat">
      <h3 className="text-[24px]  text-gray-800 ">Channel Permission 
        <span className="text-[20px] text-blue-600 p-[24px]">Current Channel: SMS</span> </h3>
      
      <p className='text-[18px]'>Available Channel: </p>
      <div className="flex items-center space-x-6 text-[16px]">
        <label className="flex items-center space-x-2  text-gray-700">
          <input
            type="checkbox"
            name="email"
            checked={channels.email}
            onChange={handleChannelChange}
            className="text-blue-600 focus:ring-1 focus:ring-blue-500"
          />
          <span>Email</span>
        </label>
        <label className="flex items-center space-x-2 text-sm text-gray-700">
          <input
            type="checkbox"
            name="whatsapp"
            checked={channels.whatsapp}
            onChange={handleChannelChange}
            className="text-blue-600 focus:ring-1 focus:ring-blue-500"
          />
          <span>WhatsApp</span>
        </label>
      </div>
      <button className="bg-blue-600 hover:bg-blue-700 transition text-white text-sm font-medium px-5 py-2 rounded-md">
        Request Channel
      </button>
    </div>
  )}
  </div>
</div>

  );
};

export default RequestPermision;
