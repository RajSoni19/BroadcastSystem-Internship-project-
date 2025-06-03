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
      <div className="mobile:py-8 laptop:py-10">
        <div className="mobile:px-[1%] tablet:px-[1%] laptop:px-[0%]">
          <TitleWithBackButton title="Ticket History Chat" />
        </div>

        <div className="px-5">

        {/*------------------Main page------------------*/}
        <div className=" mobile:w-screen drop-shadow-[0_30px_50px_rgba(19,23,61,0.08)] py-4 rounded-lg w-full flex mobile:flex-col tablet:flex-col  laptop:flex-row  h-[calc(100% - 26vh)]; overflow-hidden no-scrollbar">
          {/*----------------------Left Section---------------------*/}
          <div className="mobile:w-screen tablet:w-screen bg-liteblue flex flex-col p-6  relative font-Montserrat  laptop:w-[70%] overflow-hidden">
            {/*----------------------2 Circle Images---------------------*/}
            <img src={cricle2} className="z-10 absolute tablet:left-[60%] tablet:mt-[46%] 742:mt-[42%] 875:mt-[37%] tablet:w-30 tablet:h-36 tablet:right-500 tablet:shrink-5 tablet:rotate-270 laptop:left-0 laptop:right-60 laptop: laptop:w-45 laptop:h-60 laptop:bottom-0 laptop:rotate-0 mobile:left-[5%] mobile:mt-[92%] mobile:w-30 mobile:h-36 mobile:right-500 mobile:shrink-5 mobile:rotate-270" />
            <img src={cricle1} className="absolute laptop:right-0 laptop:top-[25%] laptop:rotate-0  tablet:rotate-310 tablet:left-[75%] tablet:mt-[-11%] mobile:left-[60%] mobile:w-40 mobile:h-90" />

            {/*------------------------Left section Content------------------------*/}

            {/*----------------------Title---------------------*/}

            <h2 className="text-[clamp(16px,2.62vw,24px)] font-semibold">
              WhatsApp template is not working
            </h2>

            <div className="mb-2 mt-2 text-[clamp(14px,2.5vw,18px)]">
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

            <div className=" flex flex-col text-[clamp(16px,2.5vw,18px)] font-Montserrat z-100">
              {/*----------------------Section1---------------------*/}
              <div className="w-full flex items-start gap-4  mt-1">
                <p className="w-fit font-medium mt-1 ">Change Status:</p>
                <div className="flex flex-wrap gap-4  mt-[-6px] w-full">
                  {["New", "Open", "In-Progress", "Pending", "Closed"].map(
                    (status, index) => (
                      <label
                        key={status}
                        className={`flex items-center gap-2`}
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

              <div className="flex text-[clamp(16px,2.5vw,18px)] items-start mb-6 mt-2 gap-4">
                <p className=" font-medium mt-1 ">Change Priority:</p>
                <div className="flex flex-wrap mt-1 gap-4 w-full">
                  {["High", "Medium", "Low", "General"].map((status, index) => (
                    <label
                      key={status}
                      className={`flex items-center gap-2`}
                    >
                      <input type="radio" name="status" />
                      {status}
                    </label>
                  ))}
                </div>
              </div>
            </div>
            {/*----------------------Update Button---------------------*/}
            <div className="flex w-full  tablet:justify-end mobile:justify-center laptop:justify-center">
              <button className="bg-white text-tertiary  justify-center border-tertiary text-[clamp(16px,2.5vw,18px)]  border-2 py-3 px-6 rounded font-medium z-100">
                Update
              </button>
            </div>
          </div>

          {/*----------------------Right Section---------------------*/}

          <div className="bg-white w-full z-50 mobile:w-screen tablet:w-screen laptop:w-full">
            <div className="bg-white w-full p-8 flex flex-col justify-between h-full">
              {/*----------------------Cotainer 1---------------------*/}
              <div className="container1 border-1 border-bordercolor rounded p-6 flex flex-col gap-4 mb-4">
                {/*--------------------User Message--------------------*/}
                <div className="self-end bg-hoverblue text-black rounded-lg p-3 mobile:w-[85%] tablet:w-[70%] laptop:w-[90%] desktop:w-[48%] mb-4">
                  <div className="text-base mb-4">
                    <ul className="flex justify-between text-[clamp(14px,2.5vw,16px)] font-Montserrat">
                      <li className="font-ml text-[clamp(14px,2.5vw,16px)]">You</li>
                      <li className="text-[clamp(12px,2.5vw,14px)]">2023-03-20 9:00 AM</li>
                    </ul>
                  </div>
                  <div className="mt-1 text-[clamp(14px,2.5vw,16px)] mb-2 font-Montserrat">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Nunc vulputate libero et velit interdum, ac aliquet odio
                    mattis.
                    <br />
                    Class aptent taciti sociosqu ad litora torquent per conubia
                    nostra, per inceptos himenaeos.
                  </div>
                  <button className="mt-4  mobile:hidden tablet:hidden rounded border-tertiary border-1 bg-white p-1.5 px-4 cursor-pointer text-sm font-Montserrat">
                    1. image.jpg
                  </button>
                </div>

                {/*-------------------------Admin Message-------------------*/}
                <div className="bg-gray text-black rounded-lg p-3 mb-12 mobile:w-[85%] tablet:w-[70%] laptop:w-[90%] desktop:w-[48%]">
                  <div className="text-base mb-2">
                    <ul className="flex justify-between font-Montserrat">
                      <li className="font-ml text-[clamp(14px,2.5vw,16px)]">UChat Team</li>
                      <li className="text-[clamp(12px,2.5vw,14px)]">2023-03-20 9:00 AM</li>
                    </ul>
                  </div>
                  <p className="mt-1 text-[clamp(14px,2.5vw,16px)] font-Montserrat">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Nunc vulputate libero et velit interdum, ac aliquet odio
                    mattis.
                  </p>
                </div>
              </div>

              {/*------------------Comment Area----------------*/}
              <div className="continer2 mb-4">
                <div className="text-[clamp(16px,2.62vw,24px)] font-semibold mb-2 font-Montserrat">Comment</div>
                <div className="relative">
                  <textarea className="w-full border-1 border-bordercolor rounded-md p-3  z-0 resize-none h-[calc(100%-85vh)] " />
                  <div className="flex justify-end">
                    <img src={Attachments} className="absolute z-10 top-[60%] right-1 w-5 h-5 cursor-pointer"></img>
                  </div>
                </div>
              </div>

              {/*------------------File Upload and Submit------------------*/}
              <div className="container3 flex items-center tablet:justify-end laptop:justify-between mobile:justify-center font-Montserrat">
                <div className="container3 hidden lg:flex  items-center justify-between">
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
                <button className="bg-tertiary flex gap-2 font-[700] text-white text-[clamp(16px,2.5vw,18px)] px-6 py-2 rounded font-Montserrat cursor-pointer">
                  <img src={Sendicon} className="w-4 h-4 mt-1.5 "></img>
                  Submit
                </button>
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
