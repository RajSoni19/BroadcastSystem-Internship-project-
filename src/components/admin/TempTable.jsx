// import React from "react";
// import VectorIcon from '../../assets/icons/threedots.svg';
// import SortIcon from '../../assets/icons/SortIcon.svg'

// const TempTable = () => {
//     return (
//         <div className="p-4 font-family-montserrat">
//             <div className="overflow-x-auto">
//                 <table className="min-w-full border border-white text-sm text-left">
//                     <thead className="bg-gray-100 text-gray-700 uppercase">
//                         <tr>
//                             <th className="checkbox py-[11px] px-[15px]"  ><input type="checkbox" /></th>
//                             <th className=" align-middle px-4 py-2 flex gap-5">Template Name<img src={SortIcon} alt="Sort Icon" /></th>
//                             <th className=" px-4 py-2 ">Approved Template text <img src={SortIcon} alt="Sort Icon" /></th>
//                             <th className=" px-4 py-2">Template Type<img src={SortIcon} alt="Sort Icon" /></th>
//                             <th className="Border border-white "></th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         <tr className="hover:bg-gray-50">
//                             <td className="py-[11px] px-[15px]"><input type="checkbox" /></td>
//                             <td className="border border-white px-4 py-2">Wellness Promotion </td>
//                             <td className="border border-white px-4 py-2">Hello, draft message draft </td>
//                             <td className="border border-white px-4 py-2">Text</td>
//                             <td><div className=" "><img src={VectorIcon} alt="Vector icon" /></div></td>
//                         </tr>
//                         <tr className="hover:bg-gray-50">
//                             <td className="py-[11px] px-[15px]"> <input type="checkbox" /> </td>
//                             <td className="border border-white px-4 py-2">Param Institute</td>
//                             <td className="border border-white px-4 py-2">Hello, draft message draft</td>
//                             <td className="border border-white px-4 py-2">Text</td>
//                             <td><img src={VectorIcon} alt="Vector icon" /></td>
//                         </tr>
//                         <tr className="hover:bg-gray-50">
//                             <td className="py-[11px] px-[15px]"><input type="checkbox" /></td>
//                             <td className="border border-white px-4 py-2">Param Greetings</td>
//                             <td className="border border-white px-4 py-2">Hello, draft message draft</td>
//                             <td className="border border-white px-4 py-2">Video</td>
//                             <td><img src={VectorIcon} alt="Vector icon" /></td>
//                         </tr>
//                         <tr className="hover:bg-gray-50">
//                             <td className="py-[11px] px-[15px]"><input type="checkbox" /></td>
//                             <td className="border border-white px-4 py-2">Param Institute</td>
//                             <td className="border border-white px-4 py-2">Hello, draft message draft</td>
//                             <td className="border border-white px-4 py-2">Text</td>
//                             <td><img src={VectorIcon} alt="Vector icon" /></td>
//                         </tr>
//                         <tr className="hover:bg-gray-50">
//                             <td className="py-[11px] px-[15px]"><input type="checkbox" /></td>
//                             <td className="border border-white px-4 py-2">Healthcare Promotion</td>
//                             <td className="border border-white px-4 py-2">Hello, draft message draft</td>
//                             <td className="border border-white px-4 py-2">Image</td>
//                             <td><img src={VectorIcon} alt="Vector icon" /></td>
//                         </tr>
//                         <tr className="hover:bg-gray-50">
//                             <td className="py-[11px] px-[15px]"><input type="checkbox" /></td>
//                             <td className="border border-white px-4 py-2">Institute Promotion</td>
//                             <td className="border border-white px-4 py-2">Hello, draft message draft</td>
//                             <td className="border border-white px-4 py-2">Image</td>
//                             <td><img src={VectorIcon} alt="Vector icon" /></td>
//                         </tr>
//                         <tr className="hover:bg-gray-50">
//                             <td className="py-[11px] px-[15px]"><input type="checkbox" /></td>
//                             <td className="border border-white px-4 py-2">Param Institute Greetings</td>
//                             <td className="border border-white px-4 py-2">Hello, draft message draft</td>
//                             <td className="border border-white px-4 py-2">Text</td>
//                             <td><img src={VectorIcon} alt="Vector icon" /></td>
//                         </tr>
//                         <tr className="hover:bg-gray-50">
//                             <td className="py-[11px] px-[15px]"><input type="checkbox" /></td>
//                             <td className="border border-white px-4 py-2">Param Adult Day Care Greetings</td>
//                             <td className="border border-white px-4 py-2">Hello, draft message draft</td>
//                             <td className="border border-white px-4 py-2">Image</td>
//                             <td><img src={VectorIcon} alt="Vector icon" /></td>
//                         </tr>
//                     </tbody>
//                 </table>
//             </div>
//         </div>
//     );
// };

// export default TempTable;

import React from "react";
import VectorIcon from "../../assets/icons/threedots.svg";
import SortIcon from "../../assets/icons/SortIcon.svg";

// --------------------------------------------HEADERS----------------------------------------------------------
const tableHeaders = [
  { label: "", isCheckbox: true },
  { label: "Template Name", sortable: true },
  { label: "Approved Template Text", sortable: true },
  { label: "Template Type", sortable: true },
  { label: "", isIcon: true },
];

// ------------------------------------------------------ROW DATA-----------------------------------------------------------------------------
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
  return (
    <div className="p-4 font-family-montserrat">
      <div className="overflow-x-auto">
        <table className="min-w-full border border-white text-sm text-left">
          <thead className="bg-gray-100 text-gray-700 uppercase">
            <tr>
              {tableHeaders.map((header, index) => (
                <th
                  key={index}
                  className={`px-4 py-2 ${
                    header.isCheckbox ? "checkbox py-[11px] px-[15px]" : ""
                  }`}
                >
                  {header.isCheckbox ? (
                    <input type="checkbox" />
                  ) : header.sortable ? (
                    <div className="flex items-center gap-2">
                      {header.label}
                      <img src={SortIcon} alt="Sort Icon" />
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
              <tr key={index} className="hover:bg-gray-50 even:bg-blue-50">
                <td className="py-[11px] px-[15px]">
                  <input type="checkbox" />
                </td>
                <td className="border border-white px-4 py-2">{row.name}</td>
                <td className="border border-white px-4 py-2">
                  {row.text}{" "}
                  <a
                    href="#"
                    className="text-blue-600 underline hover:text-blue-800"
                  >
                    Read more
                  </a>
                </td>
                <td className="border border-white px-4 py-2">{row.type}</td>
                <td className="px-4 py-2">
                  <img src={VectorIcon} alt="Vector icon" />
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

