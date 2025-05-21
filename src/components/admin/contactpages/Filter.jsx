import React from 'react'

const Filter = () => {
    return (
        <div className="font-Montserrat flex items-center justify-end space-x-[20px] pb-[55px]  ">

            <div className="flex items-center gap-2 ">
                <label htmlFor="filter" className="text-gray-700 font-medium">
                    Filter:
                </label>
                <select id="filter"  className="border border-gray-300 rounded-md px-4 py-2 w-[485px] outline-none" >
                    <option>Columns</option>
                    <option>200</option>
                    <option>300</option>
                </select>
            </div>

            <div className=" ">
                <button
                    className="border border-blue-600  px-[24px] py-[10px] text-blue-600 text-[16px] rounded-[5px] flex"  >
                    {/* <img src={Blueplus} alt='plus' className=' pr-5' /> */}
                    Apply Filter
                </button>

            </div>
        </div>
    )
}

export default Filter