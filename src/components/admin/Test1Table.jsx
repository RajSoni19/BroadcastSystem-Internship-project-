import React, { useState } from "react";
import VectorIcon from '../../assets/icons/threedots.svg';
import { Link } from "react-router-dom";
import SortIcon from '../../assets/icons/SortIcon.svg';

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

    const toggleDropdown = (index) => {
        setOpenDropdown(openDropdown === index ? null : index);
    };

    return (
        <div className="font-Montserrat py-8">
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left border border-gray-200 rounded">
                    <thead className="bg-[#F5F5F5] text-gray-700">
                        <tr>
                            {tableHeaders.map((header, index) => (
                                <th
                                    key={index}
                                    className={`px-4 py-2 ${header.isCheckbox ? "text-center" : ""}`}
                                >
                                    {header.isCheckbox ? (
                                        <input type="checkbox" className="mx-auto " />
                                    ) : header.sortable ? (
                                        <div className="flex items-center gap-2">
                                            {header.label}
                                            <img src={SortIcon} alt="Sort Icon" className="h-[20px] w-[20px]"/>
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
                                className={`relative hover:bg-gray-50 ${index % 2 === 0 ? "bg-white" : "bg-blue-50"} `}
                            >
                                <td className="text-center px-4 py-2">
                                    {row.hasCheckbox ? (
                                        <input type="checkbox" />
                                    ) : (
                                        row.checkbox
                                    )}
                                </td>
                                <td>{row.name}</td>
                                <td>{row.text}</td>
                                <td className="px-4 py-2">{row.type}</td>
                                <td className="px-4 py-2">{row.email || "---"}</td>
                                <td className="px-4 py-2 relative">
                                    <button onClick={() => toggleDropdown(index)}>
                                        <img src={VectorIcon} alt="Vector icon" />
                                    </button>
                                    {openDropdown === index && (
                                        <div className="absolute right-2 top-8 z-10 w-40 bg-[#ECF7FE] rounded shadow">
                                            <Link
                                                to="/admin/EditContact" 
                                                className="block w-full text-left px-4 py-2 hover:bg-[#CCECFE]"
                                            >
                                                Edit Contact
                                            </Link>
                                            <button className="w-full text-left px-4 py-2 text-red-600 hover:bg-[#CCECFE]">
                                                Delete Contact
                                            </button>
                                        </div>
                                    )}

                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Test1Table;
