import React from 'react'
import SearchDropdown from '../messages/SearchDropDown'

const Filter = () => {
    return (
        <div className="font-Montserrat flex items-center justify-end space-x-[20px] pb-[55px]  ">

            <div className="flex items-center gap-2 ">
                <label name="filter" className="text-gray-700 font-medium">
                    Filter:
                </label>
                <select name="filter"  className="border border-gray-300 rounded-md px-4 py-2 w-[485px] outline-none " >
                    <option>Columns</option>
                    <option>Name</option>
                    <option>SMS no.1</option>
                    <option>SMS no.2</option>
                    <option>WhatsApp No.</option>
                    <option>Email</option>
                    <option>Category</option>
                    <option>Department Name</option>
                    <option>Address Line 1</option>
                    <option>Address Line 2</option>
                    <option>Zipcode</option>
                    <option>Country</option>
                    <option>State</option>
                    <option>City</option>
                </select>
            </div>
            <SearchDropdown label='Filter' />
            <div className=" ">
                <button
                    className="border border-blue-600  px-[24px] py-[10px] text-blue-600 text-[16px] rounded-[5px] flex"  >
                    Apply Filter
                </button>

            </div>
        </div>
    )
}

export default Filter
