import React, { useState } from 'react';
import EntitySearch from '../../components/admin/EntitySearch';
import arrow from '../../assets/icons/back.svg';
import udarrow from '../../assets/icons/updown.svg';
import smallarr from '../../assets/icons/rightarr.svg';
import greatarr from '../../assets/icons/leftarr.svg';
import dot from '../../assets/icons/threedots.svg';
import Dropdown from '../../components/admin/Dropdown';
import DropDownViewBroadcast from '../../components/admin/models/DropDownViewBroadcast'
import RevokePermission from '../../components/admin/models/RevokePermission';
import UpdateBroadcastPermission from '../../components/admin/models/UpdateBroadcastPermission';
import Header from '../../components/admin/Header';

/*--------- This is the array of objects of users in the table------------*/
const users = [
    {
        Broadcast_Channel: 'Test 1',
        Channel_Permission: 'SMS',
        Start_Date: '2022-01-30',
        End_Date: '2022-01-31',
        Access_Status: { label: 'Granted', color: 'bg-green', textColor: 'text-grey' },
    },
    {
        Broadcast_Channel: 'Demo List',
        Channel_Permission: 'Email',
        Start_Date: '2022-05-30',
        End_Date: '2022-05-30',
        Access_Status: { label: 'Disable', color: 'bg-red', textColor: 'text-grey' },
    },
];

