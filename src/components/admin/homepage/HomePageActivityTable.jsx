import React from "react";
import udarrow from "../../../assets/icons/updown.svg";

const data = [
  {
    date: "2023-01-30",
    messageType: "SMS",
    contactCategory: "Department",
    name: "Gretchen Saris",
  },
  {
    date: "2023-01-14",
    messageType: "Email",
    contactCategory: "Broadcast List",
    name: "Lydia Curtis",
  },
  {
    date: "2022-02-15",
    messageType: "WhatsApp",
    contactCategory: "Direct Message",
    name: "Cheyenne Geidt",
  },
  {
    date: "2022-03-22",
    messageType: "SMS",
    contactCategory: "All",
    name: "Jordyn Rhiel Madsen",
  },
  {
    date: "2022-02-15",
    messageType: "WhatsApp",
    contactCategory: "Direct Message",
    name: "Cheyenne Geidt",
  },
  {
    date: "2022-02-15",
    messageType: "WhatsApp",
    contactCategory: "Direct Message",
    name: "Cheyenne Geidt",
  },
];

const HomePageActivityTable = () => {
  return (
    <>
      {/*-------------------------------------------------------Table Container---------------------------------------*/}
      <div className="w-full tablet: laptop:h-[81.95%] overflow-y-auto rounded-b-[10px]">
        <table className="w-full  text-left ">
          {/*-------------------------------------------------------Table Header---------------------------------------*/}
          <thead className="text-[clamp(16px,2.5vw,18px)] bg-gray-100 text-black font-medium font-Montserrat">
            <tr>
              {/*-------------------------------------------------------All Columns---------------------------------------*/}

              <th className="px-4 py-2  ">
                Date
                <img
                  src={udarrow}
                  className="inline w-3 h-3 ml-2"
                  alt="Sort by Date"
                />
              </th>

              <th className="px-4 py-2  ">
                Message Type
                <img
                  src={udarrow}
                  className="inline w-3 h-3 ml-2"
                  alt="Sort by Message Type"
                />
              </th>

              <th className="px-4 py-2">
                Contact Category
                <img
                  src={udarrow}
                  className="inline w-3 h-3 ml-2"
                  alt="Sort by Contact Category"
                />
              </th>

              <th className="px-4 py-2">
                Name
                <img
                  src={udarrow}
                  className="inline w-3 h-3 ml-2"
                  alt="Sort by Name"
                />
              </th>
            </tr>
          </thead>
          {/*-------------------------------------------------------Table Body---------------------------------------*/}
          <tbody className="font-Montserrat">
            {data.map((item, index) => (
              <tr key={index} className="even:bg-tabrow text-[clamp(16px,2.5vw,18px)] text-black-500">
                {/*-------------------------------------------------------Rows---------------------------------------*/}
                <td className="p-4">{item.date}</td>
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
