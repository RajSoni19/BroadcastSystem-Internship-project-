//--------------------------------------------------ALL IMPORTS---------------------------------------------
import React from "react";
import homeimage from "../../../assets/images/homeimage.png";

const HomePageHeader = () => {
  return (
    <>
      {/*-------------------------------------------------------Main Container---------------------------------------*/}
      <div className="flex w-full relative">
        <div className="mobile:p-4 tablet:p-8 laptop:p-10  font-Montserrat flex flex-col text-white gap-6 mobile:w-full tablet:w-[65%] laptop:w-[65%]">
          {/*-------------------------------------------------------Title---------------------------------------*/}
          <div className="text-[clamp(20px,3.15vw,30px)] font-ml">Hello Tiana Levin</div>
          <div className="text-[clamp(18px,2.62vw,24px)] font-medium">Welcome to UchatGlobal</div>
          <div className="text-[clamp(16px,2.35vw,20px)]  font-normal">
            UChatglobal application which is a comprehensive solution for the
            problems associated with effective communication and instant
            delivery of message to mass of people at once.
          </div>
          <div className="text-[clamp(16px,2.35vw,20px)] underline font-ml">Learn More</div>
        </div>
        <div className="w-[35%]  absolute tablet:block mobile:hidden tablet:w-[50%] tablet:h-72  875:h-[-10%] laptop:h-100 tablet:top-[12%] tablet:right-0 laptop:top-[20%] laptop:right-[%] 1275:top-[5%] lgscreen:right-[-5%] 878:top-[-0%] 1408:top-[-1.2%] 1864:top-[-11%] object-cover">
          {/*-------------------------------------------------------Image---------------------------------------*/}
          <img className="object-cover " src={homeimage}></img>
        </div>
      </div>
    </>
  );
};

export default HomePageHeader;
