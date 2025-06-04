import React from 'react'
import Header from '../../components/admin/Header';
import EntitySearch from '../../components/admin/EntitySearch'
import udarrow from '../../assets/icons/updown.svg';
import smallarr from '../../assets/icons/rightarr.svg';
import greatarr from '../../assets/icons/leftarr.svg';
import cdot from '../../assets/icons/table_three_dot.svg';
import Pagination from '../../components/common/Pagination';
import add from'../../assets/icons/addicon.svg';
import { Link } from 'react-router-dom';


//{/* -------------------------------------------------Dummy users data for table---------------------------------------------*/}
const users = [
    {
        Name: 'Charlie Herwitz',
        To: '+11234567890S',
        Message: 'Hello, draft message draft',
        Message_SID: 'SM12345678901234569806112278056315',
        DateTime: 'Nov. 2, 2022, 4:45 pm',
        Status: { label: 'Failed', color: 'bg-red', textColor: 'text-grey' },
    },
];

const SmsSchedule = () => {
    return (
        <>
            {/* -------------------------------------------------Main container---------------------------------------------*/}
            <div className="w-full bg-gray font-Montserrat ">
                {/* -------------------------------------------------Header with title and back button---------------------------------------------*/}
                <Header left='SMS Schedule' path='sms_failed'/>

                {/* -------------------------------------------------White card container---------------------------------------------*/}
                <div className="bg-white rounded-xl drop-shadow-[0_30px_50px_rgba(19,23,61,0.08)] w-full h-[calc(100vh-140px)] overflow-auto ">

                    {/* -------------------------------------------------New Schedule button---------------------------------------------*/}
                    <div className='flex justify-end mobile:mt-6 tablet:mt-8 mobile:mr-[18px] tablet:mr-8 laptop:mr-6 '>
                        <Link 
                        to={'/admin/message-1'}>
                        <button className="bg-tertiary flex gap-1.5   text-white text-lg px-6 py-3 rounded-[5px] font-bold cursor-pointer">
                                        <img src={add}/>
                                         New Schedule
                                      </button>
                        </Link>
                    </div>

                    {/* -------------------------------------------------Entity search bar---------------------------------------------*/}
                    <EntitySearch />
                    <div className=" relative flex flex-col w-full mt-4 mobile:overflow-scroll 500:overflow-hidden">
                        {/* -------------------------------------------------Table for SMS schedules---------------------------------------------*/}
                        <table className=" w-full  text-left">
                            <thead className="  text-lg  uppercase bg-gray text-black  ">
                                <tr>
                                    {/* -------------------------------------------------Table headers with sort icons---------------------------------------------*/}
                                    <th className="p-4 sticky z-10  font-medium left-0 bg-gray">
                                        <div className="flex items-center gap-1 ">
                                            Name
                                            <img src={udarrow} className="w-[14.32px] h-[15px] inline-block align-middle" />
                                        </div>
                                    </th>
                                    <th className="p-4 font-medium">
                                        <div className="flex items-center gap-1">
                                            To
                                            <img src={udarrow} className="w-[14.32px] h-[15px] inline-block align-middle" />
                                        </div>
                                    </th>
                                    <th className="p-4 whitespace-nowrap font-medium">
                                        {/* -------------------------------------------------Empty header for spacing or future use---------------------------------------------*/}
                                    </th>
                                    <th className="p-4 font-medium">
                                        <div className="flex items-center gap-1">
                                            Message
                                            <img src={udarrow} className="w-[14.32px] h-[15px] inline-block align-middle" />
                                        </div>
                                    </th>
                                    <th className="p-4 font-medium">
                                        <div className="flex items-center gap-1">
                                            Message SID
                                            <img src={udarrow} className="w-[14.32px] h-[15px] inline-block align-middle" />
                                        </div>
                                    </th>
                                    <th className="p-4 font-medium">
                                        <div className="flex items-center gap-1">
                                            Date/Time
                                            <img src={udarrow} className="w-[14.32px] h-[15px] inline-block align-middle" />
                                        </div>
                                    </th>
                                    <th className="p-4 font-medium">
                                        <div className="flex items-center gap-1">
                                            Status
                                            <img src={udarrow} className="w-[14.32px] h-[15px] inline-block align-middle" />
                                        </div>
                                    </th>
                                    <th className='p-4 font-medium'></th>
                                </tr>
                            </thead>
                            <tbody>
                                {/* -------------------------------------------------Render each user as a table row---------------------------------------------*/}
                                {users.map((user, index) => (
                                    <tr
                                        key={index}
                                        className={`text-left text-lg font-normal ${index % 2 === 0 ? 'bg-white' : 'bg-tabrow'}`}
                                    >
                                        <td className={`px-4 py-3 align-middle whitespace-nowrap sticky left-0 z-10 ${index % 2 === 0 ? "bg-white" : "bg-tabrow"}`}>{user.Name}</td>
                                        <td className="px-4 py-3 align-middle whitespace-nowrap">{user.To}</td>
                                        <td className="px-4 py-3 align-middle whitespace-nowrap">{user.Whom}</td>
                                        <td className="px-1 py-1 align-middle">
                                            <div className="leading-tight">
                                                <div>{user.Message}</div>
                                                {/* -------------------------------------------------Read more link for message---------------------------------------------*/}
                                                <a href="#" className="text-primary text-sm underline">Read more</a>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 align-middle whitespace-nowrap">{user.Message_SID}</td>
                                        <td className="px-4 py-3 align-middle whitespace-nowrap">{user.DateTime}</td>
                                        <td className="px-4 py-3 align-middle">
                                            {/* -------------------------------------------------Status indicator with color---------------------------------------------*/}
                                            <span className={`flex items-center gap-2 ${user.Status.textColor}`}>
                                                <span className={`w-5 h-5 rounded-full ${user.Status.color}`}></span>
                                                {user.Status.label}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 align-middle">
                                            
                                        </td>
                                    </tr>

                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* -------------------------------------------------Pagination component---------------------------------------------*/}
                    <Pagination />
                </div>
            </div>
        </>
    )
}

export default SmsSchedule