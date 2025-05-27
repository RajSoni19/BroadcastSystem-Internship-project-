{/*------------------All Imports------------------*/}
import React from "react";
import TitleWithBackButton from "../../../components/common/TitleWithBackButton";
import cricle1 from "../../../assets/images/circle1.png";
import cricle2 from "../../../assets/images/circle2.png";
import Cancel from "../../../assets/icons/Cancel.svg";
import Sendicon from "../../../assets/icons/Sendicon.svg";
import Attachments from "../../../assets/icons/attachments.svg"

const TicketHistoryChatSuperAdmin = () => {
  return (
    <>
      {/*------------------Title------------------*/}
      <div className="p-4">
        <div className="text-2xl font-medium mb-4">
          <TitleWithBackButton title="Ticket History Chat" />
        </div>

        {/*------------------Main page------------------*/}
        <div className="bg-white drop-shadow-[0_30px_50px_rgba(19,23,61,0.08)] rounded-lg w-full flex mobile:flex-col tablet:flex-col  laptop:flex-row  gap-4 h-[calc(100% - 26vh)]; overflow-hidden">
          {/*----------------------Left Section---------------------*/}
          <div className="w-[49%] bg-liteblue flex flex-col p-6 relative font-Montserrat w-full">
            {/*----------------------2 Circle Images---------------------*/}
            <img src={cricle2} className="absolute left-0  bottom-0" />
            <img src={cricle1} className="absolute right-0 top-[18%]" />

            {/*------------------------Left section Content------------------------*/}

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
              <div className="flex items-start gap-1 mt-1">
                <p className="w-[200px] font-medium mt-1">Change Status:</p>
                <div className="flex flex-wrap gap-2  mt-[-6px] w-full">
                  {["New", "Open", "In-Progress", "Pending", "Closed"].map(
                    (status, index) => (
                      <label
                        key={status}
                        className={`flex items-center gap-1 w-[30%]`}
                      >
                        <input
                          type="radio"
                          name="status"
                          className="form-radio border-2 border-primary checked:border-primary checked:border-8"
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
                <div className="flex flex-wrap mt-1 gap-2 ml-1 w-full">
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
            <div className="flex w-full justify-center">
              <button className="bg-white text-tertiary justify-center border-tertiary w-[30%]  border-2 py-1 rounded font-medium">
                Update
              </button>
            </div>
          </div>

          {/*----------------------Right Section---------------------*/}

          <div className="bg-white w-full ">
            <div className="bg-white w-full p-6 flex flex-col justify-between h-full">
              {/*----------------------Cotainer 1---------------------*/}
              <div className="container1  border-1 border-bordercolor rounded p-3 flex flex-col gap-4 mb-4">
                {/*--------------------User Message--------------------*/}
                <div className="self-end bg-hoverblue text-black rounded-lg p-3 w-[48%] mb-4">
                  <div className="text-base mb-4">
                    <ul className="flex justify-between font-Montserrat">
                      <li className="font-ml">You</li>
                      <li>2023-03-20 9:00 AM</li>
                    </ul>
                  </div>
                  <div className="mt-1 text-base mb-2 font-Montserrat">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Nunc vulputate libero et velit interdum, ac aliquet odio
                    mattis.
                    <br />
                    Class aptent taciti sociosqu ad litora torquent per conubia
                    nostra, per inceptos himenaeos.
                  </div>
                  <button className="mt-4 rounded border-tertiary border-1 bg-white p-1.5 px-4 cursor-pointer text-sm font-Montserrat">
                    1. image.jpg
                  </button>
                </div>

                {/*-------------------------Admin Message-------------------*/}
                <div className="bg-gray text-black rounded-lg p-3 max-w-[48%]">
                  <div className="text-base mb-2">
                    <ul className="flex justify-between font-Montserrat">
                      <li className="font-ml">UChat Team</li>
                      <li>2023-03-20 9:00 AM</li>
                    </ul>
                  </div>
                  <p className="mt-1 text-base font-Montserrat">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Nunc vulputate libero et velit interdum, ac aliquet odio
                    mattis.
                  </p>
                </div>
              </div>

              {/*------------------Comment Area----------------*/}
              <div className="continer2 mb-4">
                <div className="text-lg font-semibold mb-2 font-Montserrat">Comment</div>
                <div>
                  <textarea className="w-full border-1 border-bordercolor rounded-md p-3  z-0 resize-none h-[calc(100%-85vh)] " />
                  <div className="flex justify-end">
                    <img src={Attachments} className="z-10 mt-[-3%] mr-1 w-5 h-5 cursor-pointer"></img>
                  </div>
                </div>
              </div>

              {/*------------------File Upload and Submit------------------*/}
              <div className="container3 flex items-center justify-between font-Montserrat">
                <div className="container3 flex items-center justify-between">
                  <div className="flex flex-col items-start gap-3">
                    {/*------------------Uploaded files------------------*/}
                    <div className="text-base font-semibold">
                      Uploaded files:
                    </div>
                    <div className="flex flex-wrap gap-1">
                      <div className="flex items-center bg-liteblue text-black rounded px-3 py-1 gap-1 text-sm font-Montserrat">
                        1. image.jpg
                        <img
                          src={Cancel}
                          className="w-4 h-4 cursor-pointer"
                          alt="Cancel"
                        ></img>
                      </div>   
                    </div>
                  </div>
                </div>
                {/*------------------Submit button------------------*/}
                <button className="bg-tertiary flex gap-2 font-[700] text-white text-lg px-6 py-2 rounded font-Montserrat cursor-pointer">
                  <img src={Sendicon} className="w-4 h-4 mt-1.5 "></img>
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TicketHistoryChatSuperAdmin;
