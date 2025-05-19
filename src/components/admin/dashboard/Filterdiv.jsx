import React from 'react'
import Dropdown from '../templetes/Droupdown'

const Filterdiv = () => {
    return (
        <>
        <div className='bg-white w-full rounded-lg'>
            <p>Filter</p>
            <div className="flex justify-between gap-5">
                <div className=' w-[] '>
                    <fieldset className=' border-[1.5px] border-[#C4C4C4] w-[737px] h-[50px] rounded-lg text-[13px]'>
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
                    <fieldset className="border border-gray-300 rounded px-3 pb-2 w-100">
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
                    <fieldset className="border border-gray-300 rounded px-3 pb-2 w-100">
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
        </div>
        </>
    )
}

export default Filterdiv