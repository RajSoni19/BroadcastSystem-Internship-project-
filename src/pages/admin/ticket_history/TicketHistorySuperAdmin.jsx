{
  /*-----------------------All imports-----------------------*/
}
import React, { useState } from "react";
import TitleWithBackButton from "../../../components/common/TitleWithBackButton";
import EntitySearch from "../../../components/admin/EntitySearch";
import udarrow from "../../../assets/icons/updown.svg";
import smallarr from "../../../assets/icons/rightarr.svg";
import greatarr from "../../../assets/icons/leftarr.svg";
import ThreeDot from "../../../assets/icons/threedots.svg";
import Filter from "../../../components/common/FilterStatusAndSubmitted";
import Pagination from "../../../components/common/Pagination";
import { TicketHistorySuperAdminData } from "../../../data/TicketHistoryData";
import TicketHistoryChatSuperAdmin from "../../admin/ticket_history/TicketHistoryChatSuperAdmin"
import { Link } from "react-router-dom";


const TicketHistorySuperAdmin = () => {
  {
    /*-----------------------Three dot button drop down-----------------------*/
  }
  const [openDropdown, setOpenDropdown] = useState(null);
  const toggleDropdown = (index) => {
    setOpenDropdown(openDropdown === index ? null : index);
  };

  {
    /*-----------------------Sttus button useState-----------------------*/
  }

  const [selected, setSelected] = useState("All");
  const [isOpen, setIsOpen] = useState(false);
  const options = ["All", "New", "Open", "In-Progress", "Pending", "Closed"];
  {
    /*-----------------------Sybmitted button useState-----------------------*/
  }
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
      ? TicketHistorySuperAdminData
      : TicketHistorySuperAdminData.filter(
          (item) => item.status.label === selected
        );

  return (
    <>
      <div className="mobile:w-screen laptop:w-full mobile:py-8 laptop:py-10  ">
        {/*----------------------Ticket History Title----------------------*/}
        <div className=" mb-6">
          <TitleWithBackButton title="Ticket History" />
        </div>

        {/*----------------------Main white page----------------------*/}
        <div className="mobile:px-0 laptop:px-5 h-[80%] drop-shadow-[0_30px_50px_rgba(19,23,61,0.08)] overflow-y-auto no-scrollbar">
          <div className="w-full  bg-white rounded-lg flex flex-col gap-3 ">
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
           
          </div>
          <EntitySearch />

          {/*----------------------Continer3 (Table)----------------------*/}
          <div className="overflow-x-auto">
            <table className="w-full  text-left ">
              <thead className="text-[clamp(16px,2.5vw,18px)] bg-gray text-black font-Montserrat ">
                <tr>
                  {/*----------------------Table Column Name----------------------*/}
                  <th className="p-3 pr-2 sticky left-0 z-10 bg-gray font-medium">
                    User ID
                    <img src={udarrow} className="inline w-4 h-4 ml-1" />
                  </th>
                  <th className="p-3 font-medium">
                    Ticket ID
                    <img src={udarrow} className="inline w-4 h-4 ml-1" />
                  </th>
                  <th className="p-3 font-medium">
                    Name <img src={udarrow} className="inline w-4 h-4 ml-1" />
                  </th>
                  <th className="p-3 font-medium">
                    Problem Type
                    <img src={udarrow} className="inline w-4 h-4 ml-1" />
                  </th>
                  <th className="p-3 font-medium">
                    Priority
                    <img src={udarrow} className="inline w-4 h-4 ml-1" />
                  </th>
                  <th className="p-1 font-medium">
                    Subject
                    <img src={udarrow} className="inline w-3 h-3 ml-1" />
                  </th>
                  <th className="p-3 font-medium">
                    Status <img src={udarrow} className="inline w-3 h-3 ml-1" />
                  </th>
                  <th className="p-3 font-medium">
                    Submitted
                    <img src={udarrow} className="inline w-3 h-3 ml-1" />
                  </th>
                  <th className="p-3 font-medium">
                    Last Update
                    <img src={udarrow} className="inline w-3 h-3 ml-1" />
                  </th>
                  <th className=""></th>
                </tr>
              </thead>
              {/*----------------------Table Body----------------------*/}
              <tbody className="font-Montserrat text-[clamp(16px,2.5vw,18px)]">
                {filteredData?.map((item, index) => (
                  <tr
                    key={index}
                    className="even:bg-tabrow hover:bg-gray text-[clamp(16px,2.5vw,18px)] text-black"
                  >
                    
                    <td className={`p-4  sticky left-0 z-10 ${
                        index % 2 === 0 ? "bg-white" : "bg-tabrow"
                      }`}> 
                      
                      {item.userId}  </td>
                    <td className="p-4 underline cursor-pointer text-tertiary  "   >
                      <Link to={TicketHistoryChatSuperAdmin} >
                      {item.ticketId}
                    </Link>
                    </td>
                    <td className="p-3">{item.name}</td>
                    <td className="p-3">{item.problemType}</td>
                    <td className="p-3">
                      <span
                        className={`font-medium ${
                          item.priority === "High"
                            ? "text-reddot"
                            : item.priority === "Medium"
                            ? "text-orangedot"
                            : item.priority === "Low"
                            ? "text-greendot"
                            : "text-graydot"
                        }`}
                      >
                        {item.priority}
                      </span>
                    </td>
                    <td className="p-1">{item.subject}</td>
                    <td className="p-3">
                      <span className="flex items-center gap-2">
                        <span
                          className={`w-3 h-3 rounded-full ${item.status.color}`}
                        ></span>
                        {item.status.label}
                      </span>
                    </td>
                    <td className="p-3">{item.submitted}</td>
                    <td className="p-3">{item.lastUpdate}</td>
                    <td className="px-2 py-1">
                      <button
                        className="cursor-pointer w-7 h-7 object-cover"
                        onClick={() => toggleDropdown(index)}
                      >
                        <img
                          src={ThreeDot}
                          className="laptop:w-7 laptop:h-6 tablet:w-20 tablet:h-15"
                          alt="Vector icon"
                        />
                      </button>

                      {openDropdown === index && (
                        <div className="absolute right-2 z-10 w-46 bg-tabrow">
                          <button className="w-full text-left text-sm px-4 py-2 font-Montserrat hover:bg-liteblue hover:w-43">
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
          <Pagination />
        </div>
        </div>
      </div>
    </>
  );
};

export default TicketHistorySuperAdmin;
