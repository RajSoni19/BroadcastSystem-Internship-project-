// import React from 'react'
// import EntitySearch from '../EntitySearch'
// import Pagination from '../../common/Pagination';
// import { Link } from 'react-router-dom';
// import BackButton from '../../../assets/icons/Back.svg'
// import TitleWithBackButton from "../../common/TitleWithBackButton"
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
                   

//                     <TitleWithBackButton title="Manage Contact" path="ManageContactsTest1" />
//                 </div>
                
//                 {/* -------------------------------------------------------------------------------Department Selection------------------------------------------------------------------*/}
//                 <div className='bg-white rouneded-lg '>
//                     <div className='pl-6 pr-6 pt-8 pb-8'>
//                         <fieldset className=' border-[1.5px] border-[#C4C4C4] 1200:w-[737px] h-[50px] px-3 rounded-lg  text-[13px]'>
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
//                     <div className="font-Montserrat text-lg py-[32px]">
//                         <div className="overflow-x-auto border border-gray-200 rounded-lg">
//                             <table className="w-full text-sm text-left relative">
//                                 <thead className="bg-[#F5F5F5] text-gray-700 sticky top-0 z-20">
//                                     <tr>
//                                         {tableHeaders.map((header, index) => (
//                                             <th
//                                                 key={index}
//                                                 className={`px-2 py-2 text-lg border-r border-gray-200 last:border-r-0 ${
//                                                     header.isCheckbox ? "text-center" : ""
//                                                 } ${
//                                                     index === 0 
//                                                         ? "sticky left-0 bg-[#F5F5F5] z-30 w-[60px] min-w-[60px] max-w-[60px]" 
//                                                         : index === 1 
//                                                         ? "sticky left-[60px] bg-[#F5F5F5] z-30 w-[200px] min-w-[200px] max-w-[200px]" 
//                                                         : ""
//                                                 }`}
//                                                 style={
//                                                     index === 0 
//                                                         ? { left: '0px' }
//                                                         : index === 1 
//                                                         ? { left: '60px' }
//                                                         : {}
//                                                 }
//                                             >
//                                                 {header.isCheckbox ? (
//                                                     <input type="checkbox" className="mx-auto w-5 h-5" />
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
//                                             className="even:bg-[#F3FAFF] text-lg relative border-b border-gray-100"
//                                         >
//                                             <td className={`text-center px-2 py-[16px] sticky left-0 z-10 border-r border-white w-[60px] min-w-[60px] max-w-[60px] ${index % 2 === 0 ? 'bg-white' : 'bg-[#F3FAFF]'}`}>
//                                                 {row.hasCheckbox ? (
//                                                     <input type="checkbox" className="w-5 h-5 border-blue" />
//                                                 ) : (
//                                                     row.checkbox
//                                                 )}
//                                             </td>
//                                             <td className={`px-2 py-[16px] sticky left-[60px] z-10 border-r border-white w-[200px] min-w-[200px] max-w-[200px] ${index % 2 === 0 ? 'bg-white' : 'bg-[#F3FAFF]'}`}>
//                                                 <span>{row.name}</span>
//                                             </td>
//                                             <td className="px-4 py-[16px] text-lg w-[150px] min-w-[150px]">{row.text}</td>
//                                             <td className="px-4 py-[16px] text-lg w-[150px] min-w-[150px]">{row.type}</td>
//                                             <td className="px-4 py-[16px] text-lg w-[200px] min-w-[200px]">{row.email || "---"}</td>
//                                         </tr>
//                                     ))}
//                                 </tbody>
//                             </table>
//                         </div>
//                     </div>
//                     <div className='pl-6 pr-6'>
//                         <Pagination />
//                     </div>

//                 </div>
//             </div>
//         </>
//     )
// }

// export default OtherListContact

import React, { useState } from 'react'
import EntitySearch from '../EntitySearch'
import Pagination from '../../common/Pagination';
import { Link } from 'react-router-dom';
import BackButton from '../../../assets/icons/Back.svg'
import TitleWithBackButton from "../../common/TitleWithBackButton"
import SortIcon from '../../../assets/icons/SortIcon.svg'
import Plusicon from '../../../assets/icons/Plus.svg'

