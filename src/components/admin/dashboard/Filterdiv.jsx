import React from 'react'
import Dropdown from '../templetes/Droupdown'

const Filterdiv = () => {
    return (
        <>
        <div className='bg-white  rounded-lg font-Montserrat pr-6 pl-6'>
            <p className='text-[20px] pt-6'>Filter</p>
            <div className="flex justify-between gap-5 pt-8">
                <div className=' w-[] '>
                    <fieldset className=' border-[1.5px] border-[#C4C4C4] w-[485px] h-[50px]  px-3 pb-2 rounded-lg text-[13px]'>
                        <legend className=''>Dashboard Type</legend>
                        <select name="" id="" className='outline-none w-full text-[#232323] py-[8px] px-[16px] flex justify-center text-[16px]'>
                            <option value="Whatsapp Template" className='w-3' >Whatsapp Dashboard</option>
                            <option value="1" className='w-3'>Email DashBoa\</option>
                            <option value="1" className='w-3'>Email Template</option>

                        </select>
                    </fieldset>
                    {/* <Dropdown title="Dashboard Type " options={["Sms Dashboard", "Email Dashboard", "WhatsApp Dashboard"]} placeholder='Select an Option' /> */}
                </div>
                <div className="w-[]">
                    <fieldset className="border border-gray-300 rounded px-3 pb-2 w-[485px]">
                        <legend className="text-xs text-gray-500">
                            Start Date
                        </legend>
                        <input
                            type="date"
                            className="w-full outline-none text-sm text-gray-500"
                            placeholder="YYYY-MM-DD"
                        />
                    </fieldset>
                </div>
                 <div className="w-[]">
                    <fieldset className="border border-gray-300 rounded px-3 pb-2 w-[485px]">
                        <legend className="text-xs text-gray-500">
                            End Date
                        </legend>
                        <input
                            type="date"
                            className="w-full outline-none text-sm text-gray-500"
                            placeholder="YYYY-MM-DD"
                        />
                    </fieldset>
                </div>
                 
        </div>
        <div className="flex justify-end gap-3 pb-8 pt-8 ">
                <button className="border border-[#2563eb] text-[#2563eb] px-4 py-2 rounded-md text-sm hover:bg-blue-50 transition">
                     View Subscribe/Unsubscribe Data
                 </button>
                 <button className="border border-[#2563eb] text-[#2563eb] px-4 py-2 rounded-md text-sm hover:bg-blue-50 transition">
                     View Scheduled Data
                 </button>
                 <button className="bg-[#2563eb] text-white px-4 py-2 rounded-md text-sm hover:bg-blue-600 transition">
                     Apply Filters
                 </button>
             </div>

            </div>
            </>
    )
}

export default Filterdiv

// import React from 'react';

// const Filterdiv = () => {
//     return (
//         <div className="bg-white w-full rounded-lg p-5 font-Montserrat">
//             <p className="text-[16px] mb-4">Filters</p>

//             <div className="flex justify-between w-full gap-5 mb-5">
//                 <div className="w-full ">
//                     <fieldset className="border border-[#C4C4C4] h-[50px] rounded-lg text-sm">
//                         <legend className="text-xs text-gray-500 ml-2 px-1">Dashboard Type</legend>
//                         <select
//                             className="w-full h-full px-4 text-[#232323] outline-none"
//                             defaultValue="SMS Dashboard"
//                         >
//                             <option value="SMS Dashboard">SMS Dashboard</option>
//                             <option value="Whatsapp Dashboard">Whatsapp Dashboard</option>
//                             <option value="Email Dashboard">Email Dashboard</option>
//                         </select>
//                     </fieldset>
//                 </div>

//                 {/* Start Date */}
//                     <div className="w-full ">
//                     <fieldset className="border border-gray-300 rounded-lg px-3 pb-2 h-[50px]">
//                         <legend className="text-xs text-gray-500 px-1">Start Date</legend>
//                         <input
//                             type="date"
//                             className="w-full text-sm text-gray-700 outline-none mt-[4px]"
//                         />
//                     </fieldset>
//                 </div>

//                 {/* End Date */}
//                 <div className="w-full">
//                     <fieldset className="border border-gray-300 rounded-lg px-3 pb-2 h-[50px]">
//                         <legend className="text-xs text-gray-500 px-1">End Date</legend>
//                         <input
//                             type="date"
//                             className="w-full text-sm text-gray-700 outline-none mt-[4px]"
//                         />
//                     </fieldset>
//                 </div>
//             </div>

//             {/* Buttons Row */}
//             <div className="flex justify-end gap-3">
//                 <button className="border border-[#2563eb] text-[#2563eb] px-4 py-2 rounded-md text-sm hover:bg-blue-50 transition">
//                     View Subscribe/Unsubscribe Data
//                 </button>
//                 <button className="border border-[#2563eb] text-[#2563eb] px-4 py-2 rounded-md text-sm hover:bg-blue-50 transition">
//                     View Scheduled Data
//                 </button>
//                 <button className="bg-[#2563eb] text-white px-4 py-2 rounded-md text-sm hover:bg-blue-600 transition">
//                     Apply Filters
//                 </button>
//             </div>
//         </div>
//     );
// };

// export default Filterdiv;
