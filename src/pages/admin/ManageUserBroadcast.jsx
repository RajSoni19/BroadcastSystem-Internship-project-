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
import Header from '../../components/admin/header';
import Pagination from '../../components/common/Pagination'
import EmailTemplatesDropdown from '../../components/admin/templetes/EmailTemplatesDropdown';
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
            <div className='tablet:px-3.5 mobile:px-3 laptop:px-1 text-[clamp(18px,2.1vw,24px)]'>
                <Header left='View Permission' path={'manage_users'} />
            </div>

            {/* White content container with shadow and rounded corners */}
            <div className="bg-white drop-shadow-[0_30px_50px_rgba(19,23,61,0.08)] py-[1%]   relative rounded-[16px] border border-white ">
                {/* User info and permission dropdown row */}
                <div className="laptop:flex items-center justify-between mb-16 w-full px-6 tablet:flex mobile:space-y-5 ">
                    <p className="  font-medium w-full text-[clamp(16px,2.1vw,18px)] ">
                        User Name: Paityn Culhane
                    </p>
                  
                    <EmailTemplatesDropdown
                  label="Broadcast Permission"
                  options={["Broadcast Permission", "Channel Permission"]}
                />
                </div>

                {/* Entity search dropdown and search bar */}
                
                    <EntitySearch />
                


                {/* Table displaying broadcast permissions */}
                <div className="relative mt-4 overflow-scroll">
                    <table className="w-full font-normal  text-lg text-left text-black">
                        <thead className="  text-lg  bg-gray text-black border-b">
                            <tr>
                                {/* Table headings with up/down arrow icons */}
                                <th className="font-medium p-4  bg-gray flex gap-[15px] sticky z-10 left-0">

                                    <input
                                        type="checkbox"
                                        className="accent-primary border-2 border-primary rounded focus:ring-primary "
                                        checked={allSelected}
                                        onChange={handleSelectAll}
                                    />


                                    <div className="flex items-center gap-1 ">
                                        BroadCast Permission
                                        <img src={udarrow} className="w-[14.32px] h-[15px] inline-block align-middle" />
                                    </div>
                                </th>
                                <th className="font-medium  p-4">
                                    <div className="flex items-center gap-1 whitespace-nowrap ">
                                        Channel Permission
                                        <img src={udarrow} className="w-[14.32px] h-[15px] inline-block align-middle" />
                                    </div>
                                </th>
                                <th className="font-medium p-4">
                                    <div className="flex items-center gap-1 whitespace-nowrap">
                                        Start Date
                                        <img src={udarrow} className="w-[14.32px] h-[15px] inline-block align-middle" />
                                    </div>
                                </th>
                                <th className="font-medium p-4">
                                    <div className="flex items-center gap-1 whitespace-nowrap">
                                        End Date
                                        <img src={udarrow} className="w-[14.32px] h-[15px] inline-block align-middle" />
                                    </div>
                                </th>
                                <th className="font-medium p-4">
                                    <div className="flex items-center gap-1 whitespace-nowrap">
                                        Access Status
                                        <img src={udarrow} className="w-[14.32px] h-[15px] inline-block align-middle" />
                                    </div>
                                </th>
                                <th className="font-medium p-4 bg-gray"> </th>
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
                                        <div className='w-[20px] h-[20px]'>  
                                        <img
                                            className=" cursor-pointer"
                                            src={dot}
                                            alt="dots"
                                            onClick={() =>
                                                setDropdownOpenIndex(index === dropdownOpenIndex ? null : index)
                                            }
                                        />
                                        </div>
                                        {dropdownOpenIndex === index && (
                                            <>
                                            <div
                                             className="fixed inset-0 z-40"
                              onClick={() => setDropdownOpenIndex(null)}
                                            ></div>
                                            <div
                              className="absolute right-0 mt-2 z-50"
                              onClick={(e) => e.stopPropagation()}
                            >
                                            <DropDownViewBroadcast
                                                onRevokeClick={() => {
                                                    setShowRevokePopup(true);
                                                    setDropdownOpenIndex(null);
                                                }}
                                                onPermit={() => {
                                                    setShowPermitPopup(true);
                                                    setDropdownOpenIndex(null);
                                                }}
                                            />
                            </div>
                            </>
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
               <Pagination/>
            </div>
        </div>
    );
};

export default ManageUserBroadcast;
