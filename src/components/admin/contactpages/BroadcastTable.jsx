import React, { useState } from "react";
import { Link } from "react-router-dom";
import ThreedotIcon from "../../../assets/icons/threedots.svg";
import sorticon from "../../../assets/icons/SortIcon.svg";

const tableHeaders = [
  { label: "", isCheckbox: true },
  { label: "Broadcast List Name", sortable: true },
  { label: "Recepients", sortable: true },
];

const tableData = [
  { name: "Test 1", text: "250" },
  { name: "MBS Demo 1", text: "500" },
  { name: "MBS Demo 2", text: "100" },
  { name: "MBS Demo 3", text: "75" },
  { name: "MBS Demo 4", text: "125" },
  { name: "MBS Demo 5", text: "225" },
  { name: "MBS Demo 6", text: "60" },
  { name: "MBS Demo 7", text: "440" },
];

const BroadcastTable = ({ openEditPopup, setShowDelete }) => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [selectedLists, setSelectedLists] = useState([]);

  const toggleDropdown = (index) => {
    setOpenDropdown(openDropdown === index ? null : index);
  };

  const handleCheckboxChange = (name) => {
    let updatedList = [...selectedLists];
    if (updatedList.includes(name)) {
      updatedList = updatedList.filter((item) => item !== name);
    } else {
      updatedList.push(name);
    }

    setSelectedLists(updatedList);

    
    if (updatedList.includes("Test 1")) {
      setShowDelete(true);
    } else {
      setShowDelete(false);
    }
  };

  const handleEditClick = () => {
    openEditPopup("Test 1");
  };

  return (
    <div className="font-Montserrat py-[32px]">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-[#F5F5F5] text-gray-700">
            <tr>
              {tableHeaders.map((header, index) => (
                <th
                  key={index}
                  className={`px-4 py-2 ${header.isCheckbox ? "text-center" : ""}`}
                >
                  {header.isCheckbox ? (
                    <input type="checkbox"  className="mx-auto" />
                  ) : header.sortable ? (
                    <div className="flex items-center gap-2">
                      {header.label}
                      <img src={sorticon} alt="Sort Icon" className="h-[20px] w-[20px]" />
                    </div>
                  ) : (
                    header.label
                  )}
                </th>
              ))}
              <th></th>
            </tr>
          </thead>
          <tbody>
            {tableData.map((row, index) => (
              <tr key={index} className="hover:bg-gray-50 even:bg-blue-50 relative">
                <td className="text-center">
                  <input
                    type="checkbox"
                    checked={selectedLists.includes(row.name)}
                    onChange={() => handleCheckboxChange(row.name)}
                  />
                </td>
                <td className="px-4 py-2">{row.name}</td>
                <td className="px-4 py-2">{row.text}</td>
                <td className="px-4 py-2 relative">
                  <button onClick={() => toggleDropdown(index)}>
                    <img src={ThreedotIcon} alt="Menu icon" />
                  </button>

                  {openDropdown === index && (
                    <div className="absolute right-0 mt-2 rounded-lg bg-[#ECF7FE] w-[187px] shadow-lg z-10">
                      <div className="py-2 divide-y divide-gray-200">
                        <Link
                          to="/admin/ManageContactsTest1"
                          className="block px-4 py-2 text-blue-600 font-medium hover:bg-blue-100"
                        >
                          View Contact
                        </Link>

                        <button
                          onClick={handleEditClick}
                          className="px-4 py-2 w-full flex justify-start text-blue-600 hover:bg-[#CCECFE] cursor-pointer"
                        >
                          Edit List Name
                        </button>
                        <Link
                          to="#"
                          className="block px-4 py-2 text-[#D02F44] hover:bg-[#CCECFE]"
                        >
                          Delete List
                        </Link>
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

export default BroadcastTable;
