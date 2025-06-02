//---------------------------------------ALL IMPORTS---------------------------------------------
import React from "react";
import udarrow from "../../../assets/icons/updown.svg";
import { activityData } from "../../../data/HomeDashboardData";

const HomePageActivityTable = () => {
  return (
    <>
      {/*-------------------------------------------------------Table Container---------------------------------------*/}
      <div className="w-full tablet: laptop:h-[81.95%] overflow-y-auto rounded-b-[10px]">
        <table className="w-full  text-left max-h-100 overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-blue-100 [&::-webkit-scrollbar-thumb]:bg-blue-500 [&::-webkit-scrollbar-thumb]:rounded-md ">
          {/*-------------------------------------------------------Table Header---------------------------------------*/}
          <thead className="text-[clamp(16px,2.5vw,18px)] bg-gray text-black font-ml font-Montserrat">
            <tr>
              {/*-------------------------------------------------------All Columns---------------------------------------*/}

              <th className="px-4 py-2 font-medium mobile:sticky left-0 z-2 bg-gray ">
                Date
                <img
                  src={udarrow}
                  className="inline w-4 h-4 ml-2"
                  alt="Sort by Date"
                />
              </th>

              <th className="px-4 py-2 font-medium ">
                Message Type
                <img
                  src={udarrow}
                  className="inline w-4 h-4 ml-2"
                  alt="Sort by Message Type"
                />
              </th>

              <th className="px-4 py-2 font-medium">
                Contact Category
                <img
                  src={udarrow}
                  className="inline w-4 h-4 ml-2"
                  alt="Sort by Contact Category"
                />
              </th>

              <th className="px-4 py-2 font-medium">
                Name
                <img
                  src={udarrow}
                  className="inline w-4 h-4 ml-2"
                  alt="Sort by Name"
                />
              </th>
            </tr>
          </thead>
          {/*-------------------------------------------------------Table Body---------------------------------------*/}
          <tbody className="font-Montserrat text-[clamp(16px,2.5vw,18px)]">
            {activityData?.map((item, index) => (
              <tr
                key={index}
                className="even:bg-tabrow odd:bg-white text-[clamp(16px,2.5vw,18px)] text-black"
              >
                {/*-------------------------------------------------------Rows---------------------------------------*/}
                <td
                  className={`p-4 sticky left-0 z-10 ${
                    index % 2 === 0 ? "bg-white" : "bg-tabrow"
                  }`}
                >
                  {item.date}
                </td>

                <td className="p-4">{item.messageType}</td>
                <td className="p-4">{item.contactCategory}</td>
                <td className="p-4">{item.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default HomePageActivityTable;