const OtherListContact = () => {
    // State to track selected checkboxes
    const [selectedItems, setSelectedItems] = useState([]);
    const [selectAll, setSelectAll] = useState(false);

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
        { id: 1, name: "Jaydon Torff", text: "+11234567890", type: "+11234567890", email: "troff@gmail.com", hasCheckbox: true },
        { id: 2, name: "Ryan Culhane", text: "---", type: "---", email: "ryan@yahoo.com", hasCheckbox: true },
        { id: 3, name: "Talan Gouse", text: "+11234567890", type: "+11234567890", email: "talan@gmail.com", hasCheckbox: true },
        { id: 4, name: "Talan Botosh", text: "+11234567890", type: "+11234567890", email: "botosh@yahoo.com", hasCheckbox: true },
        { id: 5, name: "Nolan Franci", text: "---", type: "---", email: "nolan@gmail.com", hasCheckbox: true },
        { id: 6, name: "James Culhane", text: "+11234567890", type: "+11234567890", email: "james@gmail.com", hasCheckbox: true },
        { id: 7, name: "Brandon Korsgaard", text: "+11234567895", type: "---", email: "brandon@yahoo.com", hasCheckbox: true },
        { id: 8, name: "Cooper Bergson", text: "+11234567890", type: "+11234567890", email: "cooper@gmail.com", hasCheckbox: true },
    ];


    const handleCheckboxChange = (itemId) => {
        setSelectedItems(prev => {
            if (prev.includes(itemId)) {
                return prev.filter(id => id !== itemId);
            } else {
                return [...prev, itemId];
            }
        });
    };


    const handleSelectAll = () => {
        if (selectAll) {
            setSelectedItems([]);
        } else {
            setSelectedItems(tableData.map(item => item.id));
        }
        setSelectAll(!selectAll);
    };

    React.useEffect(() => {
        if (selectedItems.length === tableData.length) {
            setSelectAll(true);
        } else if (selectedItems.length === 0) {
            setSelectAll(false);
        } else {
            setSelectAll(false);
        }
    }, [selectedItems, tableData.length]);

    return (
        <>
            {/* --------------------------------------------------------------------------------Header And Back Button-------------------------------------------------- */}
            <div className='font-Montserrat w-full'>
                <div className='flex justify-between  pt-10 pb-6'>
                   

                    <TitleWithBackButton title="Manage Contact" path="ManageContactsTest1" />
                </div>
                
                {/* -------------------------------------------------------------------------------Department Selection------------------------------------------------------------------*/}
                <div className='bg-white rouneded-lg '>
                    <div className='pl-6 pr-6 pt-8 pb-8'>
                        <div className='flex justify-between items-center'>
                            <fieldset className=' border-[1.5px] border-[#C4C4C4] 1200:w-[737px] h-[50px] px-3 rounded-lg  text-[13px]'>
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
                            
                            {/* ----------------------------------------------------------------------------Add to List Button -----------------------------------------*/}
                            {selectedItems.length > 0 && (
                                <Link 
                                    to="/admin/ManageContactsTest1" 
                                    state={{ selectedContacts: selectedItems }}
                                    className='bg-blue  text-white px-6 py-3 pl-6  rounded-lg font-medium flex items-center gap-2'
                                >
                                    <img src={Plusicon} alt="Plus Icon" />
                                    <span className='text-lg font-bold'>Add to List</span>
                                   
                                </Link>
                            )}
                        </div>
                    </div>
                    <div className=''>
                        <EntitySearch />
                    </div>
                    {/* -------------------------------------------------------------------------------------------Table--------------------------------------------------------- */}
                    <div className="font-Montserrat text-lg py-[32px]">
                        <div className="overflow-x-auto border border-gray-200 rounded-lg">
                            <table className="w-full text-sm text-left relative">
                                <thead className="bg-[#F5F5F5] text-gray-700 sticky top-0 z-20">
                                    <tr>
                                        {tableHeaders.map((header, index) => (
                                            <th
                                                key={index}
                                                className={`px-2 py-2 text-lg border-r border-gray-200 last:border-r-0 ${
                                                    header.isCheckbox ? "text-center" : ""
                                                } ${
                                                    index === 0 
                                                        ? "sticky left-0 bg-[#F5F5F5] z-30 w-[60px] min-w-[60px] max-w-[60px]" 
                                                        : index === 1 
                                                        ? "sticky left-[60px] bg-[#F5F5F5] z-30 w-[200px] min-w-[200px] max-w-[200px]" 
                                                        : ""
                                                }`}
                                                style={
                                                    index === 0 
                                                        ? { left: '0px' }
                                                        : index === 1 
                                                        ? { left: '60px' }
                                                        : {}
                                                }
                                            >
                                                {header.isCheckbox ? (
                                                    <input 
                                                        type="checkbox" 
                                                        className="mx-auto w-5 h-5" 
                                                        checked={selectAll}
                                                        onChange={handleSelectAll}
                                                    />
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
                                            className="even:bg-[#F3FAFF] text-lg relative border-b border-gray-100"
                                        >
                                            <td className={`text-center px-2 py-[16px] sticky left-0 z-10 border-r border-white w-[60px] min-w-[60px] max-w-[60px] ${index % 2 === 0 ? 'bg-white' : 'bg-[#F3FAFF]'}`}>
                                                {row.hasCheckbox ? (
                                                    <input 
                                                        type="checkbox" 
                                                        className="w-5 h-5 border-blue" 
                                                        checked={selectedItems.includes(row.id)}
                                                        onChange={() => handleCheckboxChange(row.id)}
                                                    />
                                                ) : (
                                                    row.checkbox
                                                )}
                                            </td>
                                            <td className={`px-2 py-[16px] sticky left-[60px] z-10 border-r border-white w-[200px] min-w-[200px] max-w-[200px] ${index % 2 === 0 ? 'bg-white' : 'bg-[#F3FAFF]'}`}>
                                                <span>{row.name}</span>
                                            </td>
                                            <td className="px-4 py-[16px] text-lg w-[150px] min-w-[150px]">{row.text}</td>
                                            <td className="px-4 py-[16px] text-lg w-[150px] min-w-[150px]">{row.type}</td>
                                            <td className="px-4 py-[16px] text-lg w-[200px] min-w-[200px]">{row.email || "---"}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className='pl-6 pb-24 pr-6'>
                        <Pagination />
                    </div>

                </div>
            </div>
        </>
    )
}

export default OtherListContact