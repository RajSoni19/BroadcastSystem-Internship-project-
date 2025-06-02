import React, { useState } from "react";
import { Link } from "react-router-dom";
import ThreedotIcon from "../../../assets/icons/threedots.svg";
import sorticon from "../../../assets/icons/SortIcon.svg";
import infoIcon from "../../../assets/icons/Infoicon2.svg"; 
// --------------------------------------------------------------------Table Data-------------------------------------------------------------------------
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

    setShowDelete(updatedList.length > 0);
  };

  const handleEditClick = () => {
    openEditPopup("Test 1");
  };

  return (
    <div className="font-Montserrat  text-lg py-[32px]">
      <div className="overflow-x-auto">
        {/* -----------------------------------------------------------------------------Table---------------------------------------------------------------------- */}
        <table className="w-full text-sm text-left text-[clamp(16px,1.5vw,18px)]">
          {/* ----------------------------------------------------------------------------------Header--------------------------------------------------------------- */}
          <thead className="bg-[#F5F5F5] text-gray-700">
            <tr>
              {tableHeaders.map((header, index) => (
                <th
                  key={index}
                  className={`px-2 py-2 text-[clamp(16px,2vw,18px)] text-black font-medium ${header.isCheckbox ? "text-center" : ""}`}
                >
                  {header.isCheckbox ? (
                    <input type="checkbox" className="mx-auto w-5 h-5" />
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
            {/* ---------------------------------------------------------------------------Tooltip------------------------------------------------------------------------ */}
            {tableData.map((row, index) => {
              const isInfoRow =
                row.name === "MBS Demo 1" || row.name === "MBS Demo 2";
              const tooltipText =
                row.name === "MBS Demo 1"
                  ? "Assign by Admin (View List)"
                  : row.name === "MBS Demo 2"
                  ? "Assign by Admin"
                  : "";

              return (
                // -------------------------------------------------------------------------------Table body------------------------------------------------------------------
                <tr key={index} className=" even:bg-[#F3FAFF] font-normal text-lg relative">
                  <td className="text-center px-2">
                    {!isInfoRow && (
                      <input
                        type="checkbox"
                        className="w-5 h-5 border-blue "
                        checked={selectedLists.includes(row.name)}
                        onChange={() => handleCheckboxChange(row.name)}
                      />
                    )}
                  </td>
                  <td className="px-2 py-2 flex items-center gap-2">
                    {isInfoRow && (
                      <div className="relative group ">
                        <img src={infoIcon} alt="Info" className="h-5 w-5" />
                        <div className="absolute z-10 hidden group-hover:block text-white text-xs bg-black rounded px-2 py-1 left-6 top-0 whitespace-nowrap">
                          {tooltipText}
                        </div>
                      </div>
                    )}
                    {row.name}
                  </td>
                  <td className="px-4 py-2 text-lg ">{row.text}</td>
                  <td className="px-2 py-2 relative">
                    <button onClick={() => toggleDropdown(index)}>
                      <img src={ThreedotIcon} alt="Menu icon" />
                    </button>

                    {/* -------------------------------------------------------------------DROPDOWN------------------------------------------------------------------------ */}
                    {openDropdown === index && (
                      <div className="absolute right-0 mt-2 rounded-lg bg-[#ECF7FE] w-[187px] shadow-lg z-10">
                        <div className="py-2 divide-y text-sm divide-gray-200">
                          <Link
                            to="/admin/ManageContactsTest1"
                            className="block px-4 py-2 text-blue font-medium hover:bg-blue-100"
                          >
                            View Contact
                          </Link>

                          <button
                            onClick={handleEditClick}
                            className="px-4 py-2 w-full flex justify-start text-blue hover:bg-[#CCECFE] cursor-pointer"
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
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BroadcastTable;