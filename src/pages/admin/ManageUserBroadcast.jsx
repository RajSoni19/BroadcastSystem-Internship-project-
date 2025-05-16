import React, { useState } from 'react';
import EntitySearch from '../../components/admin/EntitySearch';
import arrow from '../../assets/icons/Vector.svg';
import udarrow from '../../assets/icons/updown.svg';
import smallarr from '../../assets/icons/rightarr.svg';
import greatarr from '../../assets/icons/leftarr.svg';
import dot from '../../assets/icons/threedots.svg';

// This are the array of objects of users in the table 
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

// here the function starts 

const ManageUserBroadcast = () => {
    /*--------State to manage selected checkboxes-------*/
    const [selected, setSelected] = useState([]);

    /*-------Check if all are selected-------*/
    const allSelected = selected.length === users.length;

    /*------Handle select all-----------*/
    const handleSelectAll = (e) => {
        if (e.target.checked) {
            setSelected(users.map((_, idx) => idx));
        } else {
            setSelected([]);
        }
    };

    /*--------Handle individual select-------*/
    const handleSelect = (idx) => {
        setSelected((prev) =>
            prev.includes(idx)
                ? prev.filter((i) => i !== idx)
                : [...prev, idx]
        );
    };

    return (
        /*-----This is the outer div the big one where Grant Broadcast List Permission and back button are there---*/
        <div className="w-full bg-gray p-6 font-[Montserrat]">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-800">Grant Broadcast List Permission</h2>
                <div className="flex items-center gap-2 cursor-pointer text-grey-700">
                    <img src={arrow} alt="Back" />
                    <p className="text-sm font-medium">Back</p>
                </div>
            </div>

            {/* This is the white container */}
            <div className="bg-white rounded-xl shadow-md w-full h-[calc(100vh-140px)] overflow-auto p-6">
                <div className="flex items-center justify-between mb-4"> {/* This is the div for titles of the container */}
                    <p className="text-base text-gray-700">
                        User Name: Paityn Culhane
                    </p>
                    <div className='relative w-2xl '>
                        {/*----- Permission  Dropdown menu ----*/}
                        <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-sm text-grey-700 duration-300">Permission</label>
                        <select as="select" className="w-full border rounded px-[1%] py-[1%] ">
                            <option value="">Broadcast Permission</option>
                            <option value="type1">Type 1</option>
                            <option value="type2">Type 2</option>
                        </select>

                    </div>

                </div>

                {/* This is the entity dropdown and search component */}
                <EntitySearch />

                {/* This is the table div started */}
                <div className=" relative flex flex-col w-full h-auto overflow-auto mt-4">
                    <table className=" w-full text-sm text-left text-gray-700">
                        <thead className="  text-xs uppercase bg-gray text-gray-700 border-b">
                            <tr>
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
                                <th className="p-4 bg-gray">    </th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user, index) => (
                                <tr
                                    key={index}
                                    className="bg-white   text-sm even:bg-tabrow"
                                >
                                    <td className="p-4">
                                        <input
                                            type="checkbox"
                                            className="accent-primary border-2 border-primary rounded focus:ring-primary"
                                            checked={selected.includes(index)}
                                            onChange={() => handleSelect(index)}
                                        />
                                    </td>
                                    <td className="p-[10px]">{user.Broadcast_Channel}</td>
                                    <td className="p-[10px]">{user.Channel_Permission}</td>
                                    <td className="p-[10px]">{user.Start_Date}</td>
                                    <td className="p-[10px]">{user.End_Date}</td>
                                    <td className="p-[10px]">
                                        <span className={`flex items-center gap-2 ${user.Access_Status.textColor}`}>
                                            <span className={`w-2 h-2 rounded-full ${user.Access_Status.color}`}></span>
                                            {user.Access_Status.label}
                                        </span>
                                    </td>
                                    <td className='p-4 '>
                                        <div>
                                            <img className="w-[20px] h-[20px]" src={dot} alt="dots" />
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* This is the footer div */}
                <div className=" flex justify-between items-center mt-6 text-sm text-gray-600">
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
