// import React from 'react'
// import EntitySearch from '../EntitySearch'
// import Pagination from '../../common/Pagination';
// import { Link } from 'react-router-dom';
// import BackButton from '../../../assets/icons/Back.svg'
// import SortIcon from '../../../assets/icons/SortIcon.svg'

// const OtherListContact = () => {
//     // --------------------------------------------------------------------------------------------HEADERS----------------------------------------------------------
//     const tableHeaders = [
//         { label: "", isCheckbox: true },
//         { label: "Name", sortable: true },
//         { label: "SMS No. 1", sortable: true },
//         { label: "WhatsApp No.", sortable: true },
//         { label: "Email", sortable: true },

//     ];

//     // ------------------------------------------------------------------------------------------ROW DATA------------------------------------------------
//     const tableData = [
//         { name: "Jaydon Torff", text: "+11234567890", type: "+11234567890", email: "troff@gmail.com", hasCheckbox: true },
//         { name: "Ryan Culhane", text: "---", type: "---", email: "ryan@yahoo.com", hasCheckbox: true },
//         { name: "Talan Gouse", text: "+11234567890", type: "+11234567890", email: "talan@gmail.com", hasCheckbox: true },
//         { name: "Talan Botosh", text: "+11234567890", type: "+11234567890", email: "botosh@yahoo.com", hasCheckbox: true },
//         { name: "Nolan Franci", text: "---", type: "---", email: "nolan@gmail.com", hasCheckbox: true },
//         { name: "James Culhane", text: "+11234567890", type: "+11234567890", email: "james@gmail.com", hasCheckbox: true },
//         { name: "Brandon Korsgaard", text: "+11234567895", type: "---", email: "brandon@yahoo.com", hasCheckbox: true },
//         { name: "Cooper Bergson", text: "+11234567890", type: "+11234567890", email: "cooper@gmail.com", hasCheckbox: true },
//     ];
//     return (
//         <>
//             {/* --------------------------------------------------------------------------------Header And Back Button-------------------------------------------------- */}
//             <div className='font-Montserrat w-full'>
//                 <div className='flex justify-between  pt-10 pb-6'>
//                     <p className='text-2xl'>Manage Contact</p>
//                     <Link to="/admin/ManageContactsTest1" className='flex gap-1.5 text-2xl ' >
//                         <img src={BackButton} alt="Back Button" />
//                         Back
//                     </Link>
//                 </div>
//                 {/* -------------------------------------------------------------------------------Department Selection------------------------------------------------------------------*/}
//                 <div className='bg-white rouneded-lg '>
//                     <div className='w-full pl-6 pt-8 pb-8'>
//                         <fieldset className=' border-[1.5px] border-[#C4C4C4] w-[737px] h-[50px] px-3 rounded-lg text-[13px]'>
//                             <legend className=''>Department</legend>
//                             <select name=" " id=" " className='outline-none w-full text-[#232323] flex justify-center text-[16px]'>
//                                 <option value="Select Template" className='w-3'  >Select Department</option>
//                                 <option value="All" className='w-3'>All</option>
//                                 <option value="Param Healthcare" className='w-3'>Param Healthcare</option>
//                                 <option value="Param Wellness" className='w-3'>Param Wellness</option>
//                                 <option value="Param Education" className='w-3'>Param Education</option>
//                                 <option value="Param Consultansy" className='w-3'>Param Consultancy</option>

//                             </select>
//                         </fieldset>
//                     </div>
//                     <div className='pl-6 pr-6'>
//                         <EntitySearch />
//                     </div>
//                     {/* -------------------------------------------------------------------------------------------Table--------------------------------------------------------- */}
//                     <div className="font-Montserrat py-8">
//                         <div className="overflow-x-auto">
//                             <table className="w-full text-sm text-left border border-gray-200 rounded">
//                                 <thead className="bg-[#F5F5F5] text-gray-700">
//                                     <tr>
//                                         {tableHeaders.map((header, index) => (
//                                             <th
//                                                 key={index}
//                                                 className={`px-4 py-4 ${header.isCheckbox ? "text-center" : ""}`}
//                                             >
//                                                 {header.isCheckbox ? (
//                                                     <input type="checkbox" className="mx-auto" />
//                                                 ) : header.sortable ? (
//                                                     <div className="flex items-center gap-2">

//                                                         {header.label}
//                                                         <img src={SortIcon} alt="Sort Icon" className="h-[20px] w-[20px]" />
//                                                     </div>
//                                                 ) : (

//                                                     header.label
//                                                 )}
//                                             </th>
//                                         ))}
//                                     </tr>
//                                 </thead>
//                                 <tbody>
//                                     {tableData.map((row, index) => (
//                                         <tr
//                                             key={index}
//                                             className={`relative py-4 hover:bg-gray-50 ${index % 2 === 0 ? "bg-white" : "bg-blue-50"} `}
//                                         >
//                                             <td className="text-center px-4 py-[16px]">
//                                                 {row.hasCheckbox ? (
//                                                     <input type="checkbox" />
//                                                 ) : (
//                                                     row.checkbox
//                                                 )}
//                                             </td>
//                                             <td>{row.name}</td>
//                                             <td>{row.text}</td>
//                                             <td className="px-4 py-2">{row.type}</td>
//                                             <td className="px-4 py-2">{row.email || "---"}</td>

