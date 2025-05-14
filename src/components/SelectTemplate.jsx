import React from 'react'

const SelectTemplate = () => {
  return (
    <div className='font-family-montserrat'>
        <div className="flex flex-col p-[34px] w-full">
        {/* <label htmlFor="template" className="text-sm text-gray-500 mb-1">
          Template
        </label> */}
        <fieldset>
            <legend>Template</legend>
          </fieldset>
        <select
          id="template"
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          defaultValue="WhatsApp Template"
        >
    {/* -------------------------------------------------------------------ADD OPTIONS-----------------------------------------------------------------? */}
          <option>WhatsApp Template</option>
          <option>Email Template </option> 
        </select>
      </div>
    </div>
  )
}

export default SelectTemplate