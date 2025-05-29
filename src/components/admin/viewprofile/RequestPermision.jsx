import React, { useState } from "react";
import BackButton from "../../../assets/icons/Back.svg";
import { Link } from "react-router-dom";
import TitleWithBackButton from "../../common/TitleWithBackButton";

const RequestPermision = () => {
  const [permissionType, setPermissionType] = useState("broadcast");
  const [department, setDepartment] = useState("Param Wellness");
  const [channels, setChannels] = useState({
    email: false,
    whatsapp: false,
  });

  const handleChannelChange = (e) => {
    setChannels({
      ...channels,
      [e.target.name]: e.target.checked,
    });
  };

  return (
    <div className=" w-full font-Montserrat ">
      <div className="text-2xl font-medium pt- mb-4">
        <TitleWithBackButton title="Request  Permission" path="homepage" />
      </div>

      <div className="p-6 h-[776px] bg-white shadow-sm drop-shadow-[0_30px_50px_rgba(19,23,61,0.08)] rounded-lg w-full flex flex-col">
        <h2 className="text-[clamp(18px,2.61vw,24px)] font-medium mb-4 text-black">
          Permission Type
        </h2>
        <div className="flex mobile:flex-col mobile:items-start laptop:flex-row laptop:items-center gap-8 border-b border-bordercolor pb-4 mb-6 ">
          <label className="flex items-center space-x-2 text-[#2C2C2C] text-[clamp(16px,2.5vw,18px)]">
            <input
              type="radio"
              name="permissionType"
              value="broadcast"
              checked={permissionType === "broadcast"}
              onChange={() => setPermissionType("broadcast")}
              className="text-tertiary focus:ring-1 focus:ring-blue-500 w-6 h-6"
            />
            <span>Broadcast List Permission</span>
          </label>
          <label className="flex items-center space-x-2 text-[#2C2C2C] text-[clamp(16px,2.5vw,18px)]">
            <input
              type="radio"
              name="permissionType"
              value="channel"
              checked={permissionType === "channel"}
              onChange={() => setPermissionType("channel")}
              className="text-blue-600 focus:ring-1 focus:ring-blue-500 w-6 h-6"
            />
            <span>Channel Permission</span>
          </label>
        </div>

        {permissionType === "broadcast" ? (
          <div className="space-y-4 text-[24px] w-full">
            <h3 className="text-[clamp(18px,2.61vw,24px)] text-black font-medium font-Montserrat">
              Broadcast List Permission
            </h3>
            <div>
              <fieldset className=" border-[1.5px] border-bordercolor px-3 rounded-lg text-[13px]  ">
                <legend className="">Department </legend>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="outline-none w-full text-[#232323]  py-[8px] px-[16px] flex justify-center text-[16px]"
                >
                  <option value="Select Department" className="">
                    Select Department
                  </option>
                  <option value="Param Wellness " className="w-3">
                    Param Wellness{" "}
                  </option>
                  <option value="Param Adult Day Care " className="w-3">
                    {" "}
                    Param Adult Day Care{" "}
                  </option>
                  <option value="Param Healthcare " className="w-3">
                    {" "}
                    Param Healthcare{" "}
                  </option>
                  <option value="Param Education " className="w-3">
                    {" "}
                    Param Education{" "}
                  </option>
                  <option value="Param Consultancy " className="w-3">
                    {" "}
                    Param Consultancy{" "}
                  </option>
                </select>
              </fieldset>
            </div>
            <div className=" flex mobile:justify-center transition laptop:justify-start ">
              <button className="bg-blue-600 flex hover:bg-blue-700  transition text-white text-lg font-medium px-5 py-2 rounded-md w-fit">
                Request Broadcast List
              </button>
            </div>
          </div>
        ) : (
          <div className=" space-y-4 font-Montserrat">
            <h3 className="text-[clamp(18px,2.61vw,24px)] flex mobile:flex-col tablet:flex-row text-black font-medium">
              Channel Permission
              <span className=" text-blue-600 flex items-center tablet:px-6 laptop:px-6 text-[clamp(16px,2.61vw,20px)]">
                Current Channel: SMS
              </span>{" "}
            </h3>

            <p className="text-[clamp(16px,2.61vw,18px)]">Available Channel: </p>
            <div className="flex items-center space-x-6 text-[16px]">
              <label className="flex items-center space-x-2  text-gray-700">
                <input
                  type="checkbox"
                  name="email"
                  checked={channels.email}
                  onChange={handleChannelChange}
                  className="text-blue-600 focus:ring-1 focus:ring-blue-500"
                />
                <span className="text-[16px]">Email</span>
              </label>
              <label className="flex items-center space-x-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  name="whatsapp"
                  checked={channels.whatsapp}
                  onChange={handleChannelChange}
                  className="text-blue-600 focus:ring-1 focus:ring-blue-500"
                />
                <span className="text-[16px]">WhatsApp</span>
              </label>
            </div>
            <div className=" flex mobile:justify-center laptop:justify-start ">
              <button className="bg-blue-600 flex hover:bg-blue-700  transition text-white text-lg font-medium px-5 py-2 rounded-md w-fit">
                Request Channel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RequestPermision;
