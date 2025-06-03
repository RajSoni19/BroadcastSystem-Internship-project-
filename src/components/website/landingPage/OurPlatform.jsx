import React, { useState } from "react";
import whatsapp from "../../../assets/icons/platfromwhatsapp.svg";
import sms from "../../../assets/icons/platfromsms.svg";
import email from "../../../assets/icons/platfromemail.svg";
import fax from "../../../assets/icons/platfromfax.svg";
import WhatsAppDescription from "./WhatsAppDescription";
import SmsDescription from "./SmsDescription";
import EmailDescription from "./EmailDescription";
import FaxDescription from "./FaxDescription";

const platforms = [
  {
    name: "WhatsApp",
    image: whatsapp,
    content: <WhatsAppDescription/>
  },
  {
    name: "SMS",
    image: sms,
    content: <SmsDescription/>
  },
  {
    name: "Email",
    image: email,
    content: <EmailDescription/>
  },
  {
    name: "Fax",
    image: fax,
    content: <FaxDescription/>
  },
];

const OurPlatform = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <div className="w-full flex justify-center bg-[url('src/assets/images/platfrombg.png')] bg-cover bg-no-repeat py-[50px]">
      <div className="w-[90%]">
        <div className="border-t-[5px] w-[100px] border-blue rounded-full mb-6"></div>
        <h2 className="text-blue font-Montserrat text-4xl font-bold mb-12">
          Our Platform
        </h2>

        {activeIndex === null ? (
          <div className="grid grid-cols-4 gap-[64px]">
            {platforms.map((platform, index) => (
              <div
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`cursor-pointer border rounded-xl p-6 flex flex-col items-center gap-[32px] shadow-md transition-transform duration-300
                  ${
                    activeIndex === index
                      ? "border-blue ring-2 ring-blue-300 scale-105"
                      : "border-gray-200"
                  }
                  hover:shadow-xl hover:scale-105 hover:border-blue`}
              >
                <img
                  src={platform.image}
                  alt={platform.name}
                  className="h-full w-full object-contain"
                />
                <p className="font-Montserrat text-2xl font-medium text-black">
                  {platform.name}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex gap-[40px]">
            <div className="flex flex-col gap-[24px] w-[20%]">
              {platforms.map((platform, index) => (
                <div
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`cursor-pointer border rounded-xl p-6 flex flex-col items-center gap-[32px] shadow-md transition-transform duration-300
                    ${
                      activeIndex === index
                        ? "border-blue ring-2 ring-blue-300 scale-105"
                        : "border-gray-200"
                    }
                    hover:shadow-xl hover:scale-105 hover:border-blue`}
                >
                  <img
                    src={platform.image}
                    alt={platform.name}
                    className="h-full w-full object-contain"
                  />
                  <p className="font-Montserrat text-2xl font-medium text-black">
                    {platform.name}
                  </p>
                </div>
              ))}
            </div>

            {/* Right Content */}
            <div className="w-[75%] flex flex-col gap-[25px]">
              <div className="text-black text-2xl font-normal font-Montserrat">
                {platforms[activeIndex].content}
              </div>
            </div>
          </div>
        )}
      </div>
      
    </div>
  );
};

export default OurPlatform;
