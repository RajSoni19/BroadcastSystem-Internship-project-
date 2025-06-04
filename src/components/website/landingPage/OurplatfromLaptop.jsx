import React from "react";
import roundscroll from "../../../assets/icons/roundscroll.svg"
import whatsapp from "../../../assets/icons/platfromwhatsapp.svg";
import textless from "../../../assets/icons/textless.svg";
import textgrate from "../../../assets/icons/textgrate.svg";
import WhatsAppDescription from "./WhatsAppDescription";

const OurplatfromLaptop = () => {
  return (
    <div className="justify-center items-center flex flex-col ">
      <div className="flex flex-row gap-[16px] justify-center items-center relative">
        <img src={textless} alt="" className="" />

              <div className="flex flex-col">
                  
        <img src={whatsapp} alt="" className="h-full w-full object-contain" />
        <p className="font-Montserrat text-2xl font-medium text-black">
          whatsapp
        </p>
        <div className="w-[12px] h-[12px] flex gap-[16px] items-center justify-center">
          <img src={roundscroll} alt="" />
          <img src={roundscroll} alt="" />
          <img src={roundscroll} alt="" />
        </div>
              </div>
        <img src={textgrate} alt="" className="" />
      </div>
      <div>
        <WhatsAppDescription />
      </div>
    </div>
  );
};

export default OurplatfromLaptop;
