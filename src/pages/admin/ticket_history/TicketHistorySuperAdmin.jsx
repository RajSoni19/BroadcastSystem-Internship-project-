{/*-----------------------All imports-----------------------*/}
import React, { useState } from "react";
import TitleWithBackButton from "../../../components/common/TitleWithBackButton";
import EntitySearch from "../../../components/admin/EntitySearch";
import udarrow from "../../../assets/icons/updown.svg";
import smallarr from "../../../assets/icons/rightarr.svg";
import greatarr from "../../../assets/icons/leftarr.svg";
import ThreeDot from "../../../assets/icons/threedots.svg";
import Filter from "../../../components/common/FilterStatusAndSubmitted";
import Pagination from "../../../components/common/Pagination";

{/*-----------------------Table Data-----------------------*/}

const data = [
  {
    userId: "10001",
    ticketId: "001",
    name: "Jaydon Torff",
    problemType: "Login Issue",
    priority: "High Priority",
    subject: "Billing and Pricing",
    status: { label: "New", color: "bg-orange-500" },
    submitted: "2023-03-20",
    lastUpdate: "2023-03-23",
  },
  {
    userId: "10002",
    ticketId: "002",
    name: "Ryan Culhane",
    problemType: "Bug Report",
    priority: "Low Priority",
    subject: "WhatsApp Media Template",
    status: { label: "Open", color: "bg-blue-600" },
    submitted: "2023-03-20",
    lastUpdate: "2023-03-23",
  },
  {
    userId: "10003",
    ticketId: "003",
    name: "Talan Gouse",
    problemType: "My Account",
    priority: "General Priority",
    subject: "Official Business",
    status: { label: "In-Progress", color: "bg-green-600" },
    submitted: "2023-03-20",
    lastUpdate: "2023-03-23",
  },
  {
    userId: "10009",
    ticketId: "004",
    name: "Lindsey Donin",
    problemType: "Payment Issue",
    priority: "Medium Priority",
    subject: "WhatsApp Template",
    status: { label: "Pending", color: "bg-yellow-400" },
    submitted: "2023-03-20",
    lastUpdate: "2023-03-23",
  },
  {
    userId: "10017",
    ticketId: "0045",
    name: "Brandon Korsgaard",
    problemType: "Login Issue",
    priority: "Low Priority",
    subject: "WhatsApp Template",
    status: { label: "Closed", color: "bg-gray-600" },
    submitted: "2023-03-20",
    lastUpdate: "2023-03-23",
  },
];

const TicketHistorySuperAdmin = () => {
  
  {/*-----------------------Three dot button drop down-----------------------*/}
  const [openDropdown, setOpenDropdown] = useState(null);
  const toggleDropdown = (index) => {
    setOpenDropdown(openDropdown === index ? null : index);
  };

  {/*-----------------------Sttus button useState-----------------------*/}

  const [selected, setSelected] = useState("All");
  const [isOpen, setIsOpen] = useState(false);
  const options = ["All", "New", "Open", "In-Progress", "Pending", "Closed"];
  {/*-----------------------Sybmitted button useState-----------------------*/}
  const [selected1, setSelected1] = useState("All");
  const [isOpen1, setIsOpen1] = useState(false);
  const optionsSubmitted = [
    "All",
    "Last 24 Hours",
    "Last Week",
    "Last 30 days",
    "Last 90 days",
    "Last 6 months",
  ];
  const filteredData =
    selected === "All"
      ? data
      : data.filter((item) => item.status.label === selected);

  return (
    <>
      <div className="p-10 w-full">
        {/*----------------------Ticket History Title----------------------*/}
        <div className="text-2xl font-medium mb-4">
          <TitleWithBackButton title="Ticket History" />
        </div>

        {/*----------------------Main white page----------------------*/}
        <div className="bg-white shadow-xl rounded-lg w-full flex flex-col gap-3 h-[calc(100% - 26vh)] overflow-y-auto">
          <div className="flex flex-col">
            {/*----------------------Container1----------------------*/}
            <Filter
              selected={selected}
              setSelected={setSelected}
              isOpen={isOpen}
              setIsOpen={setIsOpen}
              options={options}
              selected1={selected1}
              setSelected1={setSelected1}
              isOpen1={isOpen1}
              setIsOpen1={setIsOpen1}
            />

            {/*----------------------Container2-----------------------*/}
            <div className="p-[2%]">
              <EntitySearch />
            </div>
          </div>

          {/*----------------------Continer3 (Table)----------------------*/}
          <div>
            <table className="w-full text-sm text-left ">
              <thead className="text-lg bg-gray-100 text-black font-[500] font-Montserrat">
                <tr>
                  {/*----------------------Table Column Name----------------------*/}
                  <th className="p-4 pr-2">
                    User ID
                    <img src={udarrow} className="inline w-3 h-3 ml-1" />
                  </th>
                  <th className="p-4 pr-2 ">
                    Ticket ID
                    <img src={udarrow} className="inline w-3 h-3 ml-1" />
                  </th>
                  <th className="p-4">
                    Name <img src={udarrow} className="inline w-3 h-3 ml-1" />
                  </th>

                  <th className="p-4">
                    Problem Type
                    <img src={udarrow} className="inline w-3 h-3 ml-1" />
                  </th>
                  <th className="p-4">
                    Priority
                    <img src={udarrow} className="inline w-3 h-3 ml-1" />
                  </th>
                  <th className="p-4">
                    Subject
                    <img src={udarrow} className="inline w-3 h-3 ml-1" />
                  </th>
                  <th className="p-4">
                    Status <img src={udarrow} className="inline w-3 h-3 ml-1" />
                  </th>
                  <th className="p-4">
                    Submitted
                    <img src={udarrow} className="inline w-3 h-3 ml-1" />
                  </th>
                  <th className="p-4">
                    Last Update
                    <img src={udarrow} className="inline w-3 h-3 ml-1" />
                  </th>
                  <th className=""></th>
                </tr>
              </thead>
              {/*----------------------Table Body----------------------*/}
              <tbody className="font-Montserrat">
                {data.map((item, index) => (
                  <tr
                    key={index}
                    className="even:bg-tabrow hover:bg-gray-300 text-lg text-black-500"
                  >
                    <td className="p-4">{item.userId}</td>
                    <td className="p-4 text-tertiary underline">{item.ticketId}</td>
                    <td className="p-4">{item.name}</td>

                    <td className="p-4">{item.problemType}</td>
                    <td className="p-4">{item.priority}</td>
                    <td className="p-4">{item.subject}</td>
                    <td className="p-4">
                      <span className="flex items-center gap-2">
                        <span
                          className={`w-3 h-3 rounded-full ${item.status.color}`}
                        ></span>
                        {item.status.label}
                      </span>
                    </td>
                    <td className="p-4">{item.submitted}</td>
                    <td className="p-4">{item.lastUpdate}</td>

                    <td className="px-2 py-1">
                      <button
                        className="cursor-pointer"
                        onClick={() => toggleDropdown(index)}
                      >
                        <img
                          src={ThreeDot}
                          className="w-7 h-6"
                          alt="Vector icon"
                        />
                      </button>

                      {openDropdown === index && (
                        <div className="absolute right-2  z-10 w-40 bg-[#ECF7FE] border rounded">
                          <button className="w-full text-left px-4 py-2 text-xs font-Montserrat hover:bg-[#CCECFE]">
                            View Attachments
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/*----------------------White page footer section----------------------*/}
          <Pagination/>
        </div>
      </div>
    </>
  );
};

export default TicketHistorySuperAdmin;
