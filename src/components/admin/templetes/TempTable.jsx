import React, { useState } from "react";
import VectorIcon from "../../../assets/icons/threedots.svg";
import SortIcon from "../../../assets/icons/SortIcon.svg";

// ---------------------------------------------------Table headers----------------------------------------------
const tableHeaders = [
  { label: "", isCheckbox: true },
  { label: "Template Name", sortable: true },
  { label: "Approved Template Text", sortable: true },
  { label: "Template Type", sortable: true },
  { label: "", isIcon: true },
];

// -------------------------------------------------Sample data-----------------------------------------------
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
    <div className="font-Montserrat text-lg py-8 overflow-x-auto">
      <table className="min-w-[800px] w-full text-sm text-left border-collapse">
        <thead className="bg-[#F5F5F5] text-gray-700">
          <tr>
            {tableHeaders.map((header, index) => (
              <th
                key={index}
                className={`
                  px-2 py-2 text-lg whitespace-nowrap bg-[#F5F5F5]
                  ${index === 0 ? "sticky left-0 z-20" : ""}
                  ${index === 1 ? "sticky left-[30px] z-20" : ""}
                `}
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
          {tableData.map((row, index) => {
            const rowBg = index % 2 === 0 ? "bg-white" : "bg-[#F3FAFF]";
            return (
              <tr key={index} className={`text-lg relative ${rowBg}`}>
                <td className={`px-2 py-2 sticky left-0 z-10 text-center ${rowBg}`}>
                  <input type="checkbox" className="w-5 h-5" />
                </td>
                <td className={`px-2 py-2 sticky left-[30px] z-10 ${rowBg}`}>
                  {row.name}
                </td>
                <td className={`px-4 py-2 ${rowBg}`}>
                  {row.text}{" "}
                  <a
                    href="#"
                    className="text-blue underline hover:text-blue-800"
                  >
                    Read more
                  </a>
                </td>
                <td className={`px-4 py-2 ${rowBg}`}>{row.type}</td>
                <td className={`px-2 py-2 relative w-[50px] h-[74px] laptop:h-[54px] ${rowBg}`}>
                  <button onClick={() => toggleDropdown(index)}>
                    <img src={VectorIcon} alt="Menu icon" className="" />
                  </button>
                  {/* -------------------------------------------------drop down-------------------------- */}
                  {openDropdown === index && (
                    <div className="absolute right-0 mt-2 rounded-lg bg-[#ECF7FE] w-[187px] shadow-lg z-10">
                      <div className="py-2 divide-y text-sm divide-gray-200">
                        <button className="px-4 py-2 w-full text-left text-blue font-medium hover:bg-hoverblue">
                          Edit Template
                        </button>
                        <button className="px-4 py-2 w-full text-left text-[#D02F44] hover:bg-[#CCECFE]">
                          Delete Template
                        </button>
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
  );
};

export default TempTable;

