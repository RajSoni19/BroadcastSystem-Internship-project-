import React from "react";
import TitleWithBackButton from "../../../components/admin/TitleWithBackButton";
import cricle1 from "../../../assets/images/circle1.png";
import cricle2 from "../../../assets/images/circle2.png";

const TicketHistoryChatSuperAdmin = () => {
  return (
    <>
      <div className="p-4">
        <div className="text-2xl font-medium mb-4">
          <TitleWithBackButton title="Ticket History Chat" />
        </div>

        <div className="bg-white shadow-xl rounded-lg w-full flex gap-4 h-[72vh] overflow-hidden">

          {/*----------------------Left Section---------------------*/}
          <div className="w-[49%] bg-[#F3F9FF] flex flex-col p-6 relative font-Montserrat">

            {/*----------------------2 Circle Images---------------------*/}
            <img src={cricle2} className="absolute left-0  bottom-0" />
            <img src={cricle1} className="absolute right-0 top-[30%]" />

            {/*------------------------Content------------------------*/}

            {/*----------------------Title---------------------*/}

            <h2 className="text-xl font-semibold">
              WhatsApp template is not working
            </h2>

            <div className="mb-2 mt-2 text-base">
              <p>
                Ticket ID: <span>001</span>
              </p>
              <p className="mt-2">
                Status: <span>Open</span>
              </p>
              <p className="mt-2">
                Priority: <span>Low</span>
              </p>
              <p className="mt-2">
                Last Updated:
                <span className="text-black font-medium ml-1">
                  2023-03-23 4:00 PM
                </span>
              </p>
            </div>

            {/*----------------------Section Having Radio Buttons---------------------*/}

            <div className=" flex flex-col text-base font-Montserrat">
                {/*----------------------Section1---------------------*/}
              <div className="flex items-start gap-1">
                <p className="w-[200px] font-medium mt-1">Change Status:</p>
                <div className="flex flex-wrap gap-2 gap-y-2 w-full">
                  {["New", "Open", "In-Progress", "Pending", "Closed"].map(
                    (status, index) => (
                      <label
                        key={status}
                        className={`flex items-center gap-1 w-[30%]`}
                      >
                        <input
                          type="radio"
                          name="status"
                          className="form-radio border-8 border-primary checked:border-primary"
                        />
                        {status}
                      </label>
                    )
                  )}
                </div>
              </div>

              {/*----------------------Section 2---------------------*/}

              <div className="flex text-base items-start mb-6 mt-2">
                <p className="w-[200px] font-medium mt-1">Change Priority:</p>
                <div className="flex flex-wrap mt-1 gap-y-2 gap-2 w-full">
                  {["High", "Medium", "Low", "General"].map((status, index) => (
                    <label
                      key={status}
                      className={`flex items-center gap-1 w-[30%]`}
                    >
                      <input type="radio" name="status" />
                      {status}
                    </label>
                  ))}
                </div>
              </div>
            </div>
            {/*----------------------Update Button---------------------*/}
            <div className="flex w-full justify-center"><button className="bg-white text-primary justify-center border-primary w-[30%]  border-2 py-1 rounded ">
              Update
            </button></div>
          </div>

          {/*----------------------Right Section---------------------*/}

          <div className="bg-white w-full ">
            <div className="bg-white w-full p-6 flex flex-col justify-between h-full">
              {/*----------------------Cotainer 1---------------------*/}
              <div className="container1  border-1 border-bordercolor rounded p-3 flex flex-col gap-4 mb-4">

                {/*--------------------User Message--------------------*/}
                <div className="self-end bg-[#E2F0FF] text-black rounded-lg p-3 w-[48%]">
                  <div className="text-sm mb-4">
                    <ul className="flex justify-between">
                        <li>You</li>
                        <li>2023-03-20 9:00 AM</li>
                    </ul>
                  </div>
                  <div className="mt-1 text-base mb-2">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Nunc vulputate libero et velit interdum, ac aliquet odio
                    mattis.
                    <br />
                    Class aptent taciti sociosqu ad litora torquent per conubia
                    nostra, per inceptos himenaeos.
                  </div>
                  <button className="mt-4 rounded border-primary border-2 bg-white p-1.5 cursor-pointer text-sm">
                    1. image.jpg
                  </button>
                </div>

                {/*-------------------------Admin Message-------------------*/}
                <div className="bg-gray-100 text-black rounded-lg p-3 max-w-[48%]">
                  <div className="text-sm mb-4">
                    <ul className="flex justify-between">
                        <li>UChat Team</li>
                        <li>2023-03-20 9:00 AM</li>
                    </ul>  
                  </div>
                  <p className="mt-1 text-base">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Nunc vulputate libero et velit interdum, ac aliquet odio
                    mattis.
                  </p>
                </div>
              </div>

              {/*------------------Comment Area----------------*/}
              <div className="continer2 mb-4">
                <div className="text-lg font-semibold mb-2">Comment</div>
                <div>
                  <textarea
                    className="w-full border-1 border-bordercolor rounded-md p-3 resize-none h-[100px]"
                  />
                </div>
              </div>

              {/*------------------File Upload and Submit------------------*/}
              <div className="container3">
                <div className="flex justify-between gap-3">
                    <ul className="flex justify-between gap-20 ">
                  <li className="text-sm font-semibold flex flex-col list-none">
                    <div>Upload Files</div>
                    <div className="bg-[#F0F7FF] text-blue-600 rounded-md px-3 py-1 w-fit text-sm">
                      1. image.jpg
                    </div>
                  </li>
                  <li className="list-none mt-2">
                    <button className="bg-primary text-white px-6 py-2 rounded hover:bg-blue-700">
                      Submit
                    </button>
                  </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TicketHistoryChatSuperAdmin;
