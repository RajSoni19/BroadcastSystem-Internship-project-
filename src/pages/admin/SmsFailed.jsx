import React, { useState } from 'react';
import EntitySearch from '../../components/admin/EntitySearch';
import Header from '../../components/admin/header.jsx';
import arrow from '../../assets/icons/back.svg';
import udarrow from '../../assets/icons/updown.svg';
import smallarr from '../../assets/icons/rightarr.svg';
import greatarr from '../../assets/icons/leftarr.svg';
import dot from '../../assets/icons/threedots.svg';
import Dropdown from '../../components/admin/Dropdown.jsx'
import exportIcon from '../../assets/icons/Export.svg';
import ExportExcelPopupSent from '../../components/admin/models/ExportExcelPopupSent.jsx';

// {/*-----------Array of objects for users in the failed SMS table-------------*/}
const users = [
    {
        Name: 'Charlie Herwitz',
        To: { label: '+11234567890', textColor: 'text-red' },
        Whom: 'All',
        Message: 'Hello, draft message draft',
        Error_code: '21211',
        DateTime: 'Nov. 2, 2022, 4:45 pm',
        Status: { label: 'Failed', color: 'bg-red', textColor: 'text-grey' },
    },
    {
        Name: 'Marley Dorwart',
        To: { label: '+11234567890', textColor: 'text-black' },
        Whom: 'All',
        Message: 'Hello, draft message draft',
        Error_code: '14529',
        DateTime: 'Nov. 2, 2022, 4:45 pm',
        Status: { label: 'Failed', color: 'bg-red', textColor: 'text-grey' },
    },
];

// {/*-----------Main component for the SMS Failed page-------------*/}
const SmsFailed = () => {
    const [showPopup, setShowPopup] = useState(false);
    return (
        <div className="w-full bg-gray font-[Montserrat]">
            {/*-----------Header with title and back button-------------*/}
            <Header left='SMS Failed' />

            {/*-----------White content container with shadow and rounded corners-------------*/}
            <div className="bg-white shadow-md py-[1%]   relative rounded-[16px] border border-white">
                {/*-----------Dropdown and Export Excel button row-------------*/}
                <div className="flex items-center justify-between mb-11 px-6">
                    <Dropdown label="Whom to Send " />
                    <button onClick={() => setShowPopup(true)}
                        className="flex items-center gap-2 border border-blue text-blue px-4 py-2 rounded-md font-medium cursor-pointer text-lg">
                        <img src={exportIcon} alt="export" className="w-4 h-4" />
                        Export Excel
                    </button>
                </div>

                {/*-----------Entity search dropdown and search bar-------------*/}
                <div className='px-[1.5%] mb-[2%]'>
                    <EntitySearch />
                </div>

                {/*-----------Table displaying failed SMS data-------------*/}
                <div className=" relative flex flex-col w-full h-auto overflow-auto mt-4">
                    <table className="w-full font-normal  text-lg text-left text-black">
                        <thead className="font-medium  text-lg  bg-gray text-black border-b">
                            <tr>
                                {/*-----------Table headings with up/down arrow icons-------------*/}
                                <th className="px-4 py-1">
                                    <div className="flex items-center gap-1">
                                        Name
                                        <img src={udarrow} className="w-[14.32px] h-[15px] inline-block align-middle" />
                                    </div>
                                </th>
                                <th className="px-4 py-1 ">
                                    <div className="flex items-center gap-1">
                                        To
                                        <img src={udarrow} className="w-[14.32px] h-[15px] inline-block align-middle" />
                                    </div>
                                </th>
                                <th className="px-4 py-1 whitespace-nowrap">
                                    <div className="flex items-center gap-1">
                                        Whom To Send
                                        <img src={udarrow} className="w-[14.32px] h-[15px] inline-block align-middle" />
                                    </div>
                                </th>
                                <th className="px-4 py-1  ">
                                    <div className="flex items-center gap-1">
                                        Message
                                        <img src={udarrow} className="w-[14.32px] h-[15px] inline-block align-middle" />
                                    </div>
                                </th>
                                <th className="px-4 py-1">
                                    <div className="flex items-center gap-1">
                                        Error Code
                                        <img src={udarrow} className="w-[14.32px] h-[15px] inline-block align-middle" />
                                    </div>
                                </th>
                                <th className="px-4 py-1">
                                    <div className="flex items-center gap-1">
                                        Date/Time
                                        <img src={udarrow} className="w-[14.32px] h-[15px] inline-block align-middle" />
                                    </div>
                                </th>
                                <th className="px-4 py-1">
                                    <div className="flex items-center gap-1">
                                        Status
                                        <img src={udarrow} className="w-[14.32px] h-[15px] inline-block align-middle" />
                                    </div>
                                </th>
                                <th className='px-4 py-1'></th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user, index) => (
                                <tr
                                    key={index}
                                    className={`text-left  ${index % 2 === 1 ? 'bg-liteblue' : 'bg-white'}`}
                                >
                                    {/*-----------Name column-------------*/}
                                    <td className="px-4 py-3 align-middle whitespace-nowrap">{user.Name}</td>
                                    {/*-----------To column with color-------------*/}
                                    <td className="px-4 py-3 align-middle">
                                        <span className={`flex items-center gap-2 ${user.To.textColor}`}>
                                            {user.To.label}
                                        </span>
                                    </td>
                                    {/*-----------Whom To Send column-------------*/}
                                    <td className="px-4 py-3 align-middle whitespace-nowrap">{user.Whom}</td>
                                    {/*-----------Message column with double line (message + Read more)-------------*/}
                                    <td className="px-1 py-1 align-middle">
                                        <div className="leading-tight">
                                            <div>{user.Message}</div>
                                            <a href="#" className="text-primary text-sm underline">Read more</a>
                                        </div>
                                    </td>
                                    {/*-----------Error Code column-------------*/}
                                    <td className="px-4 py-3 align-middle whitespace-nowrap">{user.Error_code}</td>
                                    {/*-----------Date/Time column-------------*/}
                                    <td className="px-4 py-3 align-middle whitespace-nowrap">{user.DateTime}</td>
                                    {/*-----------Status column-------------*/}
                                    <td className="px-4 py-3 align-middle">
                                        <span className={`flex items-center gap-2 ${user.Status.textColor}`}>
                                            <span className={`w-[16px] h-[16px] rounded-full ${user.Status.color}`}></span>
                                            {user.Status.label}
                                        </span>
                                    </td>
                                    {/*-----------Empty column for future actions or spacing-------------*/}
                                    <td className="px-4 py-3 align-middle"></td>
                                </tr>
                            ))}
                        </tbody>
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
            {showPopup && <ExportExcelPopupSent onClose={() => setShowPopup(false)} />}
        </div>
    )
}

// {/*-----------Export the SmsFailed component as default-------------*/}
export default SmsFailed;
