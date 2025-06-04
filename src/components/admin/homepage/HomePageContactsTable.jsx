import React from "react";
import Infoicon2 from "../../../assets/icons/Infoicon2.svg";
import udarrow from "../../../assets/icons/updown.svg";
import { broadcastListData } from "../../../data/HomeDashboardData";

const HomePageContactsTable = () => {
  return (
    <>
      <div className="w-full h-[81.95%] overflow-y-auto rounded-b-[10px] [&::-webkit-scrollbar]:w-[5px] [&::-webkit-scrollbar]:border [&::-webkit-scrollbar-track]:bg-gray [&::-webkit-scrollbar-thumb]:bg-tertiary [&::-webkit-scrollbar-thumb]:rounded-[50px]">
        <table className="w-full text-left">
          <thead className="text-[clamp(16px,2.5vw,18px)] bg-gray text-black font-medium font-Montserrat">
            <tr>
              <th className="px-4 py-2 font-medium">
                Broadcast List Name
                <img
                  src={udarrow}
                  className="inline w-4 h-4 ml-2"
                  alt="Sort by Broadcast List Name"
                />
              </th>
            </tr>
          </thead>
          <tbody className="font-Montserrat">
            {broadcastListData?.map((item, index) => {
              const isInfoRow =
                item.name === "MBS Demo 1" || item.name === "MBS Demo 2";

              const tooltipText =
                item.name === "MBS Demo 1"
                  ? "Assign by Admin (View List)"
                  : item.name === "MBS Demo 2"
                  ? "Assign by Admin"
                  : "";

              return (
                <tr
                  key={index}
                  className="even:bg-tabrow text-[clamp(16px,2.5vw,18px)] text-black"
                >
                  <td className="p-4">
                    <span className="flex items-center relative group">
                      {item.name}
                      {item.hasInfo && isInfoRow && (
                        <div className="ml-3 relative flex items-center">
                          <img
                            src={Infoicon2}
                            className="inline w-5 h-5 text-tertiary cursor-pointer"
                            alt="info"
                          />
                          <div className="absolute bottom-full mb-2 hidden group-hover:flex bg-black text-white text-xs px-2 py-1 rounded shadow-md z-10 whitespace-nowrap">
                            {tooltipText}
                          </div>
                        </div>
                      )}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default HomePageContactsTable;
