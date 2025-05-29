import { React, useState } from 'react'

//----------------------------------------------------------------- Importing components and icons -----------------------------------------
import Dropdown from '../../components/admin/Dropdown'
import arrow from '../../assets/icons/back.svg';
import EntitySearch from '../../components/admin/EntitySearch';
import udarrow from '../../assets/icons/updown.svg';
import smallarr from '../../assets/icons/rightarr.svg';
import greatarr from '../../assets/icons/leftarr.svg';
import cdot from '../../assets/icons/table_three_dot.svg';
import Pagination from '../../components/common/Pagination';
import exp from '../../assets/icons/export.svg';
import Header from '../../components/admin/Header';
import ExportExcelPopupSubsUnsu from '../../components/admin/models/ExportExcelPopupSubsUnsu';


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
    const [showPopup, setShowPopup] = useState(false);
    return (
        <>
            {/*----------------------------------------------------------------- Header section with title and back button -----------------------------------------*/}
            <div className="w-full bg-gray font-Montserrat">
                <Header left='SMS Subscribe/Unsubscribe' />

                {/*----------------------------------------------------------------- Main white container with padding and scroll -----------------------------------------*/}
                <div className="bg-white rounded-xl shadow-md w-full h-[calc(100vh-140px)] overflow-auto">

                    {/*----------------------------------------------------------------- Top section with dropdowns and export button -----------------------------------------*/}

                    <div className="flex 500:flex-row mobile:flex-col 500:justify-between mb-11  w-full p-4">
                    
                    <div className='laptop:w-[50%] 500:w-[40%] mobile:mb-6 500:mb-0'>
                        <Dropdown label="Whom to Send "/>
                        
                    </div>

                    <div className='flex 500:justify-between mobile:justify-end'>
                    <button onClick={() => setShowPopup(true)}
                        className="flex  items-center gap-2 border border-blue text-blue px-4 py-2 rounded-md font-medium cursor-pointer text-lg">
                        <img src={exp} alt="export" className="w-4 h-4" />
                        Export Excel
                    </button>
                    </div>
                    

                </div>

                    {/* <div className="relative w-full mb-6">

                        
                        <div className="absolute right-0 top-0 z-10 p-6">
                            <button
                                onClick={() => setShowPopup(true)}
                                className="flex items-center gap-2 border border-blue text-blue text-lg px-4 py-2 rounded-md font-medium cursor-pointer"
                            >
                                <img src={exp} alt="export" className="w-[23.08px] h-5" />
                                Export Excel
                            </button>
                        </div>

                        
                        <div className="flex flex-col gap-4 mobile:w-full  426:w-[30%] p-6">
                            <Dropdown
                                label="Broadcast List"
                            />
                            <Dropdown
                                label="Status"
                            />
                        </div>

                    </div> */}

                    {/*----------------------------------------------------------------- Entity search component -----------------------------------------*/}
                    <div className='mt-[174px]'>
                    <EntitySearch />
                    </div>

                    {/*----------------------------------------------------------------- Table wrapper container -----------------------------------------*/}
                    <div className="relative w-full h-auto overflow-scroll mt-4">
                        <table className="w-full">

                            {/*----------------------------------------------------------------- Table headers with sort icons -----------------------------------------*/}
                            <thead className="text-lg font-Montserrat font-light bg-gray text-black">
                                <tr>
                                    <th className="p-4 sticky z-10 left-0 bg-gray">
                                        <div className="flex items-center gap-1 whitespace-nowrap  ">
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
                                    <tr key={index} className="bg-white text-lg font-normal even:bg-tabrow">
                                        <td className={`px-4 sticky left-0 z-10 ${index % 2 === 0 ? "bg-white" : "bg-tabrow"
                      }`}>{user.name}</td>
                                        <td className="p-4">{user.from}</td>
                                        <td className="p-4">{user.broad_list}</td>
                                        <td className="p-4">{user.d_name}</td>
                                        <td className="p-4">
                                            {/*----------------------------------------------------------------- Status badge with colored dot -----------------------------------------*/}
                                            {user.status === "Subscribe" ? (
                                                <div className="flex items-center">
                                                    <span className="w-4 h-4 rounded-full bg-orange-500 mr-2"></span>
                                                    <span>Subscribe</span>
                                                </div>
                                            ) : (
                                                <div className="flex items-center">
                                                    <span className="w-4 h-4 rounded-full bg-purple-700 mr-2"></span>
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
                {showPopup && <ExportExcelPopupSubsUnsu onClose={() => setShowPopup(false)} />}
            </div>
        </>
    );
}

export default SubsUnsun;
