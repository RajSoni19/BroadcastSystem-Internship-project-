import React from 'react';

//----------------------------------------------------------------- Importing components and icons -----------------------------------------
import EntitySearch from '../../components/admin/EntitySearch';
import arrow from '../../assets/icons/Vector.svg';
import udarrow from '../../assets/icons/updown.svg';
import smallarr from '../../assets/icons/rightarr.svg';
import greatarr from '../../assets/icons/leftarr.svg';
import cdot from '../../assets/icons/table_three_dot.svg';
import Pagination from '../../components/admin/Pagination';

//----------------------------------------------------------------- Array of user objects to populate the table -----------------------------------------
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

//----------------------------------------------------------------- Main functional component starts here -----------------------------------------
const ManageUser = () => {
  return (
    <>
      {/*----------------------------------------------------------------- Outer container with gray background and padding -----------------------------------------*/}
      <div className="w-full bg-gray p-6 font-Montserrat">

        {/*----------------------------------------------------------------- Header with title and back button -----------------------------------------*/}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-medium text-black">Manage Users</h2>
          <div className="flex items-center gap-2 cursor-pointer text-tertiary">
            <img src={arrow} alt="Back" />
            <p className="text-sm font-medium">Back</p>
          </div>
        </div>

        {/*----------------------------------------------------------------- White container with scroll and shadow -----------------------------------------*/}
        <div className="bg-white rounded-xl shadow-md w-full h-[calc(100vh-140px)] overflow-auto p-6">

          {/*----------------------------------------------------------------- Title and "Add User" button section -----------------------------------------*/}
          <div className="flex items-center justify-between mb-4">
            <p className="text-base text-black font-medium">
              Organization: Param Healthcare (10001)
            </p>
            <button className="bg-tertiary text-white text-sm px-5 py-2 rounded-[5px] font-medium">
              + Add User
            </button>
          </div>

          {/*----------------------------------------------------------------- Search and dropdown filter section -----------------------------------------*/}
          <EntitySearch />

          {/*----------------------------------------------------------------- Table container -----------------------------------------*/}
          <div className="relative w-full h-auto overflow-auto mt-4">
            <table className="w-full text-sm text-left text-black">

              {/*----------------------------------------------------------------- Table header with column titles and sort icons -----------------------------------------*/}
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
                    {/* Action column */}
                  </th>
                </tr>
              </thead>

              {/*----------------------------------------------------------------- Table body mapping through users -----------------------------------------*/}
              <tbody>
                {users.map((user, index) => (
                  <tr
                    key={index}
                    className="bg-white text-sm even:bg-tabrow"
                  >
                    {/* Checkbox column */}
                    <td className="p-4">
                      <input type="checkbox" />
                    </td>

                    {/* User details columns */}
                    <td className="p-[10px]">{user.name}</td>
                    <td className="p-[10px]">{user.title}</td>
                    <td className="p-[10px]">{user.email}</td>
                    <td className="p-[10px]">{user.mobile}</td>
                    <td className="p-[10px]">{user.subscribe}</td>

                    {/* Status column with colored dot and label */}
                    <td className="p-[10px]">
                      <span className={`flex items-center gap-2 ${user.status.textColor}`}>
                        <span className={`w-2 h-2 rounded-full ${user.status.color}`}></span>
                        {user.status.label}
                      </span>
                    </td>

                    {/* Action menu with three dots */}
                    <td className="p-4">
                      <div className="w-[20px] h-[20px] rounded-full border border-grey flex items-center justify-center">
                        <img className="w-[20px] h-[20px]" src={cdot} alt="dots" />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>

          {/*----------------------------------------------------------------- Pagination section -----------------------------------------*/}
          <Pagination />
        </div>
      </div>
    </>
  );
};

export default ManageUser;
