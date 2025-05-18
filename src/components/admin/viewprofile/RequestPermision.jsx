import React, { useState } from 'react';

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
    <div className="p-8 max-w-3xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Permission Type</h2>
      <div className="flex space-x-6 mb-6">
        <label className="flex items-center space-x-2">
          <input
            type="radio"
            name="permissionType"
            value="broadcast"
            checked={permissionType === 'broadcast'}
            onChange={() => setPermissionType('broadcast')}
            className="form-radio text-blue-600"
          />
          <span>Broadcast List Permission</span>
        </label>
        <label className="flex items-center space-x-2">
          <input
            type="radio"
            name="permissionType"
            value="channel"
            checked={permissionType === 'channel'}
            onChange={() => setPermissionType('channel')}
            className="form-radio text-blue-600"
          />
          <span>Channel Permission</span>
        </label>
      </div>

      {permissionType === 'broadcast' ? (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold">Broadcast List Permission</h3>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Department</label>
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full border border-gray-300 rounded px-4 py-2"
            >
              <option value="Param Wellness">Param Wellness</option>
              {/* Add more departments if needed */}
            </select>
          </div>
          <button className="bg-blue-600 text-white px-6 py-2 rounded">
            Request Broadcast List
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold">Channel Permission</h3>
          <p className="text-blue-600">Current Channel: SMS</p>
          <div className="flex items-center space-x-6">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                name="email"
                checked={channels.email}
                onChange={handleChannelChange}
                className="form-checkbox text-blue-600"
              />
              <span>Email</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                name="whatsapp"
                checked={channels.whatsapp}
                onChange={handleChannelChange}
                className="form-checkbox text-blue-600"
              />
              <span>WhatsApp</span>
            </label>
          </div>
          <button className="bg-blue-600 text-white px-6 py-2 rounded">
            Request Channel
          </button>
        </div>
      )}
    </div>
  );
};

export default RequestPermision;
