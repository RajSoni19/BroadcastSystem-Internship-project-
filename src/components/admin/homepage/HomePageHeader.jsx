import React from "react";
import homeimage from "../../../assets/images/homeimage.png";

const HomePageHeader = () => {
  return (
    <>
      {/*-------------------------------------------------------Main Container---------------------------------------*/}
      <div className="flex w-full relative">
        <div className="p-10 w-[70%] font-Montserrat flex flex-col text-white gap-6">
          {/*-------------------------------------------------------Title---------------------------------------*/}
          <div className="text-3xl font-ml">Hello Tiana Levin</div>
          <div className="text-2xl font-medium">Welcome to UchatGlobal</div>
          <div className="text-xl font-normal">
            UChatglobal application which is a comprehensive solution for the
            problems associated with effective communication and instant
            delivery of message to mass of people at once.
          </div>
          <div className="text-xl underline font-ml">Learn More</div>
        </div>
        <div className="w-[30%] flex justify-center absolute top-[-20%] right-0 ">
          {/*-------------------------------------------------------Image---------------------------------------*/}
          <img src={homeimage}></img>
        </div>
      </div>
    </>
  );
};

export default HomePageHeader;
