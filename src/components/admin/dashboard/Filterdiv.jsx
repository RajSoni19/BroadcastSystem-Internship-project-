import React from 'react'
import { Link } from 'react-router-dom'
import Dropdown from '../Dropdown'

const Filterdiv = () => {
    return (
        <>
        {/* --------------------------------------------------------------------------------Filter Dashboard------------------------------------------------------------------ */}
        <div className='bg-white  rounded-lg font-Montserrat pr-6 pl-6'>
            <p className='text-[clamp(12px,1.5vw,20px)] pt-6'>Filter</p>
            <div className="grid grid-cols-3 pt-8">
                <div className='w-[30%]'>
                    <fieldset className=' border-[1.5px] border-[#C4C4C4] w-[100%] h-[50px]  px-3 pb-2 rounded-lg text-[13px]'>
                        <legend className=''>Dashboard Type</legend>
                        <select name="" id="" className='outline-none w-full text-[#232323]  flex justify-center text-[16px]'>
                            <option value="Whatsapp Template" className='w-3' >SMS Dashboard</option>
                            <option value="1" className='w-3'>Email Dashboard</option>
                            <option value="1" className='w-3'>Option</option>

                        </select>
                    </fieldset>
                </div>
                <div className="w-[30%]">
                    <fieldset className="border border-gray-300 rounded px-3 pb-2 w-[100%]">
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
                 <div className="w-[30%]">
                    <fieldset className="border border-gray-300 rounded px-3 pb-2 w-[100%]">
                        <legend className="text-xs text-gray-500">
                            End Date
                        </legend>
                        <input type="date"
                            className="w-full outline-none text-sm text-gray-500"
                            placeholder="YYYY-MM-DD" />
                    </fieldset>
                </div>
                 
        </div>
        {/* ----------------------------------------------------------------------------------------Buttons-------------------------------------------------------- */}
        <div className="flex justify-end gap-5  pb-8 pt-8 ">
            <Link to="/admin/sub_uns" >
                <button className="border border-[#2563eb] text-[#2563eb] px-4 py-2 rounded-md text-sm hover:bg-blue-50 transition">
                     View Subscribe/Unsubscribe Data
                 </button>
                 </Link>
                 <Link to="/admin/sms_schedule">
                 <button className="border border-[#2563eb] text-[#2563eb] px-4 py-2 rounded-md text-sm hover:bg-blue-50 transition">
                     View Scheduled Data
                 </button>
                 </Link>
                 <button className="bg-[#2563eb] text-white px-4 py-2 rounded-md text-sm hover:bg-blue-600 transition">
                     Apply Filters
                 </button>
             </div>

            </div>
            </>
    )
}

export default Filterdiv

