//---------------------------------------ALL IMPORTS---------------------------------------------
import React from "react";

const HomePageQuickLinks = ({ title }) => {
  return (
    <>
      {/*-------------------------------------------------------Main Container---------------------------------------*/}
      <div className="w-full font-Montserrat py-6 mb-3 ">
        <div className="flex flex-col px-2 py-2 items-center text-lg ">
          <div className="font-Montserrat text-[clamp(16px,2.5vw,18px)]  font-medium">
            {title}
          </div>
          <div className="flex flex-col items-center mt-4 gap-6 font-Montserrat text-base font-medium">
            {/*------------------------------------------------------- buttons---------------------------------------*/}
            <button className="border-tertiary border-1 rounded text-tertiary px-3 py-1 cursor-pointer">
              Email
            </button>
            <button className="border-tertiary border-1 rounded text-tertiary px-3 py-1 cursor-pointer">
              SMS/MMS
            </button>
            <button className="border-tertiary border-1 rounded text-tertiary px-4 py-1 cursor-pointer">
              WhatsApp
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default HomePageQuickLinks;
