import React,{ useState } from "react";
import roundscroll from "../../../assets/icons/roundscroll.svg"
import whatsapp from "../../../assets/icons/platfromwhatsapp.svg";
import sms from "../../../assets/icons/platfromsms.svg";
import email from "../../../assets/icons/platfromemail.svg";
import fax from "../../../assets/icons/platfromfax.svg";
import WhatsAppDescription from "./WhatsAppDescription";
import SmsDescription from "./SmsDescription";
import EmailDescription from "./EmailDescription";
import FaxDescription from "./FaxDescription";
import textless from "../../../assets/icons/textless.svg";
import textgrate from "../../../assets/icons/textgrate.svg";


const platformslaptop = [
  {
    name: "WhatsApp",
    image: whatsapp,
    content: <WhatsAppDescription />,
  },
  {
    name: "SMS",
    image: sms,
    content: <SmsDescription />,
  },
  {
    name: "Email",
    image: email,
    content: <EmailDescription />,
  },
];


const OurplatfromLaptop = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [direction, setDirection] = useState("right");
    const handlePrev = () => {
      setDirection("left");
      setActiveIndex(
        (prevIndex) =>
          (prevIndex - 1 + platformslaptop.length) % platformslaptop.length
      );
    };

    const handleNext = () => {
      setDirection("right");
        setActiveIndex((prevIndex) =>
            (prevIndex + 1 + platformslaptop.length) % platformslaptop.length);
    };
  return (
    <div className="justify-center items-center flex flex-col ">
      <div className="flex flex-row gap-[250px] justify-center items-center relative py-[24px] w-[calc(100%-48px)]">
        {/* <img src={textless} alt="" className="cursor-pointer" onClick={handlePrev} /> */}

        <div className="flex flex-col gap-[16px] justify-center items-center">
          <img
            src={platformslaptop[activeIndex].image}
            alt={platformslaptop[activeIndex].name}
            className="h-full w-full object-contain"
          />
          <p className="font-Montserrat text-2xl font-medium text-black">
            {platformslaptop[activeIndex].name}
          </p>
          <div className="w-[12px] h-[12px] flex gap-[16px] items-center justify-center">
            <img src={roundscroll} alt=""  />
            <img src={roundscroll} alt="" />
            <img src={roundscroll} alt="" />
          </div>
        </div>
        {/* <img src={textgrate} alt="" className="cursor-pointer" onClick={handleNext}/> */}
      </div>
          <div>{platformslaptop[activeIndex].content}</div>
          
    </div>
  );
};

export default OurplatfromLaptop;
