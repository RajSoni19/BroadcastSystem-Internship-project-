import React, { useState, useRef } from 'react';
import EntitySearch from '../../components/admin/EntitySearch';
import arrow from '../../assets/icons/back.svg';
import udarrow from '../../assets/icons/updown.svg';
import smallarr from '../../assets/icons/rightarr.svg';
import greatarr from '../../assets/icons/leftarr.svg';
import cdot from '../../assets/icons/threedots.svg';
import ManageAdminPopup from '../../components/admin/models/ManageAdminPopup';
import EnableAdmin from '../../components/admin/models/EnableAdmin';
import DisableAdmin from '../../components/admin/models/DisableAdmin';

// This are the array of objects of users in the table 
const users = [
    {
        Admin_Name: 'Jaydon Toriff',
        Organization_Name: 'Param Healthcara',
        Job_Title: 'Admin',
        Organization_ID: '10001',
        Balance: '$55.25',
        No_of_Users: '50',
        status: { label: 'Disable', color: 'bg-red', textColor: 'text-grey' },
    },
    {
        Admin_Name: 'Ryan Culhane',
        Organization_Name: 'Param Wellness',
        Job_Title: 'Project Manager',
        Organization_ID: '10002',
        Balance: '$96.00',
        No_of_Users: '150',
        status: { label: 'Enable', color: 'bg-green', textColor: 'text-grey' },
    },
    {
        Admin_Name: 'Talan Gouse',
        Organization_Name: 'Param Consultancy',
        Job_Title: 'HR Manager',
        Organization_ID: '10003',
        Balance: '$20.15',
        No_of_Users: '1150',
        status: { label: 'Enable', color: 'bg-green', textColor: 'text-grey' },
    },
    {
        Admin_Name: 'Talan Botosh',
        Organization_Name: 'Param Healthcare',
        Job_Title: 'Desginer',
        Organization_ID: '10004',
        Balance: '$69.25',
        No_of_Users: '500',
        status: { label: 'Enable', color: 'bg-green', textColor: 'text-grey' },
    },
    {
        Admin_Name: 'Nolan Franci',
        Organization_Name: 'Param Swasthya',
        Job_Title: 'Software Developer',
        Organization_ID: '10005',
        Balance: '$75.36',
        No_of_Users: '650',
        status: { label: 'Disable', color: 'bg-red', textColor: 'text-grey' },
    },
    {
        Admin_Name: 'James Chulhane',
        Organization_Name: 'Param Wellness',
        Job_Title: 'CTO',
        Organization_ID: '10006',
        Balance: '$79.56',
        No_of_Users: '423',
        status: { label: 'Disable', color: 'bg-red', textColor: 'text-grey' },
    },

];



