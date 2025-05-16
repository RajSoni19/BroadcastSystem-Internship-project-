import React from 'react'

//----------------------------------------------------------------- Importing components and icons -----------------------------------------
import Dropdown from '../../components/admin/dropdown'
import arrow from '../../assets/icons/Vector.svg';
import EntitySearch from '../../components/admin/EntitySearch';
import udarrow from '../../assets/icons/updown.svg';
import smallarr from '../../assets/icons/rightarr.svg';
import greatarr from '../../assets/icons/leftarr.svg';
import cdot from '../../assets/icons/table_three_dot.svg';
import Pagination from '../../components/admin/Pagination';
import exp from '../../assets/icons/export.svg';

//----------------------------------------------------------------- Static users data to populate the table -----------------------------------------
const users = [
  {
    name: 'Paityn Culhane',
    from: 'Recruiter',
    broad_list: 'troff@gmail.com',
    d_name: '+11234567890',
    status: 'Subscribe',
  },
  {
    name: 'Dulce George',
    from: 'Project Manager',
    broad_list: 'ryan@yahoo.com',
    d_name: '+11234567890',
    status: 'Unsubscribe',
  },
];

const SubsUnsun = () => {
  return (
    <>
      {/*----------------------------------------------------------------- Header section with title and back button -----------------------------------------*/}
      <div className="w-full bg-gray p-6 font-Montserrat">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-medium text-black">SMS Subscribe/Unsubscribe</h2>
          <div className="flex items-center gap-2 cursor-pointer text-tertiary">
            <img src={arrow} alt="Back" />
            <p className="text-sm font-medium">Back</p>
          </div>
        </div>

        {/*----------------------------------------------------------------- Main white container with padding and scroll -----------------------------------------*/}
        <div className="bg-white rounded-xl shadow-md w-full h-[calc(100vh-140px)] overflow-auto p-6">

          {/*----------------------------------------------------------------- Top section with dropdowns and export button -----------------------------------------*/}
          <div className='grid grid-cols-3'>
            <div>
              <Dropdown />
              <Dropdown label='Status' />
            </div>
            <div>
              {/* Empty column for spacing or future use */}
            </div>
            <div>
              <button className="bg-tertiary text-white text-sm px-5 py-2 rounded-[5px] font-medium">
                Export Excel
              </button>
            </div>
          </div>

          {/*----------------------------------------------------------------- Entity search component -----------------------------------------*/}
          <EntitySearch />

          {/*----------------------------------------------------------------- Table wrapper container -----------------------------------------*/}
          <div className="relative w-full h-auto overflow-auto mt-4">
            <table className="w-full text-sm text-left text-black">

              {/*----------------------------------------------------------------- Table headers with sort icons -----------------------------------------*/}
              <thead className="text-xs font-Montserrat font-light bg-gray text-black">
                <tr>
                  <th className="p-4">
                    <div className="flex items-center gap-1 whitespace-nowrap">
                      Name
                      <img src={udarrow} className="w-3 h-3" alt="sort" />
                    </div>
                  </th>
                  <th className="p-4">
                    <div className="flex items-center gap-1 whitespace-nowrap">
                      From
                      <img src={udarrow} className="w-3 h-3" alt="sort" />
                    </div>
                  </th>
                  <th className="p-4">
                    <div className="flex items-center gap-1 whitespace-nowrap">
                      Broadcast List
                      <img src={udarrow} className="w-3 h-3" alt="sort" />
                    </div>
                  </th>
                  <th className="p-4">
                    <div className="flex items-center gap-1 whitespace-nowrap">
                      Department Name
                      <img src={udarrow} className="w-3 h-3" alt="sort" />
                    </div>
                  </th>
                  <th className="p-4">
                    <div className="flex items-center gap-1 whitespace-nowrap">
                      Status
                      <img src={udarrow} className="w-3 h-3" alt="sort" />
                    </div>
                  </th>
                </tr>
              </thead>

              {/*----------------------------------------------------------------- Table body with mapped user rows -----------------------------------------*/}
              <tbody>
                {users.map((user, index) => (
                  <tr key={index} className="bg-white text-sm border-b">
                    <td className="p-4">{user.name}</td>
                    <td className="p-4">{user.from}</td>
                    <td className="p-4">{user.broad_list}</td>
                    <td className="p-4">{user.d_name}</td>
                    <td className="p-4">
                      {/*----------------------------------------------------------------- Status badge with colored dot -----------------------------------------*/}
                      {user.status === "Subscribe" ? (
                        <div className="flex items-center">
                          <span className="w-2 h-2 rounded-full bg-orange-500 mr-2"></span>
                          <span>Subscribe</span>
                        </div>
                      ) : (
                        <div className="flex items-center">
                          <span className="w-2 h-2 rounded-full bg-purple-700 mr-2"></span>
                          <span>Unsubscribe</span>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>

          {/*----------------------------------------------------------------- Pagination component -----------------------------------------*/}
          <Pagination />

        </div>
      </div>
    </>
  );
}

export default SubsUnsun;
