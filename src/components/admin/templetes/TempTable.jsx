import React, { useState } from "react";
import VectorIcon from "../../../assets/icons/threedots.svg";
import SortIcon from "../../../assets/icons/SortIcon.svg";

// --------------------------------------------HEADERS----------------------------------------------------------
const tableHeaders = [
  { label: "", isCheckbox: true },
  { label: "Template Name", sortable: true },
  { label: "Approved Template Text", sortable: true },
  { label: "Template Type", sortable: true },
  { label: "", isIcon: true },
];

// ------------------------------------------------------ROW DATA------------------------------------------------
const tableData = [
  { name: "Wellness Promotion", text: "Hello, draft message draft", type: "Text" },
  { name: "Param Institute", text: "Hello, draft message draft", type: "Text" },
  { name: "Param Greetings", text: "Hello, draft message draft", type: "Video" },
  { name: "Param Institute", text: "Hello, draft message draft", type: "Text" },
  { name: "Healthcare Promotion", text: "Hello, draft message draft", type: "Image" },
  { name: "Institute Promotion", text: "Hello, draft message draft", type: "Image" },
  { name: "Param Institute Greetings", text: "Hello, draft message draft", type: "Text" },
  { name: "Param Adult Day Care Greetings", text: "Hello, draft message draft", type: "Image" },
];

const TempTable = () => {
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (index) => {
    setOpenDropdown(openDropdown === index ? null : index);
  };

  return (
    <div className="font-Montserrat text-lg py-[32px]">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-[#F5F5F5] text-gray-700">
            <tr>
              {tableHeaders.map((header, index) => (
                <th key={index} className={`px-2 py-2 text-lg ${header.isCheckbox ? "text-center" : ""}`} >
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
              <tr key={index} className="even:bg-[#F3FAFF] text-lg relative">
                <td className="text-center px-2">
                  <input type="checkbox" className="w-5 h-5 border-blue" />
                </td>
                <td className="px-2 py-2">{row.name}</td>
                <td className="px-4 py-2 text-lg">
                  {row.text}{" "}
                  <a
                    href="#"
                    className="text-blue-600 underline hover:text-blue-800"
                  >
                    Read more
                  </a>
                </td>
                <td className="px-4 py-2 text-lg">{row.type}</td>
                <td className="px-2 py-2 relative">
                  <button onClick={() => toggleDropdown(index)}>
                    <img src={VectorIcon} alt="Menu icon" />
                  </button>
                  {/* -----------------------------------------------------------------DropDown----------------------------------------------------------------------- */}
                  {openDropdown === index && (
                    <div className="absolute right-0 mt-2 rounded-lg bg-[#ECF7FE] w-[187px] shadow-lg z-10">
                      <div className="py-2 divide-y text-sm  divide-gray-200">
                        <button className="px-4 py-2 w-full flex justify-start text-blue font-medium hover:bg-hoverblue cursor-pointer">
                          Edit Template
                        </button>
                        <button className="px-4 py-2 w-full flex justify-start text-[#D02F44] hover:bg-[#CCECFE] cursor-pointer">
                          Delete Template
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

export default TempTable;