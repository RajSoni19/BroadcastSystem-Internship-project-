import React from "react";
import whietArrow from "../../../assets/icons/whiteArrow.svg";
import blueArrow from "../../../assets/icons/blueArrow.svg";
import MessageDetailsCard from "../../admin/dashboard/MessageDetailsCard";
import LandingpageBgimage from "../../../assets/images/LandingpageBgimage.png";
import macbook from "../../../assets/images/macbook.svg";
import pichart from "../../../assets/images/pichart.png";
import message from "../../../assets/images/message.png";
import Logo from "../../../assets/icons/logo.svg";

const HeroSeection = () => {
  return (
    <>
      {/* // --------------------------------------main section-------------------------------------- */}
      <div className="relatitive h-[100vh] flex flex-col gap-[40px] bg-[url(src/assets/images/heroBg.svg)] bg-no-repeat bg-cover">
        <div className="w-full flex justify-center">
          <div className="1500:w-[calc(100%-576px)] pt-[70px] 1396:w-[calc(100%-370px)] 1200:w-[calc(100%-300px)] 1100:w-[calc(100%-250px)] 1024:w-[calc(100%-200px)] 900:w-[calc(100%-150px)] 768:w-[calc(100%-100px)] 704:w-[calc(100%-64px)] 600:w-[calc(100%-50px)] flex flex-col gap-[24px]">
           <div className="flex justify-center laptop:hidden 320:block">
            <img src={ Logo } className="laptop:hidden 320:block"/>
            </div> 
            <p className="font-Montserrat font-ml 1500:text-5xl text-center 320:text-[clamp(20px,3.2vw,48px)]">
              We provide the best customer engagement using the world’s most
              admired communications brand.
            </p>
          </div>
        </div>
        {/* -----------------------------------------------------------buttons--------------------------------------------------- */}
        <div className="flex justify-center gap-[21px]">
          <button className=" group bg-tertiary font-Montserrat rounded-[5px] flex items-center laptop:py-[13px] laptop:px-[32px] 768:py-[12px] 768:px-[24px] 320:py-[8px] 320:px-[16px] gap-[16px] border border-blue cursor-pointer">
            <p className="text-white font-ml text-[clamp(16px,1.5vw,20px)] font-weight-ml">Get Started</p>
            <span className="transition-transform duration-750 group-hover:translate-x-4">
              <img src={whietArrow} />
            </span>
          </button>
          <button className="group font-Montserrat rounded-[5px] flex items-center laptop:py-[13px] laptop:px-[32px] 768:py-[12px] 768:px-[24px] 320:py-[8px] 320:px-[16px] gap-[16px] border border-blue cursor-pointer">
            <p className="text-blue font-m text-[clamp(16px,1.5vw,20px)] font-weight-ml">See Pricing</p>
            <span className="transition-transform duration-750 group-hover:translate-x-4">
              <img src={blueArrow} />
            </span>
          </button>
        </div>
        {/* -----------------------------------------------------------pichart & message box--------------------------------------------------- */}
        <div class="laptop-div laptop:block 320:hidden ">
          <img class="laptop-image-body-one laptop:block 320:hidden" src={macbook} alt="" />
        </div>
        <div class="left-side-image-with-animation absolute laptop:block 320:hidden 1920:bottom-[-40px] 1920:left-[250px] 1864:bottom-[-35px] 1864:left-[210px] 1800:bottom-[-40px] 1800:left-[190px] 1750:bottom-[-90px] 1750:left-[160px] 1650:bottom-[-80px] 1650:left-[120px] 1550:bottom-[-90px] 1550:left-[80px] 1500:bottom-[-90px] 1500:left-[40px] 1450:bottom-[-150px] 1450:left-[20px] 1350:bottom-[-140px] 1350:left-[-20px] 1200:bottom-[-70px] 1200:left-[-20px] 1100:bottom-[-20px] 1100:left-[-20px] 1088:bottom-[70px] 1088:left-[10px] laptop:bottom-[100px] laptop:left-[-20px]">
        {/* <div class="left-side-image-with-animation absolute laptop:block 320:hidden 1920:bottom-[500px] 1920:left-[250px]"> */}
          <img src={pichart} alt="" />
        </div>
        <div class="right-side-image-with-animation absolute z-0 laptop:block 320:hidden 2560:bottom-[90000px] 2560:right-[900px] 1920:bottom-[340px] 1920:right-[230px] 1864:bottom-[340px] 1864:right-[190px] 1800:bottom-[340px] 1800:right-[160px] 1750:bottom-[290px] 1750:right-[130px] 1650:bottom-[290px] 1650:right-[90px] 1550:bottom-[290px] 1550:right-[40px] 1500:bottom-[280px] 1500:right-[1px] 1450:bottom-[220px] 1450:right-[-8px] 1350:bottom-[220px] 1350:right-[-30px] 1200:bottom-[240px] 1200:right-[-30px] 1100:bottom-[270px] 1100:right-[-30px] 1088:bottom-[330px] 1088:right-[-25px] laptop:bottom-[340px] laptop:right-[-30px]">
          <img src={message} alt="" />
          {/* <MessageDetailsCard/> */}
        </div>
        <div className="flex laptop:hidden 320:block">
          <div className="flex w-full items-center justify-center">
            <div className="w-50% laptop:hidden 320:block">
              <img src={pichart} alt="" />
            </div>
            <div className="w-50% laptop:hidden 320:block">
              <img src={message} alt="" />
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default HeroSeection;
