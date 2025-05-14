import React from 'react'

const EntitySearch = () => {
  return (
    <>
    <div className='flex items-center justify-between'>
        <div className=" border-blue-500 p-2 w-35 rounded">
      <label htmlFor="entities" className="text-sm text-gray-700 block mb-1">
        Entities:
      </label>
      <select
        id="entities"
        className="w-full border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white"
      >
        <option>100</option>
        <option>200</option>
        <option>300</option>
      </select>
    </div>
        <div>
            <input type='text' placeholder='Search' className='bg-gray rounded-full px-4 py-1' ></input>
        </div>
    </div>
    </>
  )
}

export default EntitySearch