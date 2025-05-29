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
import { TicketHistoryUserData } from "../../../data/TicketHistoryData";
import Infoicon from "../../../assets/icons/Infoicon2.svg";

{
  /*-----------------------Table Data-----------------------*/
}

const TicketHistoryUser = () => {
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
      ? TicketHistoryUserData
      : TicketHistoryUserData.filter((item) => item.status.label === selected);

  return (
    <>
      <div className="mobile:w-screen laptop:w-full mobile:py-8 laptop:py-10">
        {/*----------------------Ticket History Title----------------------*/}
        <div className="text-2xl font-medium mb-4 mobile:px-4 laptop:px-5 tablet:px-8">
          <TitleWithBackButton title="Ticket History" />
        </div>

        {/*----------------------Main white page----------------------*/}
        <div className="bg-white drop-shadow-[0_30px_50px_rgba(19,23,61,0.08)] rounded-lg w-full flex flex-col gap-3 h-[calc(100% - 26vh)] overflow-y-auto">
          <div className="flex flex-col px-4">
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
            <div className="px-2 py-6">
              <EntitySearch />
            </div>
          </div>

          {/*----------------------Continer3 (Table)----------------------*/}
          <div className="overflow-x-auto">
            <table className=" text-sm text-left mt-4 w-full">
              <thead className="text-[clamp(16px,2.5vw,18px)] bg-gray text-black font-mediumfont-Montserrat">
                <tr>
                  {/*----------------------Table Column Name----------------------*/}
                  <th className={`p-4 pr-2 sticky left-0 z-10 bg-gray`}>
                    Ticket ID
                    <img src={udarrow} className="inline w-3 h-3 ml-1" />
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
              <tbody className="font-Montserrat text-[clamp(16px,2.5vw,18px)]">
                {TicketHistoryUserData?.map((item, index) => (
                  <tr
                    key={index}
                    className="even:bg-tabrow hover:bg-gray text-[clamp(16px,2.5vw,18px)]text-black"
                  >
                    <td
                      className={`p-4 text-tertiary underline sticky left-0 z-10 ${
                        index % 2 === 0 ? "bg-white" : "bg-tabrow"
                      }`}
                    >
                      {index === 1 && (
                        <img
                          src={Infoicon} 
                          alt="Info"
                          className="inline-block w-4 h-4 mr-2 flex"
                        />
                      )}
                      {item.ticketId}
                    </td>

                    <td className="p-4">{item.problemType}</td>
                    <td className="p-4">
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
                        className="cursor-pointer w-7 h-7 object-cover"
                        onClick={() => toggleDropdown(index)}
                      >
                        <img
                          src={ThreeDot}
                          className="w-full h-full"
                          alt="Menu icon"
                        />
                      </button>

                      {openDropdown === index && (
                        <div className="absolute right-2  z-10 w-46 bg-tabrow ">
                          <button className="w-full text-left text-sm px-4 py-2  font-Montserrat hover:bg-liteblue hover:w-43">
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
    </>
  );
};

export default TicketHistoryUser;
