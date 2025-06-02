import React, { useState } from "react";
import whatsapp from "../../../assets/icons/platfromwhatsapp.svg";
import sms from "../../../assets/icons/platfromsms.svg";
import email from "../../../assets/icons/platfromemail.svg";
import fax from "../../../assets/icons/platfromfax.svg";

const platforms = [
  {
    name: "WhatsApp",
    image: whatsapp,
  },
  {
    name: "SMS",
    image: sms,
  },
  {
    name: "Email",
    image: email,
  },
  {
    name: "Fax",
    image: fax,
  },
];

const OurPlatfrom = () => {
  const [activeIndex, setActiveIndex] = useState(1); 

  return (
    <div>
      {/* <h2 className="text-3xl font-bold text-blue-600 mb-10">Our Platform</h2> */}
      <div className="w-full flex justify-center bg-[url('src/assets/images/platfrombg.png')] bg-cover bg-no-repeat py-[50px]">
        <div className="1850:w-[calc(100%-240px)] 1750:w-[calc(100%-220px)] 1650:w-[calc(100%-200px)] 1550:w-[calc(100%-170px)] 1450:w-[calc(100%-150px)] 1350:w-[calc(100%-130px)] 1250:w-[calc(100%-110px)] 1150:w-[calc(100%-90px)] 1050:w-[calc(100%-65px)] laptop:w-[calc(100%-45px)]">
          <div className="border-t-[5px] w-[100px] border-blue"></div>
          <div className="flex flex-col 1550:gap-[40px] 1350:gap-[32px] 1150:gap-[28px] laptop:gap-[25px]">
            <p className="text-blue font-Montserrat text-5xl font-bold leading-[70px]">
              Testimonials
            </p>
            <div className="grid grid-cols-4 gap-[64px]">
              {platforms.map((platform, index) => (
                <div
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`cursor-pointer border rounded-xl p-6 flex flex-col items-center shadow-md gap-[32px] transition-transform ease-in-out duration-300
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurPlatfrom;
