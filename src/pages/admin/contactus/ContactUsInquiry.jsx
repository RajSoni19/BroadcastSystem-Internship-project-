import React, { useState } from "react";
import EntitySearch from "../../../components/admin/EntitySearch";
import Threedot from "../../../assets/icons/threedots.svg";
import udarrow from "../../../assets/icons/updown.svg";
import { ContactUsInquiryData } from "../../../data/ContactUsData";
import Pagination from "../../../components/common/Pagination";

const ContactUsInquiry = () => {
  const [selected, setSelected] = useState([]);
  const allSelected = selected.length === ContactUsInquiryData.length;

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelected(ContactUsInquiryData.map((_, idx) => idx));
    } else {
      setSelected([]);
    }
  };

  const handleSelect = (idx) => {
    setSelected((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const truncateMessage = (message, wordLimit = 15) => {
    const words = message.split(" ");
    if (words.length > wordLimit) {
      return words.slice(0, wordLimit).join(" ") + " ...";
    }
    return message;
  };

  return (
    <>
      <div className="mobile:w-screen laptop:w-full mobile:py-8 laptop:py-10w-full z-0 overflow-hidden">
        {/*--------------------------Main White Page Container---------------------------*/}
        <div className="bg-white drop-shadow-[0_30px_50px_rgba(19,23,61,0.08)] rounded-lg mobile:w-screen laptop:w-full overflow-y-auto h-[100%]">
          <div className="w-full flex flex-col ">
            <h1 className="text-[clamp(20px,2.8vw,24px)] p-6 font-semibold mb-1 font-Montserrat">
              Contact Us Inquiry
            </h1>

            {/*----------------------------------EntitySearch component------------------------------*/}
            <div className="mb-4">
              <EntitySearch />
            </div>

            {/*----------------------------------------------------------------- Table container -----------------------------------------*/}
            <div className="relative  overflow-scroll">
              <table className=" text-sm text-left mt-4 w-full ">
                {/*----------------------------------------------------------------- Table header with column titles and sort icons -----------------------------------------*/}
                <thead className="text-[clamp(16px,2.5vw,18px)] bg-gray text-black font-medium font-Montserrat">
                  <tr>
                    <th className="px-4 pr-2 bg-gray sticky z-10 left-0 font-medium" >
                      <div className="flex items-center gap-4">
                        <input
                          type="checkbox"
                          className="w-5 h-5 accent-tertiary"
                          checked={allSelected}
                          onChange={handleSelectAll}
                        />
                        <div className="flex items-center gap-1 font-medium">
                          Name
                          <img
                            src={udarrow}
                            className="inline w-3 h-3 ml-1"
                            alt="sort"
                          />
                        </div>
                      </div>
                    </th>

                    <th className=" py-4 font-medium">
                      Email
                      <img
                        src={udarrow}
                        className="inline w-3 h-3 ml-1"
                        alt="sort"
                      />
                    </th>
                    <th className="py-4 pr-2 font-medium">
                      Contact No.
                      <img
                        src={udarrow}
                        className="inline w-3 h-3 ml-1"
                        alt="sort"
                      />
                    </th>
                    <th className="py-4 pl-2 font-medium">
                      Message
                      <img
                        src={udarrow}
                        className="inline w-3 h-3 ml-1"
                        alt="sort"
                      />
                    </th>
    
                  </tr>
                </thead>

                {/*----------------------------------------------------------------- Table body mapping through ContactUsInquiryData -----------------------------------------*/}
                <tbody className="font-Montserrat text-[clamp(16px,2.5vw,18px)]">
                  {ContactUsInquiryData.map((inquiry, index) => (
                    <tr
                      key={index}
                      className="even:bg-tabrow hover:bg-gray text-black w-full"
                    >
                      <td
                        className={`pl-4 py-4  sticky left-0 z-10 ${
                          index % 2 === 0 ? "bg-white" : "bg-tabrow"
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <input
                            type="checkbox"
                            className="w-5 h-5 border border-tertiary"
                            checked={selected.includes(index)}
                            onChange={() => handleSelect(index)}
                          />
                          {inquiry.name}
                        </div>
                      </td>

                      <td className="">{inquiry.email}</td>
                      <td className="pr-2">{inquiry.mobile}</td>
                      <td className=" pl-2 w-[48%] whitespace-normal">
                        {truncateMessage(inquiry.message, 5)}
                        {inquiry.message.split(" ").length > 5 && (
                          <span className="text-tertiary underline cursor-pointer">
                            Read More
                          </span>
                        )}
                      </td>
                
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Pagination />
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactUsInquiry;