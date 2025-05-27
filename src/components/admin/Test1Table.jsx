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
        <div className="font-Montserrat text-lg py-[32px] overflow-y-auto ">
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-gray text-gray-700">
                        <tr>
                            {tableHeaders.map((header, index) => (
                                <th
                                    key={index}
                                    className={`px-2 py-2 sticky text-lg ${header.isCheckbox ? "text-center" : ""}`}
                                >
                                    {header.isCheckbox ? (
                                        <input type="checkbox" className="mx-auto w-5 h-5 sticky" />
                                    ) : header.sortable ? (
                                        <div className="flex items-center gap-2 ">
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
                                <td className="text-center px-2">
                                    {row.hasCheckbox ? (
                                        <input type="checkbox" className="w-5 h-5 border-blue sticky left-0" />
                                    ) : (
                                        row.checkbox
                                    )}
                                </td>
                                <td className="px-2 py-2 mobile:sticky">{row.name}</td>
                                <td className="px-4 py-2 text-lg">{row.text}</td>
                                <td className="px-4 py-2 text-lg">{row.type}</td>
                                <td className="px-4 py-2 text-lg">{row.email || "---"}</td>
                                <td className="px-2 py-2 relative">
                                    <button onClick={() => toggleDropdown(index)}>
                                        <img src={VectorIcon} alt="Menu icon" />
                                    </button>
                                    {openDropdown === index && (
                                        <div className="absolute right-0 mt-2 rounded-lg bg-[#ECF7FE] w-[187px] shadow-lg z-10">
                                            <div className="py-2 divide-y text-sm divide-gray-200">
                                                <Link
                                                    to="/admin/EditContact" 
                                                    className="block px-4 py-2 text-blue font-medium hover:bg-blue-100"
                                                >
                                                    Edit Contact
                                                </Link>
                                                <button className="px-4 py-2 w-full flex justify-start text-[#D02F44] hover:bg-[#CCECFE] cursor-pointer">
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
        </div>
    );
};
export default Test1Table;
