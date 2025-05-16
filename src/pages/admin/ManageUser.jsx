import React from 'react';
import EntitySearch from '../../components/admin/EntitySearch';
import arrow from '../../assets/icons/Vector.svg';
import udarrow from '../../assets/icons/updown.svg';
import smallarr from '../../assets/icons/rightarr.svg';
import greatarr from '../../assets/icons/leftarr.svg';
import cdot from '../../assets/icons/table_three_dot.svg';
import Pagination from '../../components/admin/Pagination';

// This are the array of objects of users in the table 
const users = [
  {
    name: 'Paityn Culhane',
    title: 'Recruiter',
    email: 'troff@gmail.com',
    mobile: '+11234567890',
    subscribe: 'Email',
    status: { label: 'Disable', color: 'bg-orange-500', textColor: 'text-orange-500' },
  },
  {
    name: 'Dulce George',
    title: 'Project Manager',
    email: 'ryan@yahoo.com',
    mobile: '+11234567890',
    subscribe: 'SMS, Email',
    status: { label: 'Enable', color: 'bg-green-500', textColor: 'text-green-600' },
  },
  {
    name: 'Tatiana Lubin',
    title: 'HR Manager',
    email: 'talan@gmail.com',
    mobile: '+11234567890',
    subscribe: 'WhatsApp',
    status: { label: 'Enable', color: 'bg-green-500', textColor: 'text-green-600' },
  },
  {
    name: 'Gretchen Dias',
    title: 'Designer',
    email: 'botosh@yahoo.com',
    mobile: '+11234567890',
    subscribe: 'WhatsApp',
    status: { label: 'Pending Approval', color: 'bg-blue-500', textColor: 'text-blue-500' },
  },
  {
    name: 'Kierra Dorwart',
    title: 'Software Developer',
    email: 'nolan@gmail.com',
    mobile: '+11234567890',
    subscribe: 'Email',
    status: { label: 'Rejected', color: 'bg-red-500', textColor: 'text-red-600' },
  },
  {
    name: 'Livia Philips',
    title: 'CTO',
    email: 'james@gmail.com',
    mobile: '+11234567890',
    subscribe: 'WhatsApp',
    status: { label: 'Rejected', color: 'bg-red-500', textColor: 'text-red-600' },
  },
  {
    name: 'Skylar Carder',
    title: 'Nurse',
    email: 'brandon@yahoo.com',
    mobile: '+11234567890',
    subscribe: 'SMS',
    status: { label: 'Enable', color: 'bg-green-500', textColor: 'text-green-600' },
  },
  {
    name: 'Paityn Gouse',
    title: 'Accountant',
    email: 'cooper@gmail.com',
    mobile: '+11234567890',
    subscribe: 'SMS',
    status: { label: 'Enable', color: 'bg-green-500', textColor: 'text-green-600' },
  },
  
  
];          

// here the function starts 

const ManageUser = () => {
  return (
    // This is the outer div the big one where the manage users and back button are there 
    <div className="w-full bg-gray-100 p-6 font-[Montserrat]">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Manage Users</h2>
        <div className="flex items-center gap-2 cursor-pointer text-blue-600">
          <img src={arrow} alt="Back" />
          <p className="text-sm font-medium">Back</p>
        </div>
      </div>

      {/* This is the white container */}
      <div className="bg-white rounded-xl shadow-md w-full h-[calc(100vh-140px)] overflow-auto p-6">
        <div className="flex items-center justify-between mb-4"> {/* This is the div for titles of the container */}
          <p className="text-base text-gray-700">
            Organization: Param Healthcare (10001)
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-5 py-2 rounded-[5px] font-medium">
            + Add User
          </button>
        </div>

        {/* This is the entity dropdown and search component */}
        <EntitySearch />

        {/* This is the table div started */}
        <div className="relative w-full h-auto overflow-auto mt-4">
          <table className="w-full text-sm text-left text-gray-700">
                    <thead className="text-xs font-Montserrat font-light bg-gray text-black">
          <tr>
            <th className="p-4">
              <input type="checkbox" />
            </th>
            <th className="p-4">
              <div className="flex items-center gap-1 whitespace-nowrap">
                Name
                <img src={udarrow} className="w-3 h-3" alt="sort" />
              </div>
            </th>

            <th className="p-4">
              <div className="flex items-center gap-1 whitespace-nowrap">
                Job Title
                <img src={udarrow} className="w-3 h-3" alt="sort" />
              </div>
            </th>

            <th className="p-4">
              <div className="flex items-center gap-1 whitespace-nowrap">
                Email
                <img src={udarrow} className="w-3 h-3" alt="sort" />
              </div>
            </th>

            <th className="p-4">
              <div className="flex items-center gap-1 whitespace-nowrap">
                Mobile No.
                <img src={udarrow} className="w-3 h-3" alt="sort" />
              </div>
            </th>

            <th className="p-4">
              <div className="flex items-center gap-1 whitespace-nowrap">
                Subscribe
                <img src={udarrow} className="w-3 h-3" alt="sort" />
              </div>
            </th>

            <th className="p-4">
              <div className="flex items-center gap-1 whitespace-nowrap">
                Status
                <img src={udarrow} className="w-3 h-3" alt="sort" />
              </div>
            </th>

            <th className="p-4">
              <div className="w-[20px] h-[20px] rounded-full border border-gray-400 flex items-center justify-center">
                <img className="w-[20px] h-[20px]" src={cdot} alt="actions" />
              </div>
            </th>
          </tr>
        </thead>
            <tbody>
              {users.map((user, index) => (
                <tr
                  key={index}
                  className="bg-white   text-sm even:bg-tabrow"
                >
                  <td className="p-4">
                    <input type="checkbox" />
                  </td>
                  <td className="p-[10px]">{user.name}</td>
                  <td className="p-[10px]">{user.title}</td>
                  <td className="p-[10px]">{user.email}</td>
                  <td className="p-[10px]">{user.mobile}</td>
                  <td className="p-[10px]">{user.subscribe}</td>
                  <td className="p-[10px]">
                    <span className={`flex items-center gap-2 ${user.status.textColor}`}>
                      <span className={`w-2 h-2 rounded-full ${user.status.color}`}></span>
                      {user.status.label}
                    </span>
                  </td>
                  <td className='p-4'>
                    <div className="w-[20px] h-[20px] rounded-full border border-gray-400 flex items-center justify-center">
                    <img className="w-[20px] h-[20px]" src={cdot} alt="dots" />
                  </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* This is the footer div */}
        <Pagination/>
      </div>
    </div>
  );
};

export default ManageUser;
