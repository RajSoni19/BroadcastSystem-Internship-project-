import React from "react";
import whietArrow from "../../../assets/icons/whiteArrow.svg";
import blueArrow from "../../../assets/icons/blueArrow.svg";
import MessageDetailsCard from "../../admin/dashboard/MessageDetailsCard";
import LandingpageBgimage from "../../../assets/images/LandingpageBgimage.png";
import macbook from "../../../assets/images/macbook.svg";
import pichart from "../../../assets/images/pichart.png";
import message from "../../../assets/images/message.png";

const HeroSeection = () => {
  return (
    <>
      {/* // --------------------------------------main section-------------------------------------- */}
      <div className="relatitive h-[100vh] flex flex-col gap-[40px] bg-[url(src/assets/images/heroBg.svg)] bg-no-repeat bg-cover">
        <div className="w-full flex justify-center">
          <div className="1500:w-[calc(100%-576px)] pt-[70px] 1396:w-[calc(100%-370px)] 1200:w-[calc(100%-300px)] 1100:w-[calc(100%-250px)] 1024:w-[calc(100%-200px)] 900:w-[calc(100%-150px)] 768:w-[calc(100%-100px)] 704:w-[calc(100%-64px)] 600:w-[calc(100%-50px)] ">
            {/* <img src={ Logo } /> */}
            <p className="font-Montserrat font-ml 1500:text-5xl text-center 320:text-[clamp(20px,3.2vw,48px)]">
              We provide the best customer engagement using the world’s most
              admired communications brand.
            </p>
          </div>
        </div>
        <div className="flex justify-center gap-[21px]">
          <button className=" group bg-tertiary font-Montserrat rounded-[5px] flex items-center py-[13px] px-[32px] gap-[16px] border border-blue cursor-pointer">
            <p className="text-white font-ml">Get Started</p>
            <span className="transition-transform duration-750 group-hover:translate-x-4">
              <img src={whietArrow} />
            </span>
          </button>
          <button className="group font-Montserrat rounded-[5px] flex items-center  py-[13px] px-[32px] gap-[16px] border border-blue cursor-pointer">
            <p className="text-blue font-ml">See Pricing</p>
            <span className="transition-transform duration-750 group-hover:translate-x-4">
              <img src={blueArrow} />
            </span>
          </button>
        </div>
        <div class="laptop-div">
          <img class="laptop-image-body-one " src={macbook} alt="" />
        </div>
        <div class="left-side-image-with-animation absolute 1920:bottom-[110px] 1920:left-[230px] 1864:bottom-[115px] 1864:left-[210px] 1800:bottom-[110px] 1800:left-[190px] 1750:bottom-[55px] 1750:left-[140px] 1650:bottom-[55px] 1650:left-[120px] 1550:bottom-[55px] 1550:left-[60px] 1500:bottom-[55px] 1500:left-[40px] 1450:bottom-[10px] 1450:left-[10px] 1350:bottom-[5px] 1350:left-[-20px] 1200:bottom-[100px] 1200:left-[-20px] 1100:bottom-[155px] 1100:left-[-20px] 1088:bottom-[220px] 1088:left-[10px] laptop:bottom-[250px] laptop:left-[1px]">
          <img src={pichart} alt="" />
        </div>
        <div class="right-side-image-with-animation absolute 1920:bottom-[480px] 1920:right-[210px] 1864:bottom-[470px] 1864:right-[180px] 1800:bottom-[430px] 1800:right-[140px] 1750:bottom-[430px] 1750:right-[120px] 1650:bottom-[430px] 1650:right-[90px] 1550:bottom-[430px] 1550:right-[65px] 1500:bottom-[430px] 1500:right-[1px] 1450:bottom-[360px] 1450:right-[-30px] 1350:bottom-[380px] 1350:right-[-30px] 1200:bottom-[380px] 1200:right-[-30px] 1100:bottom-[420px] 1100:right-[-30px] 1088:bottom-[475px] 1088:right-[-30px] laptop:bottom-[480px] laptop:right-[-30px]">
          <img src={message} alt="" />
        </div>
      </div>
    </>
  );
};

export default HeroSeection;