//                                         </tr>
//                                     ))}
//                                 </tbody>
//                             </table>
//                         </div>
//                     </div>
//                     <div className='pl-6 pr-6 pb-12'>
//                         <Pagination />
//                     </div>

//                 </div>
//             </div>
//         </>
//     )
// }

// export default OtherListContact

import React from 'react'
import EntitySearch from '../EntitySearch'
import Pagination from '../../common/Pagination';
import { Link } from 'react-router-dom';
import BackButton from '../../../assets/icons/Back.svg'
import SortIcon from '../../../assets/icons/SortIcon.svg'

const OtherListContact = () => {
    // --------------------------------------------------------------------------------------------HEADERS----------------------------------------------------------
    const tableHeaders = [
        { label: "", isCheckbox: true },
        { label: "Name", sortable: true },
        { label: "SMS No. 1", sortable: true },
        { label: "WhatsApp No.", sortable: true },
        { label: "Email", sortable: true },

    ];

    // ------------------------------------------------------------------------------------------ROW DATA------------------------------------------------
    const tableData = [
        { name: "Jaydon Torff", text: "+11234567890", type: "+11234567890", email: "troff@gmail.com", hasCheckbox: true },
        { name: "Ryan Culhane", text: "---", type: "---", email: "ryan@yahoo.com", hasCheckbox: true },
        { name: "Talan Gouse", text: "+11234567890", type: "+11234567890", email: "talan@gmail.com", hasCheckbox: true },
        { name: "Talan Botosh", text: "+11234567890", type: "+11234567890", email: "botosh@yahoo.com", hasCheckbox: true },
        { name: "Nolan Franci", text: "---", type: "---", email: "nolan@gmail.com", hasCheckbox: true },
        { name: "James Culhane", text: "+11234567890", type: "+11234567890", email: "james@gmail.com", hasCheckbox: true },
        { name: "Brandon Korsgaard", text: "+11234567895", type: "---", email: "brandon@yahoo.com", hasCheckbox: true },
        { name: "Cooper Bergson", text: "+11234567890", type: "+11234567890", email: "cooper@gmail.com", hasCheckbox: true },
    ];
    return (
        <>
            {/* --------------------------------------------------------------------------------Header And Back Button-------------------------------------------------- */}
            <div className='font-Montserrat w-full'>
                <div className='flex justify-between  pt-10 pb-6'>
                    <p className='text-2xl'>Manage Contact</p>
                    <Link to="/admin/ManageContactsTest1" className='flex gap-1.5 text-lg ' >
                        <img src={BackButton} alt="Back Button" className='w-1.5 h-3 mt-[5px]' />
                        Back
                    </Link>
                </div>
                {/* -------------------------------------------------------------------------------Department Selection------------------------------------------------------------------*/}
                <div className='bg-white rouneded-lg '>
                    <div className='w-full pl-6 pt-8 pb-8'>
                        <fieldset className=' border-[1.5px] border-[#C4C4C4] w-[737px] h-[50px] px-3 rounded-lg text-[13px]'>
                            <legend className=''>Department</legend>
                            <select name=" " id=" " className='outline-none w-full text-[#232323] flex justify-center text-[16px]'>
                                <option value="Select Template" className='w-3'  >Select Department</option>
                                <option value="All" className='w-3'>All</option>
                                <option value="Param Healthcare" className='w-3'>Param Healthcare</option>
                                <option value="Param Wellness" className='w-3'>Param Wellness</option>
                                <option value="Param Education" className='w-3'>Param Education</option>
                                <option value="Param Consultansy" className='w-3'>Param Consultancy</option>

                            </select>
                        </fieldset>
                    </div>
                    <div className='pl-6 pr-6'>
                        <EntitySearch />
                    </div>
                    {/* -------------------------------------------------------------------------------------------Table--------------------------------------------------------- */}
                    <div className="font-Montserrat text-lg py-[32px]">
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-[#F5F5F5] text-gray-700">
                                    <tr>
                                        {tableHeaders.map((header, index) => (
                                            <th
                                                key={index}
                                                className={`px-2 py-2 text-lg ${header.isCheckbox ? "text-center" : ""}`}
                                            >
                                                {header.isCheckbox ? (
                                                    <input type="checkbox" className="mx-auto w-5 h-5" />
                                                ) : header.sortable ? (
                                                    <div className="flex items-center gap-2">

                                                        {header.label}
                                                        <img src={SortIcon} alt="Sort Icon" className="h-[20px] w-[20px]" />
                                                    </div>
                                                ) : (

                                                    header.label
                                                )}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {tableData.map((row, index) => (
                                        <tr
                                            key={index}
                                            className="even:bg-[#F3FAFF] text-lg relative"
                                        >
                                            <td className="text-center px-2 py-[16px]">
                                                {row.hasCheckbox ? (
                                                    <input type="checkbox" className="w-5 h-5 border-blue" />
                                                ) : (
                                                    row.checkbox
                                                )}
                                            </td>
                                            <td className="px-2 py-[16px]">{row.name}</td>
                                            <td className="px-4 py-[16px] text-lg">{row.text}</td>
                                            <td className="px-4 py-[16px] text-lg">{row.type}</td>
                                            <td className="px-4 py-[16px] text-lg">{row.email || "---"}</td>

                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className='pl-6 pr-6 pb-12'>
                        <Pagination />
                    </div>

                </div>
            </div>
        </>
    )
}

export default OtherListContact