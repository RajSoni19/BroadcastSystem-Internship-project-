import React, { useState } from 'react';
import EntitySearch from '../../components/admin/EntitySearch';
import arrow from '../../assets/icons/back.svg';
import udarrow from '../../assets/icons/updown.svg';
import smallarr from '../../assets/icons/rightarr.svg';
import greatarr from '../../assets/icons/leftarr.svg';
import exportIcon from '../../assets/icons/Export.svg';
import Header from '../../components/admin/Header.jsx';
import Pagination from '../../components/common/Pagination.jsx';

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
                
                <Header left='SMS Receive' path='dashboard' />

                {/*-----------White content container with shadow and rounded corners-------------*/}
                <div className="bg-white drop-shadow-[0_30px_50px_rgba(19,23,61,0.08)]  relative rounded-[16px] border border-white">
                    {/*-----------Export Excel button aligned to the right-------------*/}
                    <div className="flex justify-end-safe mobile:mt-6 tablet:mt-8 mobile:mr-[18px] tablet:mr-8 laptop:mr-6">

                        <button onClick={() => setShowPopup(true)}
                            className="flex items-center gap-2 border border-blue text-blue px-4 py-2 rounded-md font-medium cursor-pointer text-lg">
                            <img src={exportIcon} alt="export" className="w-4 h-4" />
                            Export Excel
                        </button>

                    </div>

                    {/*-----------Entity search dropdown and search bar-------------*/}
                    
                        <EntitySearch />
                    

                    {/*-----------Table displaying received SMS data-------------*/}
                    <div className="relative w-full h-auto overflow-scroll mt-4">
                        <table className="w-full font-normal  text-lg text-left text-black">
                            <thead className=" text-lg  bg-gray text-black ">
                                <tr>
                                    {/*-----------Table headings with up/down arrow icons-------------*/}
                                    <th className="font-medium px-4 py-1 sticky left-0 z-10 bg-gray">
                                        <div className="flex items-center gap-1">
                                            Name
                                            <img src={udarrow} className="w-[14.32px] h-[15px] inline-block align-middle" />
                                        </div>
                                    </th>
                                    <th className="font-medium px-4 py-1">
                                        <div className="flex items-center gap-1">
                                            From
                                            <img src={udarrow} className="w-[14.32px] h-[15px] inline-block align-middle" />
                                        </div>
                                    </th>
                                    <th className="font-medium px-4 py-1">
                                        <div className="flex items-center gap-1">
                                            Message
                                            <img src={udarrow} className="w-[14.32px] h-[15px] inline-block align-middle" />
                                        </div>
                                    </th>
                                    <th className="font-medium px-4 py-1">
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
                                        <td className={`px-4 py-3   sticky left-0 z-10 ${index % 2 === 1 ? "bg-[#F5FAFF]" : "bg-white"
                      }`}>{user.Name}</td>
                                        {/*-----------From column-------------*/}
                                        <td className="px-4 py-3 align-middle whitespace-nowrap">{user.From}</td>
                                        {/*-----------Message column with double line (message + Read more)-------------*/}
                                        <td className="px-1 py-1 align-middle whitespace-nowrap">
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
                    <Pagination/>
                </div>
            </div>
        </>
    )
}

/*-----------Export the SmsReceive component as default-------------*/
export default SmsReceive;
