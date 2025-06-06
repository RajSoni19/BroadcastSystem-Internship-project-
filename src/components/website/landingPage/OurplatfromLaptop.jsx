import React,{ useState } from "react";
import roundscroll from "../../../assets/icons/roundscroll.svg"
import whatsapp from "../../../assets/icons/platfromwhatsapp.svg";
import sms from "../../../assets/icons/platfromsms.svg";
import email from "../../../assets/icons/platfromemail.svg";
import fax from "../../../assets/icons/platfromfax.svg";
import WhatsAppDescription from "./WhatsAppDescription";
import SmsDescription from "./SmsDescription";
import EmailDescription from "./EmailDescription";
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
    <div className="justify-center items-center flex flex-col border-[1px] rounded-[10px] border-[#C4C4C4] shadow-[10px_10px_50px_0_rgba(19,23,61,0.08)] py-[24px] gap-[23px]">
      <div className="flex flex-row justify-between items-center 768:w-[calc(100%-64px)] 320:w-[calc(100%-32px)]">
        <img
          src={textless}
          alt=""
          className="cursor-pointer 768:w-[28px] 768:h-[56px] 320:w-[10px] 320:h-[20px]"
          onClick={handlePrev}
        />

        <div className="flex flex-col gap-[16px] justify-center items-center">
          <img
            src={platformslaptop[activeIndex].image}
            alt={platformslaptop[activeIndex].name}
            className="h-full w-full object-contain"
          />
          <p className="font-Montserrat text-2xl font-medium text-black">
            {platformslaptop[activeIndex].name}
          </p>
          <div className="flex gap-[16px] items-center justify-center">
            {[0, 1, 2].map((index) => (
              <div
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-[12px] h-[12px] rounded-full cursor-pointer transition-colors duration-300 ${
                  activeIndex === index ? "bg-[#C4C4C4]" : "bg-[#EBEBEB]"
                }`}
              ></div>
            ))}
          </div>
        </div>
        <img
          src={textgrate}
          alt=""
          className="cursor-pointer tablet:w-[28px] 768:h-[56px] 320:w-[10px] 320:h-[20px]"
          onClick={handleNext}
        />
      </div>
      <div className="w-[calc(100%-48px)] pt-[24px]">
        {platformslaptop[activeIndex].content}
      </div>
    </div>
  );
};

export default OurplatfromLaptop;
