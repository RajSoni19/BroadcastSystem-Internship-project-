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
    <div className=" font-Montserrat py-[32px]">
      <div className="overflow-x-auto">
        <table className="w-full border border-white text-sm text-left">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              {tableHeaders.map((header, index) => (
                <th
                  key={index}
                  className={`px-4 py-2 ${
                    header.isCheckbox ? "text-center" : ""
                  }`}
                >
                  {header.isCheckbox ? (
                    <input type="checkbox" className="mx-auto" />
                  ) : header.sortable ? (
                    <div className="flex items-center gap-2">
                      {header.label}
                      <img src={SortIcon} alt="Sort Icon" className="object-right h-[20px] w-[20px] " />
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
              <tr key={index} className="hover:bg-gray-50 even:bg-blue-50 relative">
                <td className="text-center">
                  <input type="checkbox" />
                </td>
                <td className="px-4 py-2">{row.name}</td>
                <td className="px-4 py-2">
                  {row.text}{" "}
                  <a
                    href="#"
                    className="text-blue-600 underline hover:text-blue-800"
                  >
                    Read more
                  </a>
                </td>
                <td className="px-4 py-2">{row.type}</td>
                <td className="px-4 py-2 ">
                  <button onClick={() => toggleDropdown(index)}>
                    <img src={VectorIcon} alt="Vector icon" />
                  </button>
{/* -----------------------------------------------------------------DropDown----------------------------------------------------------------------- */}
                  {openDropdown === index && (
                    <div className="absolute right-2 top-8 z-10 w-40 bg-[#ECF7FE] border rounded">
                      <button className="w-full text-left px-4 py-2 hover:bg-[#CCECFE]">
                        Edit Template
                      </button>
                      <button className="w-full text-left px-4 py-2 text-red-600 hover:bg-[#CCECFE]">
                        Delete Template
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

export default TempTable;
