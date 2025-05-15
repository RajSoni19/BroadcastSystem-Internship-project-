import React from "react";
import udarrow from "../../assets/icons/updown.svg";
import smallarr from "../../assets/icons/rightarr.svg";
import greatarr from "../../assets/icons/leftarr.svg";
import EntitySearch from "../../components/admin/EntitySearch";

const data = [
  {
    userId: "0158",
    date: "2023-01-30",
    amount: "$30.00",
    status: { label: "Approved", color: "bg-green-500" },
    type: "Recharge",
  },
  {
    userId: "0156",
    date: "2023-01-14",
    amount: "$20.00",
    status: { label: "Approved", color: "bg-green-500" },
    type: "Recurring",
  },
  {
    userId: "4895",
    date: "2022-02-15",
    amount: "$50.00",
    status: { label: "Declined", color: "bg-[#FF8986]" },
    type: "Recurring",
  },
  {
    userId: "3658",
    date: "2022-03-22",
    amount: "$100.00",
    status: { label: "Approved", color: "bg-green-500" },
    type: "Recurring",
  },
  {
    userId: "4589",
    date: "2022-04-20",
    amount: "$60.00",
    status: { label: "Declined", color: "bg-[#FF8986]" },
    type: "Recharge",
  },
  {
    userId: "0364",
    date: "2022-05-20",
    amount: "$55.00",
    status: { label: "Approved", color: "bg-green-500" },
    type: "Recharge",
  },
  {
    userId: "7895",
    date: "2022-06-26",
    amount: "$40.50",
    status: { label: "Approved", color: "bg-green-500" },
    type: "Recurring",
  },
  {
    userId: "1365",
    date: "2022-07-30",
    amount: "$80.00",
    status: { label: "Approved", color: "bg-green-500" },
    type: "Recharge",
  },
];

const BillingPaymentHistory = () => {
  return (
    <div className="p-6">

      {/*----------------------Payement History Title----------------------*/}
      <div className="text-2xl font-medium mb-4">Payment History</div>

      {/*----------------------Main white page----------------------*/}
      <div className="bg-white shadow rounded-lg p-4 space-y-4">
        <div className="flex flex-col">

          {/*----------------------Container1----------------------*/}
          <div className="flex flex-wrap items-center justify-between gap-4 w-full">
            <div className="flex gap-20">

              
              <div className="flex gap-4">
                {/*----------------------Start Date----------------------*/}
                <fieldset className="border rounded px-3 pt-1 pb-2 w-90">
                <legend className="text-xs text-gray-500 px-1">
                  Start Date
                </legend>
                <input type="date" className="w-full outline-none text-sm" />
                </fieldset>

                {/*----------------------End Date----------------------*/}
                <fieldset className="border rounded px-3 pt-1 pb-2 w-90">
                <legend className="text-xs text-gray-500 px-1">End Date</legend>
                <input type="date" className="w-full outline-none text-sm" />
                </fieldset>
              </div>

              {/*----------------------Apply Button----------------------*/}
              <button className="bg-blue text-white px-5 h-12 mt-3 rounded text-sm ">
                Apply Filters
              </button>
            </div>
          </div>

          {/*----------------------Container2-----------------------*/}
          <div>
            <EntitySearch />
          </div>

        </div>

        {/*----------------------Continer3 (Table)----------------------*/}
        <div>
          <table className="w-full text-sm text-left text-gray-700">
            <thead className="text-xs uppercase bg-gray-100 text-gray-600">
              <tr>

                {/*----------------------Table Column Name----------------------*/}
                <th className="p-4">
                  User ID <img src={udarrow} className="inline w-3 h-3 ml-1" />
                </th>
                <th className="p-4">
                  Date of Payment{" "}
                  <img src={udarrow} className="inline w-3 h-3 ml-1" />
                </th>
                <th className="p-4">
                  Amount <img src={udarrow} className="inline w-3 h-3 ml-1" />
                </th>
                <th className="p-4">
                  Status <img src={udarrow} className="inline w-3 h-3 ml-1" />
                </th>
                <th className="p-4">
                  Type <img src={udarrow} className="inline w-3 h-3 ml-1" />
                </th>
              </tr>
            </thead>
            {/*----------------------Table Body----------------------*/}
            <tbody>
              {data.map((item, index) => (
                <tr key={index} className="even:bg-tabrow hover:bg-gray-100">
                  <td className="p-4">{item.userId}</td>
                  <td className="p-4">{item.date}</td>
                  <td className="p-4">{item.amount}</td>
                  <td className="p-4">
                    <span className="flex items-center gap-2">
                      <span
                        className={`w-2 h-2 rounded-full ${item.status.color}`}
                      ></span>
                      {item.status.label}
                    </span>
                  </td>
                  <td className="p-4">{item.type}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/*----------------------White page footer section----------------------*/}
        <div className="flex justify-between items-center text-sm text-gray-600">
          <div>Showing 1 to 5 of 5 entries</div>
          <div className="flex items-center gap-2">
            <img src={greatarr} className="w-4 h-4 cursor-pointer" />
            <button className="w-6 h-6 rounded bg-blue-600 text-white">
              1
            </button>
            <button className="w-6 h-6 rounded hover:bg-gray-200">2</button>
            <button className="w-6 h-6 rounded hover:bg-gray-200">3</button>
            <span>...</span>
            <button className="w-6 h-6 rounded hover:bg-gray-200">5</button>
            <img src={smallarr} className="w-4 h-4 cursor-pointer" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BillingPaymentHistory;
