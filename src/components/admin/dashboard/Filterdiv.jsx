import React from 'react'
import { Link } from 'react-router-dom'
import Dropdown from '../Dropdown'

const Filterdiv = () => {
    return (
        <>
        {/* --------------------------------------------------------------------------------Filter Dashboard------------------------------------------------------------------ */}
        <div className='bg-white drop-shadow-[0_30px_50px_rgba(19,23,61,0.08)]  rounded-lg font-Montserrat text-[clamp(12px,1.5vw,20px)] pr-6 pl-6'>
            <p className=' pt-6'>Filter</p>
            <div className="grid laptop:grid-cols-3 pt-8 space-x-5 428:grid-cols-2 mobile:grid-cols-1 ">
                <div className='w-auto'>
                    <fieldset className=' border-[1.5px] border-bordercolor  h-[50px]  px-3 pb-2 rounded-lg text-[13px]'>
                        <legend className=''>Dashboard Type</legend>
                        <select name="" id="" className='outline-none w-full text-black  flex justify-center text-[16px]'>
                            <option value="Whatsapp Template" className='w-3' >SMS Dashboard</option>
                            <option value="1" className='w-3'>Email Dashboard</option>
                            <option value="1" className='w-3'>Option</option>

                        </select>
                    </fieldset>
                </div>
                <div className="w-full">
                    <fieldset className="border border-litegray rounded px-3 pb-2 ">
                        <legend className="text-xs text-grey-font">
                            Start Date
                        </legend>
                        <input
                            type="datetime-local"
                            className="w-full outline-none text-sm text-grey-font"
                            placeholder="YYYY-MM-DD"
                        />
                    </fieldset>
                </div>
                 <div className="w-full">
                    <fieldset className="border border-litegray rounded px-3 pb-2 ">
                        <legend className="text-xs text-grey-font">
                            End Date
                        </legend>
                        <input type="datetime-local"
                            className="w-full outline-none text-sm text-grey-font"
                            placeholder="YYYY-MM-DD" />
                    </fieldset>
                </div>
                 
        </div>
        {/* ----------------------------------------------------------------------------------------Buttons-------------------------------------------------------- */}
        <div className="flex flex-wrap justify-end gap-5 pb-8 pt-8 ">
                <Link to="/admin/sub_uns" >
                <button className="border border-blue text-blue px-4 py-2 rounded-md text-sm hover:bg-blue-50 font-medium">
                     View Subscribe/Unsubscribe Data
                 </button>
                 </Link>
                 <Link to="/admin/sms_schedule">
                 <button className="border border-blue text-blue px-4 py-2 rounded-md text-sm hover:bg-blue-50 font-medium">
                     View Scheduled Data
                 </button>
                 </Link>
                 <button className="bg-blue text-white px-4 py-2 rounded-md text-sm font-bold ">
                     Apply Filters
                 </button>
             </div>

            </div>
            </>
    )
}

export default Filterdiv

