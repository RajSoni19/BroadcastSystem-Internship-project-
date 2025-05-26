import React, { useState } from 'react';
import EntitySearch from '../../components/admin/EntitySearch';
import arrow from '../../assets/icons/back.svg';
import udarrow from '../../assets/icons/updown.svg';
import smallarr from '../../assets/icons/rightarr.svg';
import greatarr from '../../assets/icons/leftarr.svg';
import exportIcon from '../../assets/icons/Export.svg';
import Header from '../../components/admin/header.jsx';

/*-----------Array of objects representing received SMS users-------------*/
const users = [
    {
        Name: 'Ahmad Lipshutz',
        From: 'cristofer@gmail.com',
        Message: 'Hello, draft message draft',
        DateTime: 'Nov. 2, 2022, 4:45 pm',
    },
    {
        Name: 'Martin Westervelt',
        From: 'cristofer@gmail.com',
        Message: 'Hello, draft message draft',
        DateTime: 'Nov. 2, 2022, 4:45 pm',
    },
    {
        Name: 'Lindsey Dorwart',
        From: 'cristofer@gmail.com',
        Message: 'Hello, draft message draft',
        DateTime: 'Nov. 2, 2022, 4:45 pm',
    },
];

/*-----------Main component for the SMS Receive page-------------*/
const SmsReceive = () => {
    return (
        <>
            {/*-----------Outer container for the page-------------*/}
            <div className="w-full bg-gray font-[Montserrat]">
                {/*-----------Header with title and back button-------------*/}
                {/* <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-black">Sms Receive</h2>
                <div className="flex items-center gap-2 cursor-pointer text-grey-700">
                    <img src={arrow} alt="Back" />
                    <p className="text-sm font-medium">Back</p>
                </div>
            </div> */}
                <Header left='SMS Receive' />

                {/*-----------White content container with shadow and rounded corners-------------*/}
                <div className="bg-white shadow-md py-[1%]   relative rounded-[16px] border border-white">
                    {/*-----------Export Excel button aligned to the right-------------*/}
                    <div className="flex justify-end-safe mb-11 px-6  mt-3">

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

                    {/*-----------Table displaying received SMS data-------------*/}
                    <div className="relative flex flex-col w-full h-auto overflow-hidden mt-4">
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
                                    <th className="px-4 py-1">
                                        <div className="flex items-center gap-1">
                                            From
                                            <img src={udarrow} className="w-[14.32px] h-[15px] inline-block align-middle" />
                                        </div>
                                    </th>
                                    <th className="px-4 py-1">
                                        <div className="flex items-center gap-1">
                                            Message
                                            <img src={udarrow} className="w-[14.32px] h-[15px] inline-block align-middle" />
                                        </div>
                                    </th>
                                    <th className="px-4 py-1">
                                        <div className="flex items-center gap-1">
                                            Date/Time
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
                                        className={`text-left  ${index % 2 === 1 ? 'bg-[#F5FAFF]' : 'bg-white'}`}
                                    >
                                        {/*-----------Name column-------------*/}
                                        <td className="px-4 py-3 align-middle whitespace-nowrap">{user.Name}</td>
                                        {/*-----------From column-------------*/}
                                        <td className="px-4 py-3 align-middle whitespace-nowrap">{user.From}</td>
                                        {/*-----------Message column with double line (message + Read more)-------------*/}
                                        <td className="px-1 py-1 align-middle">
                                            <div className="leading-tight">
                                                <div>{user.Message}</div>
                                                <a href="#" className="text-primary text-sm underline">Read more</a>
                                            </div>
                                        </td>
                                        {/*-----------Date/Time column-------------*/}
                                        <td className="px-4 py-3 align-middle whitespace-nowrap">{user.DateTime}</td>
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
            </div>
        </>
    )
}

/*-----------Export the SmsReceive component as default-------------*/
export default SmsReceive;
