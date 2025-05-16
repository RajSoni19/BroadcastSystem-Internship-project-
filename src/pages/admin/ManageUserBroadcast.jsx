import React, { useState } from 'react';
import EntitySearch from '../../components/admin/EntitySearch';
import arrow from '../../assets/icons/Vector.svg';
import udarrow from '../../assets/icons/updown.svg';
import smallarr from '../../assets/icons/rightarr.svg';
import greatarr from '../../assets/icons/leftarr.svg';
import dot from '../../assets/icons/threedots.svg';
import Dropdown from '../../components/admin/Dropdown';

// This is the array of objects of users in the table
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
    // State to manage selected checkboxes
    const [selected, setSelected] = useState([]);

    // Check if all are selected
    const allSelected = selected.length === users.length;

    // Handle select all
    const handleSelectAll = (e) => {
        if (e.target.checked) {
            setSelected(users.map((_, idx) => idx));
        } else {
            setSelected([]);
        }
    };

    // Handle individual select
    const handleSelect = (idx) => {
        setSelected((prev) =>
            prev.includes(idx)
                ? prev.filter((i) => i !== idx)
                : [...prev, idx]
        );
    };

    return (
        // Outer container for the page
        <div className="w-full bg-gray p-6 font-[Montserrat]">
            {/* Header with title and back button */}
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-800">Grant Broadcast List Permission</h2>
                <div className="flex items-center gap-2 cursor-pointer text-grey-700">
                    <img src={arrow} alt="Back" />
                    <p className="text-sm font-medium">Back</p>
                </div>
            </div>

            {/* White content container with shadow and rounded corners */}
            <div className="bg-white rounded-xl shadow-md w-full h-[calc(100vh-140px)] overflow-auto p-6">
                {/* User info and permission dropdown row */}
                <div className="flex items-center justify-between mb-4">
                    <p className="text-base text-gray-700">
                        User Name: Paityn Culhane
                    </p>
                    <Dropdown label="Permisssion" />
                </div>

                {/* Entity search dropdown and search bar */}
                <EntitySearch />

                {/* Table displaying broadcast permissions */}
                <div className="relative flex flex-col w-full h-auto overflow-auto mt-4">
                    <table className="w-full text-sm text-left text-gray-700">
                        <thead className="text-xs uppercase bg-gray text-gray-700 border-b">
                            <tr>
                                {/* Table headings with up/down arrow icons */}
                                <th className="p-4">
                                    <input
                                        type="checkbox"
                                        className="accent-primary border-2 border-primary rounded focus:ring-primary"
                                        checked={allSelected}
                                        onChange={handleSelectAll}
                                    />
                                </th>
                                <th className="p-4">
                                    <div className="flex items-center gap-1">
                                        BroadCast Permission
                                        <img src={udarrow} className="w-3 h-3 inline-block align-middle" />
                                    </div>
                                </th>
                                <th className="p-4">
                                    <div className="flex items-center gap-1">
                                        Channel Permission
                                        <img src={udarrow} className="w-3 h-3 inline-block align-middle" />
                                    </div>
                                </th>
                                <th className="p-4">
                                    <div className="flex items-center gap-1">
                                        Start Date
                                        <img src={udarrow} className="w-3 h-3 inline-block align-middle" />
                                    </div>
                                </th>
                                <th className="p-4">
                                    <div className="flex items-center gap-1">
                                        End Date
                                        <img src={udarrow} className="w-3 h-3 inline-block align-middle" />
                                    </div>
                                </th>
                                <th className="p-4">
                                    <div className="flex items-center gap-1">
                                        Access Status
                                        <img src={udarrow} className="w-3 h-3 inline-block align-middle" />
                                    </div>
                                </th>
                                <th className="p-4 bg-gray"> </th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user, index) => (
                                <tr
                                    key={index}
                                    className="bg-white text-sm even:bg-tabrow"
                                >
                                    {/* Checkbox column */}
                                    <td className="p-4">
                                        <input
                                            type="checkbox"
                                            className="accent-primary border-2 border-primary rounded focus:ring-primary"
                                            checked={selected.includes(index)}
                                            onChange={() => handleSelect(index)}
                                        />
                                    </td>
                                    {/* Broadcast Channel column */}
                                    <td className="p-[10px]">{user.Broadcast_Channel}</td>
                                    {/* Channel Permission column */}
                                    <td className="p-[10px]">{user.Channel_Permission}</td>
                                    {/* Start Date column */}
                                    <td className="p-[10px]">{user.Start_Date}</td>
                                    {/* End Date column */}
                                    <td className="p-[10px]">{user.End_Date}</td>
                                    {/* Access Status column */}
                                    <td className="p-[10px]">
                                        <span className={`flex items-center gap-2 ${user.Access_Status.textColor}`}>
                                            <span className={`w-2 h-2 rounded-full ${user.Access_Status.color}`}></span>
                                            {user.Access_Status.label}
                                        </span>
                                    </td>
                                    {/* Three-dot menu column */}
                                    <td className="p-4">
                                        <div>
                                            <img className="w-[20px] h-[20px]" src={dot} alt="dots" />
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Footer with pagination and entry count */}
                <div className="flex justify-between items-center mt-6 text-sm text-gray-600">
                    <div>Showing 1 to 5 of 5 entries</div>
                    <div className="flex items-center gap-2">
                        <img src={greatarr} className="w-4 h-4 cursor-pointer" />
                        <button className="w-6 h-6 rounded bg-primary text-white text-sm">1</button>
                        <button className="w-6 h-6 rounded hover:bg-gray text-sm">2</button>
                        <button className="w-6 h-6 rounded hover:bg-gray text-sm">3</button>
                        <span>...</span>
                        <button className="w-6 h-6 rounded hover:bg-gray text-sm">5</button>
                        <img src={smallarr} className="w-4 h-4 cursor-pointer" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ManageUserBroadcast;
