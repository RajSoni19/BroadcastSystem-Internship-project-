import React, { useState } from "react";
import VectorIcon from '../../assets/icons/threedots.svg';
import { Link } from "react-router-dom";
import SortIcon from '../../assets/icons/SortIcon.svg';
import ContactDelete from './popupbuttons/ContactDelete'; 

// --------------------------------------------HEADERS----------------------------------------------------------
const tableHeaders = [
    { label: "", isCheckbox: true },
    { label: "Name", sortable: true },
    { label: "SMS No. 1", sortable: true },
    { label: "WhatsApp No.", sortable: true },
    { label: "Email", sortable: true },
    { label: "", isIcon: true },
];

// ------------------------------------------------------ROW DATA------------------------------------------------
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

const Test1Table = () => {
    const [openDropdown, setOpenDropdown] = useState(null);
    const [showDeletePopup, setShowDeletePopup] = useState(false);
    const [contactToDelete, setContactToDelete] = useState(null);

    const toggleDropdown = (index) => {
        setOpenDropdown(openDropdown === index ? null : index);
    };

    const handleDeleteClick = (index) => {
        setContactToDelete(index);
        setShowDeletePopup(true);
        setOpenDropdown(null); // Close the dropdown
    };

    const handleDeleteConfirm = () => {
       
        setShowDeletePopup(false);
        setContactToDelete(null);
    };

    const handleDeleteCancel = () => {
        setShowDeletePopup(false);
        setContactToDelete(null);
    };

    return (
        <div className="font-Montserrat text-lg py-[32px] overflow-y-auto">
            <div className="overflow-x-auto  rounded-lg">
                <table className="w-full text-sm text-left relative">
                    <thead className="bg-gray text-gray-700 sticky top-0 z-20">
                        <tr>
                            {tableHeaders.map((header, index) => (
                                <th
                                    key={index}
                                    className={`px-2 py-2 text-lg border-r border-gray-200 last:border-r-0 ${
                                        header.isCheckbox ? "text-center" : ""
                                    } ${
                                        index === 0 
                                            ? "sticky left-0 bg-gray z-30 w-[60px] min-w-[60px] max-w-[60px]" 
                                            : index === 1 
                                            ? "sticky left-[60px] bg-gray z-30 w-[200px] min-w-[200px] max-w-[200px]" 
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
                                className="even:bg-[#F3FAFF] text-lg relative border-b border-gray-100"
                            >
                                <td className={`text-center px-2 py-2 sticky left-0 z-10 w-[60px]  ${index % 2 === 0 ? 'bg-white' : 'bg-[#F3FAFF]'}`}>
                                    {row.hasCheckbox ? (
                                        <input type="checkbox" className="w-5 h-5 border-blue" />
                                    ) : (
                                        row.checkbox
                                    )}
                                </td>
                                <td className={`px-2 py-2 sticky left-[60px] z-10  w-[200px] ${index % 2 === 0 ? 'bg-white' : 'bg-[#F3FAFF]'}`}>
                                    {row.name}
                                </td>
                                <td className="px-4 py-2 text-lg w-[150px] ">{row.text}</td>
                                <td className="px-4 py-2 text-lg w-[150px] ">{row.type}</td>
                                <td className="px-4 py-2 text-lg w-[200px] ">{row.email || "---"}</td>
                                <td className="px-2 py-2 w-10  ">
                                    <button onClick={() => toggleDropdown(index)}>
                                        <img src={VectorIcon} alt="Menu icon" />
                                    </button>
                                    {openDropdown === index && (
                                        <div className="absolute right-0 mt-2 rounded-lg bg-[#ECF7FE] w-[187px] shadow-lg z-50">
                                            <div className="py-2 text-sm ">
                                                <Link
                                                    to="/admin/EditContact" 
                                                    className="block px-4 py-2 text-blue font-medium hover:bg-blue-100"
                                                >
                                                    Edit Contact
                                                </Link>
                                                <button 
                                                    onClick={() => handleDeleteClick(index)}
                                                    className="px-4 py-2 w-full flex justify-start text-[#D02F44] hover:bg-[#CCECFE] cursor-pointer"
                                                >
                                                    Delete Contact
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Delete Confirmation Popup */}
            {showDeletePopup && (
                <ContactDelete
                    onClose={handleDeleteCancel}
                    onConfirm={handleDeleteConfirm}
                />
            )}
        </div>
    );
};

export default Test1Table;