import React from 'react';
import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';

//----------------------------------------------------------------- Importing components and icons -----------------------------------------
import EntitySearch from '../../components/admin/EntitySearch';
import arrow from '../../assets/icons/back.svg';
import udarrow from '../../assets/icons/updown.svg';
import smallarr from '../../assets/icons/rightarr.svg';
import greatarr from '../../assets/icons/leftarr.svg';
import cdot from '../../assets/icons/threedots.svg';
import add from '../../assets/icons/addicon.svg';
import Pagination from '../../components/common/Pagination';
import Header from '../../components/admin/header'
import ManageUsersPopup from '../../components/admin/models/ManageUsersPopup';
import EnableAdmin from '../../components/admin/models/EnableAdmin';
import DisableAdmin from '../../components/admin/models/DisableAdmin';
import ChannelPermission from '../../components/admin/models/ChannelPermission';

//----------------------------------------------------------------- Array of user objects to populate the table -----------------------------------------
const users = [
  {
    name: 'Paityn Culhane',
    title: 'Recruiter',
    email: 'troff@gmail.com',
    mobile: '+11234567890',
    subscribe: 'Email',
    status: { label: 'Disable', color: 'bg-orange-500' },
  },
  {
    name: 'Dulce George',
    title: 'Project Manager',
    email: 'ryan@yahoo.com',
    mobile: '+11234567890',
    subscribe: 'SMS, Email',
    status: { label: 'Enable', color: 'bg-green-500' },
  },
  {
    name: 'Tatiana Lubin',
    title: 'HR Manager',
    email: 'talan@gmail.com',
    mobile: '+11234567890',
    subscribe: 'WhatsApp',
    status: { label: 'Enable', color: 'bg-green-500' },
  },
  {
    name: 'Gretchen Dias',
    title: 'Designer',
    email: 'botosh@yahoo.com',
    mobile: '+11234567890',
    subscribe: 'WhatsApp',
    status: { label: 'Pending Approval', color: 'bg-blue-500' },
  },
  {
    name: 'Kierra Dorwart',
    title: 'Software Developer',
    email: 'nolan@gmail.com',
    mobile: '+11234567890',
    subscribe: 'Email',
    status: { label: 'Rejected', color: 'bg-red-500' },
  },
  {
    name: 'Livia Philips',
    title: 'CTO',
    email: 'james@gmail.com',
    mobile: '+11234567890',
    subscribe: 'WhatsApp',
    status: { label: 'Rejected', color: 'bg-red-500' },
  },
  {
    name: 'Skylar Carder',
    title: 'Nurse',
    email: 'brandon@yahoo.com',
    mobile: '+11234567890',
    subscribe: 'SMS',
    status: { label: 'Enable', color: 'bg-green-500' },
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

  const [openIndex, setOpenIndex] = useState(null);
  const [showEnablePopup, setShowEnablePopup] = useState(false);
  const [showDisablePopup, setshowDisablePopup] = useState(false);
  const [showChannelPermission, setShowChannelPermission] = useState(false);

  const [selected, setSelected] = useState([]);


  const allSelected = selected.length === users.length;


  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelected(users.map((_, idx) => idx));
    } else {
      setSelected([]);
    }
  };


  const handleSelect = (idx) => {
    setSelected((prev) =>
      prev.includes(idx)
        ? prev.filter((i) => i !== idx)
        : [...prev, idx]
    );
  };
  return (
    <>
      {/*----------------------------------------------------------------- Outer container with gray background and padding -----------------------------------------*/}
      <div className="w-full bg-gray font-Montserrat">

        {/*----------------------------------------------------------------- Header with title and back button -----------------------------------------*/}
        <Header path='manage_admin' />

        {/*----------------------------------------------------------------- White container with scroll and shadow -----------------------------------------*/}
        <div className="bg-white drop-shadow-[0_30px_50px_rgba(19,23,61,0.08)] h-auto  rounded-lg w-full">

          {/*----------------------------------------------------------------- Title and "Add User" button section -----------------------------------------*/}
          <div className="flex items-center justify-between mb-4 mobile:px-4 mobile:pt-6 tablet:px-8 tablet:pt-8">
            <p className="text-base text-black font-medium ">
              Organization: Param Healthcare (10001)
            </p>

            <Link
              to="/admin/add_users"
              onClick={() => setIsOpen(false)}
              className='mobile:hidden 768:block'
            >
              <button className="bg-tertiary flex gap-1.5   text-white text-lg px-5 py-2 rounded-[5px] font-bold cursor-pointer">
                <img src={add} />
                Add User
              </button>
            </Link>

          </div>

          {/*----------------------------------------------------------------- Search and dropdown filter section -----------------------------------------*/}
          <EntitySearch />

          {/*----------------------------------------------------------------- Table container -----------------------------------------*/}
          <div className="relative mt-4  overflow-scroll">
            <table className="w-full">

              {/*----------------------------------------------------------------- Table header with column titles and sort icons -----------------------------------------*/}
              <thead className="text-lg font-Montserrat   bg-gray text-black">
                <tr>
                  <th className="p-4 font-medium bg-gray flex gap-[15px] sticky z-10 left-0">
                    <input type="checkbox" className='w-5 h-5'
                      checked={allSelected}
                      onChange={handleSelectAll} />

                    <div className="flex items-center gap-1 ">
                      Name
                      <img src={udarrow} className="w-[14.32px] h-[15px]" alt="sort" />
                    </div>
                  </th>
                  <th className="p-4 font-medium">
                    <div className="flex items-center gap-1 whitespace-nowrap">
                      Job Title
                      <img src={udarrow} className="w-[14.32px] h-[15px]" alt="sort" />
                    </div>
                  </th>
                  <th className="p-4 font-medium">
                    <div className="flex items-center gap-1 whitespace-nowrap">
                      Email
                      <img src={udarrow} className="w-[14.32px] h-[15px]" alt="sort" />
                    </div>
                  </th>
                  <th className="p-4 font-medium">
                    <div className="flex items-center gap-1 whitespace-nowrap">
                      Mobile No.
                      <img src={udarrow} className="w-[14.32px] h-[15px]" alt="sort" />
                    </div>
                  </th>
                  <th className="p-4 font-medium">
                    <div className="flex items-center gap-1 whitespace-nowrap">
                      Subscribe
                      <img src={udarrow} className="w-[14.32px] h-[15px]" alt="sort" />
                    </div>
                  </th>
                  <th className="p-4 font-medium">
                    <div className="flex items-center gap-1 whitespace-nowrap">
                      Status
                      <img src={udarrow} className="w-[14.32px] h-[15px]" alt="sort" />
                    </div>
                  </th>
                  <th className="p-4 font-medium">
                    {/*--------------------------------------------- Action column --------------------------------------------*/}
                  </th>
                </tr>
              </thead>

              {/*----------------------------------------------------------------- Table body mapping through users -----------------------------------------*/}
              <tbody>
                {users.map((user, index) => (
                  <tr
                    key={index}
                    className="bg-white text-lg even:bg-tabrow font-normal"
                  >
                    {/*-------------------------------------------------------- Checkbox column-------------------------------------------------- */}
                    <td className={`p-4 gap-[20px] flex sticky left-0 z-10 ${index % 2 === 0 ? "bg-white" : "bg-tabrow"
                      }`}>
                      <input type="checkbox" className='w-5 h-5'
                      checked={selected.includes(index)}
                      onChange={() => handleSelect(index)} />
                      {user.name}
                    </td>
                    <td className="p-[10px]">{user.title}</td>
                    <td className="p-[10px]">{user.email}</td>
                    <td className="p-[10px]">{user.mobile}</td>
                    <td className="p-[10px]">{user.subscribe}</td>

                    {/* Status column with colored dot and label */}
                    <td className="p-[10px]">
                      <span className={`flex items-center gap-2 }`}>
                        <span className={`w-4 h-4 rounded-full ${user.status.color}`}></span>
                        {user.status.label}
                      </span>
                    </td>


                    <td className="p-4 relative">
                      <div
                        onClick={() => {
                          setOpenIndex(index === openIndex ? null : index);
                        }}
                        className="cursor-pointer w-[20px] h-[20px]"
                      >
                        <img src={cdot} alt="menu"/>
                      </div>


                      {openIndex === index && (
                        <ManageUsersPopup
                          isOpen={true}
                          onClose={() => setOpenIndex(null)}
                          onEnableAdmin={() => {
                            setOpenIndex(null);
                            setShowEnablePopup(true);
                          }}
                          onDisableAdmin={() => {
                            setOpenIndex(null);
                            setshowDisablePopup(true);
                          }}
                          onChannelPermission={() => {
                            setOpenIndex(null);
                            setShowChannelPermission(true);
                          }}
                        />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
            {showEnablePopup && (
              <EnableAdmin title={"user"} onClose={() => setShowEnablePopup(false)} />
            )}
            {showDisablePopup && (
              <DisableAdmin title={"user"} onClose={() => setshowDisablePopup(false)} />
            )}
            {showChannelPermission && (
              <ChannelPermission onClose={() => setShowChannelPermission(false)} />
            )}
          </div>

          {/*----------------------------------------------------------------- Pagination section -----------------------------------------*/}
          <Pagination />
        </div>
      </div>
    </>
  );
};

export default ManageUser;
