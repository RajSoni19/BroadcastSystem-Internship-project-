import React from 'react'
import { useState } from 'react'
import key from '../../assets/icons/key.svg'
//----------------------------------------------------------------- Importing icons and components -----------------------------------------
import arrow from '../../assets/icons/back.svg';
import EntitySearch from '../../components/admin/EntitySearch';
import udarrow from '../../assets/icons/updown.svg';
import smallarr from '../../assets/icons/rightarr.svg';
import greatarr from '../../assets/icons/leftarr.svg';
import cdot from '../../assets/icons/table_three_dot.svg';
import Pagination from '../../components/common/Pagination';
import Header from '../../components/admin/Header';
import Dropdown from '../../components/admin/Dropdown'
import GrantPermissionPopup from '../../components/admin/models/GrantPermissionPopup';
import exportIcon from '../../assets/icons/Export.svg';


//----------------------------------------------------------------- Table data for rendering rows -----------------------------------------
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
  const [selectedRows, setSelectedRows] = useState({});
  const [showPopup, setShowPopup] = useState(false);


  const toggleCheckbox = (index) => {
    setSelectedRows((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const isAnySelected = Object.values(selectedRows).some((val) => val);
  return (
    <>
      {/*----------------------------------------------------------------- Outer container wrapping the page -----------------------------------------*/}
      <div className="w-full bg-gray  font-Montserrat ">

        {/*----------------------------------------------------------------- Header with back button -----------------------------------------*/}
        <Header left='Grant Broadcast List Permission' path={'manage_users'} />


        {/*----------------------------------------------------------------- White content container -----------------------------------------*/}
        <div className="bg-white rounded-xl drop-shadow-[0_30px_50px_rgba(19,23,61,0.08)] w-full h-auto overflow-auto ">

          {/*----------------------------------------------------------------- Permission dropdown -----------------------------------------*/}


          <div className="flex 500:flex-row mobile:flex-col 500:justify-between mb-11  w-full p-4">
                    
                    <div className='laptop:w-[50%] 500:w-[40%] mobile:mb-6 500:mb-0'>
                        <Dropdown label="Permission"/>
                    </div>

                    <div className='flex 500:justify-between mobile:justify-end'>
                      {isAnySelected&&(
                    <button onClick={() => setShowPopup(true)}
                        className="flex  items-center gap-2 border border-blue text-blue px-4 py-2 rounded-md font-medium cursor-pointer text-lg">
                        <img src={key} alt="export" className="w-4 h-4" />
                        Grant Permission
                    </button>
                      )}
                    </div>

                </div>
          {/*----------------------------------------------------------------- Entity search component -----------------------------------------*/}
          
            <EntitySearch />

          {/*----------------------------------------------------------------- Table section -----------------------------------------*/}
          <div className="pt-4 w-full overflow-scroll">
            <table className="min-w-full divide-y divide-gray rounded-md" >

              {/* Table headers */}
              <thead className="bg-gray text-lg text-black ">
                <tr>
                  <th className="px-9 py-3 text-left font-medium whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      Broadcast List Name
                      <img src={udarrow} />
                    </div>
                  </th>
                  <th className="px-4 text-left font-medium whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      Recipients
                      <img src={udarrow} />
                    </div>
                  </th>
                </tr>
              </thead>
              {/*----------------------------------------------------------------- Table body with mapped data rows -----------------------------------------*/}
              <tbody>
                {data.map((item, idx) => (
                  <tr key={idx} className='even:bg-tabrow text-lg font-normal'>
                    <td className="px-4 py-2">
                      <div className="flex items-center gap-4">
                        <input
                          type="checkbox"
                          checked={!!selectedRows[idx]}
                          onChange={() => toggleCheckbox(idx)}
                          className='w-5 h-5'
                        />
                        {item.name}
                      </div>
                    </td>
                    <td className="px-10 py-2 ">{item.recipients}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/*----------------------------------------------------------------- Pagination component -----------------------------------------*/}
          </div>
          <Pagination />

        </div>
        {showPopup && <GrantPermissionPopup onClose={() => setShowPopup(false)} />}
      </div>
    </>
  )
}

export default UserGrantPermission