const ManageUserBroadcast = () => {

    const [dropdownOpenIndex, setDropdownOpenIndex] = useState(null);
    const [showRevokePopup, setShowRevokePopup] = useState(false);
    const [showPermitPopup, setShowPermitPopup] = useState(false);


    /*------- State to manage selected checkboxes----------*/
    const [selected, setSelected] = useState([]);

    /*----------- Check if all are selected------------*/
    const allSelected = selected.length === users.length;

    /*--------------- Handle select all----------------*/
    const handleSelectAll = (e) => {
        if (e.target.checked) {
            setSelected(users.map((_, idx) => idx));
        } else {
            setSelected([]);
        }
    };

    /*------------ Handle individual select-----------------*/
    const handleSelect = (idx) => {
        setSelected((prev) =>
            prev.includes(idx)
                ? prev.filter((i) => i !== idx)
                : [...prev, idx]
        );
    };

    return (
        /*--- Outer container for the page----*/
        <div className="w-full   font-[Montserrat]">
            {/* Header with title and back button */}
            <Header left='View Permission' path={'manage_users'}/>

            {/* White content container with shadow and rounded corners */}
            <div className="bg-white shadow-md py-[1%]   relative rounded-[16px] border border-white ">
                {/* User info and permission dropdown row */}
                <div className="flex items-center justify-between mb-16 w-full px-6">
                    <p className="text-lg text-black font-medium w-full  ">
                        User Name: Paityn Culhane
                    </p>
                    <Dropdown label="Permisssion" dropdownwidth='w-full'/>
                </div>

                {/* Entity search dropdown and search bar */}
                <div className='px-[1.5%] mb-[2%]'>
                <EntitySearch />
                </div>
                

                {/* Table displaying broadcast permissions */}
                <div className="relative mt-4 overflow-scroll">
                    <table className="w-full font-normal  text-lg text-left text-black">
                        <thead className="font-medium  text-lg  bg-gray text-black border-b">
                            <tr>
                                {/* Table headings with up/down arrow icons */}
                               <th className="p-4  bg-gray flex gap-[15px] sticky z-10 left-0">

                                    <input
                                        type="checkbox"
                                        className="accent-primary border-2 border-primary rounded focus:ring-primary w-5 h-5"
                                        checked={allSelected}
                                        onChange={handleSelectAll}
                                    />
                                
                               
                                    <div className="flex items-center gap-1 ">
                                        BroadCast Permission
                                        <img src={udarrow} className="w-[14.32px] h-[15px] inline-block align-middle" />
                                    </div>
                                </th>
                                <th className="p-4">
                                    <div className="flex items-center gap-1 whitespace-nowrap ">
                                        Channel Permission
                                        <img src={udarrow} className="w-[14.32px] h-[15px] inline-block align-middle" />
                                    </div>
                                </th>
                                <th className="p-4">
                                    <div className="flex items-center gap-1 whitespace-nowrap">
                                        Start Date
                                        <img src={udarrow} className="w-[14.32px] h-[15px] inline-block align-middle" />
                                    </div>
                                </th>
                                <th className="p-4">
                                    <div className="flex items-center gap-1 whitespace-nowrap">
                                        End Date
                                        <img src={udarrow} className="w-[14.32px] h-[15px] inline-block align-middle" />
                                    </div>
                                </th>
                                <th className="p-4">
                                    <div className="flex items-center gap-1 whitespace-nowrap">
                                        Access Status
                                        <img src={udarrow} className="w-[14.32px] h-[15px] inline-block align-middle" />
                                    </div>
                                </th>
                                <th className="p-4 bg-gray"> </th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user, index) => (
                                <tr
                                    key={index}
                                    className="bg-white  even:bg-tabrow"
                                >
                                    {/* Checkbox column */}
                                   <td className={`p-4 gap-[20px] flex sticky left-0 z-10 ${index % 2 === 0 ? "bg-white" : "bg-tabrow"
                      }`}>

                                        <input
                                            type="checkbox"
                                            className="accent-primary border-2 border-primary rounded focus:ring-primary"
                                            checked={selected.includes(index)}
                                            onChange={() => handleSelect(index)}
                                        />
                                        {user.Broadcast_Channel}
                                    </td>
                                   
                                    
                                    {/* Channel Permission column */}
                                    <td className="p-[10px]">{user.Channel_Permission}</td>
                                    {/* Start Date column */}
                                    <td className="p-[10px]">{user.Start_Date}</td>
                                    {/* End Date column */}
                                    <td className="p-[10px]">{user.End_Date}</td>
                                    {/* Access Status column */}
                                    <td className="p-[10px]">
                                        <span className={`flex items-center gap-2 ${user.Access_Status.textColor}`}>
                                            <span className={`w-[16px] h-[16px] rounded-full ${user.Access_Status.color}`}></span>
                                            {user.Access_Status.label}
                                        </span>
                                    </td>
                                    {/* Three-dot menu column */}
                                    <td className="p-4 relative">
                                        <img
                                            className="w-[20px] h-[20px] cursor-pointer"
                                            src={dot}
                                            alt="dots"
                                            onClick={() =>
                                                setDropdownOpenIndex(index === dropdownOpenIndex ? null : index)
                                            }
                                        />
                                        {dropdownOpenIndex === index && (
                                            <DropDownViewBroadcast
                                                onRevokeClick={() => {
                                                    setShowRevokePopup(true);
                                                    setDropdownOpenIndex(null);
                                                }}
                                                onPermit={()=>{
                                                    setShowPermitPopup(true);
                                                    setDropdownOpenIndex(null);
                                                }}
                                            />
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {showRevokePopup && (
                        <RevokePermission onClose={() => setShowRevokePopup(false)} />
                    )}
                    {showPermitPopup && (
                        <UpdateBroadcastPermission onClose={() => setShowPermitPopup(false)} />
                    )}
                    

                </div>

                {/* Footer with pagination and entry count */}
               <div className="flex justify-between items-center mt-6 text-base font-normal text-dgrey p-4 px-8">
                                  <div>Showing 1 to 5 of 5 entries</div>
                                  <div className="flex items-center gap-6">
                                      <img src={greatarr} className="w-4 h-4 cursor-pointer" />
                                      <button className="w-6 h-6 rounded bg-primary text-white text-base">1</button>
                                      <button className="w-6 h-6 rounded hover:bg-gray text-base">2</button>
                                      <button className="w-6 h-6 rounded hover:bg-gray text-base">3</button>
                                      <span>...</span>
                                      <button className="w-6 h-6 rounded hover:bg-gray text-base">5</button>
                                      <img src={smallarr} className="w-4 h-4 cursor-pointer" />
                                  </div>
                              </div>
            </div>
        </div>
    );
};

export default ManageUserBroadcast;