const ManageAdmin = () => {
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [showEnablePopup, setShowEnablePopup] = useState(false);
    const [showDisablePopup, setshowDisablePopup] = useState(false);
    const [openIndex, setOpenIndex] = useState(null);
    // const iconRefs = useRef([]);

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
        <div className="w-full bg-gray  font-[Montserrat]">
            {/*-----------Header with title and back button-------------*/}
            <div className="relative h-18 ">
                <p className="absolute text-2xl mt-7 font-medium">Manage Admin</p>
            </div>

            {/*-----------White content container with shadow and rounded corners-------------*/}
            <div className="bg-white shadow-md py-[2%]   relative rounded-[16px] border border-white">
                {/*-----------Entity search dropdown and search bar-------------*/}
                    <EntitySearch />
                

                {/*-----------Table displaying admin users-------------*/}
                <div className="relative flex flex-col w-full h-auto overflow-auto mt-4">
                    <table className=" w-full font-normal  text-lg text-left text-black">
                        <thead className="  text-lg uppercase bg-gray text-black">
                            <tr>
                                {/*-----------Table headings with up/down arrow icons-------------*/}
                                <th className="font-medium p-4 flex gap-[15px] sticky z-10 left-0 bg-gray">
                                    <input
                                        type="checkbox"
                                        className="accent-primary border-2 border-primary rounded focus:ring-primary"
                                        checked={allSelected}
                                        onChange={handleSelectAll}
                                    />
                                    <div className=" flex items-center gap-1">
                                        Admin Name
                                        <img src={udarrow} className="w-3 h-3 inline-block align-middle" />
                                    </div>
                                </th>
                                <th className="font-medium p-4 whitespace-nowrap">
                                    <div className="flex items-center gap-1">
                                        Organization Name
                                        <img src={udarrow} className="w-3 h-3 inline-block align-middle" />
                                    </div>
                                </th>
                                <th className="font-medium p-4">
                                    <div className="flex items-center gap-1">
                                        Job Title
                                        <img src={udarrow} className="w-3 h-3 inline-block align-middle" />
                                    </div>
                                </th>
                                <th className="font-medium p-4 whitespace-nowrap">
                                    <div className="flex items-center gap-1">
                                        Organization ID
                                        <img src={udarrow} className="w-3 h-3 inline-block align-middle" />
                                    </div>
                                </th>
                                <th className="font-medium p-4">
                                    <div className="flex items-center gap-1">
                                        Balance
                                        <img src={udarrow} className="w-3 h-3 inline-block align-middle" />
                                    </div>
                                </th>
                                <th className="font-medium p-4 whitespace-nowrap">
                                    <div className="flex items-center gap-1">
                                        No. of Users
                                        <img src={udarrow} className="w-3 h-3 inline-block align-middle" />
                                    </div>
                                </th>
                                <th className="font-medium p-4">
                                    <div className="flex items-center gap-1">
                                        Status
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
                                    className="bg-white even:bg-tabrow"
                                >
                                    {/*-----------Checkbox column-------------*/}
                                    <td className={`p-4 gap-[20px] flex sticky left-0 z-10 ${index % 2 === 0 ? "bg-white" : "bg-tabrow"
                                        }`}>
                                        <input
                                            type="checkbox"
                                            className="accent-primary border-2 border-primary rounded focus:ring-primary"
                                            checked={selected.includes(index)}
                                            onChange={() => handleSelect(index)}
                                        />
                                        {user.Admin_Name}
                                    </td>
                                    {/*-----------Admin Name column-------------*/}
                                    {/*-----------Organization Name column-------------*/}
                                    <td className="p-[10px]">{user.Organization_Name}</td>
                                    {/*-----------Job Title column-------------*/}
                                    <td className="p-[10px]">{user.Job_Title}</td>
                                    {/*-----------Organization ID column-------------*/}
                                    <td className="p-[10px]">{user.Organization_ID}</td>
                                    {/*-----------Balance column-------------*/}
                                    <td className="p-[10px]">{user.Balance}</td>
                                    {/*-----------No. of Users column-------------*/}
                                    <td className="p-[10px]">{user.No_of_Users}</td>
                                    {/*-----------Status column-------------*/}
                                    <td className="p-[10px]">
                                        <span className={`flex items-center gap-2 ${user.status.textColor}`}>
                                            <span className={`w-[16px] h-[16px] rounded-full ${user.status.color}`}></span>
                                            {user.status.label}
                                        </span>
                                    </td>
                                    {/*-----------Three-dot menu column-------------*/}
                                    <td className='p-4 '>
                                        <div
                                            onClick={() => {
                                                setOpenIndex(index === openIndex ? null : index);
                                            }}
                                            className="cursor-pointer"
                                        >
                                            <img src={cdot} alt="menu" className="w-[20px] h-[20px]" />
                                        </div>

                                        {openIndex === index && (
                                            <ManageAdminPopup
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
                                            />

                                        )}

                                    </td>
                                </tr>
                            ))}
                        </tbody>
                        {showEnablePopup && (
                            <EnableAdmin title={"admin"} onClose={() => setShowEnablePopup(false)} />
                        )}
                        {showDisablePopup && (
                            <DisableAdmin title={"admin"} onClose={() => setshowDisablePopup(false)} />
                        )}
                    </table>
                </div>

                {/*-----------Footer with pagination and entry count-------------*/}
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

export default ManageAdmin;
