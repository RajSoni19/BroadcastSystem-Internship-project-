import React from 'react'
import arrow from '../../assets/icons/Vector.svg';
import EntitySearch from '../../components/admin/EntitySearch';
import udarrow from '../../assets/icons/updown.svg';
import smallarr from '../../assets/icons/rightarr.svg';
import greatarr from '../../assets/icons/leftarr.svg';
import cdot from '../../assets/icons/table_three_dot.svg';
import Pagination from '../../components/admin/Pagination';


// this is the table data 
  const data = [
    { name: 'Test 1', recipients: 250 },
    { name: 'MBS Demo 1', recipients: 500 },
    { name: 'MBS Demo 2', recipients: 100 },
    { name: 'MBS Demo 3', recipients: 75 },
    { name: 'MBS Demo 4', recipients: 125 },
    { name: 'MBS Demo 5', recipients: 225 },
    { name: 'MBS Demo 6', recipients: 60 },
    { name: 'MBS Demo 7', recipients: 440 },
  ];
const UserGrantPermission = () => {  
  return (
    <>

        <div className="w-full bg-gray-100 p-6 font-[Montserrat]">
            <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold text-gray-800">Grant Broadcast List Permission</h2>
                    <div className="flex items-center gap-2 cursor-pointer text-blue-600">
                      <img src={arrow} alt="Back" />
                      <p className="text-sm font-medium">Back</p>
                    </div>
                  </div>

                {/* from here the white container div is started */}

<div className="bg-white rounded-xl shadow-md w-full h-[calc(100vh-140px)] overflow-auto p-6">
                <div className='relative w-full'>
             <label className="absolute start-1 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-white px-2 text-sm text-grey-700 duration-300">Permission</label>
                        <select as="select"  className=" border rounded w-[calc(100%-830px)] px-2 py-3 ">
                          <option value="">Param Wellness</option>
                          <option value="type1">Type 1</option>
                          <option value="type2">Type 2</option>
                        </select>

                </div>
              {/* this is the entity search component made  */}
                <EntitySearch/>

                {/* This is the table div main from here table starts */}
<div className="pt-4 w-full">
  <table className="min-w-full divide-y divide-gray-200 rounded-md mb-20">
    <thead className="bg-gray-50 text-sm text-gray-700 font-medium">
      <tr>
        <th className="px-4 py-2 text-left whitespace-nowrap">
          <div className="flex items-center gap-1">
            <input type="checkbox" className="accent-blue-500" />
            Broadcast List Name
            <span className="text-xs">⇅</span>
          </div>
        </th>
        <th className="px-4 py-2 text-left whitespace-nowrap">
          <div className="flex items-center gap-1">
            Recipients
            <span className="text-xs">⇅</span>
          </div>
        </th>
      </tr>
    </thead>
    <tbody>
      {/* Here the rows are modified like bg of rows and the values are inserted using the map function */}
      {data.map((item, idx) => (
        <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-blue-50'}>
          <td className="px-4 py-2">
            <div className="flex items-center gap-2">
              <input type="checkbox" className="accent-blue-500" />
              {item.name}
            </div>
          </td>
          <td className="px-4 py-2">{item.recipients}</td>
        </tr>
      ))}
    </tbody>
  </table>
  <Pagination />
</div>

</div>
            </div>
    </>
  )
}

export default UserGrantPermission