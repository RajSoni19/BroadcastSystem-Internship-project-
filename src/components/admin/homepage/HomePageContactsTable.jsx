{
  /*---------------------------------------------ALL IMPORTS---------------------------------------*/
}
import React from "react";
import Infoicon2 from "../../../assets/icons/Infoicon2.svg";
import udarrow from "../../../assets/icons/updown.svg";
import { broadcastListData } from "../../../data/HomeDashboardData";

const HomePageContactsTable = () => {
  return (
    <>
      {/*-------------------------------------------------------Table Container---------------------------------------*/}
      <div className="w-full h-[81.95%] overflow-y-auto rounded-b-[10px]">
        <table className="w-full text-left">
          <thead className="text-[clamp(16px,2.5vw,18px)] bg-gray text-black font-medium font-Montserrat">
            <tr>
              {/*----------------------Table Column Name----------------------*/}
              <th className="px-4 py-2 font-medium">
                Broadcast List Name
                <img
                  src={udarrow}
                  className="inline w-3 h-3 ml-2"
                  alt="Sort by Broadcast List Name"
                />
              </th>
            </tr>
          </thead>
          {/*----------------------Table Body----------------------*/}
          <tbody className="font-Montserrat">
            {broadcastListData?.map((item, index) => (
              <tr
                key={index}
                className="even:bg-tabrow  text-[clamp(16px,2.5vw,18px)]  text-black"
              >
                {/*-------------------------------------------------------Rows---------------------------------------*/}
                <td className="p-4">
                  <span className="flex items-center">
                    {item.name}
                    {item.hasInfo && (
                      <img
                        src={Infoicon2}
                        className="inline w-5 h-5 ml-3 text-tertiary"
                      />
                    )}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default HomePageContactsTable;
