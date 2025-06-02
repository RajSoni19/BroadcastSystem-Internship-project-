import React, { useState } from "react";
import whatsapp from "../../../assets/icons/platfromwhatsapp.svg";
import sms from "../../../assets/icons/platfromsms.svg";
import email from "../../../assets/icons/platfromemail.svg";
import fax from "../../../assets/icons/platfromfax.svg";
import WhatsAppDescription from "./WhatsAppDescription";

const platforms = [
  {
    name: "WhatsApp",
    image: whatsapp,
    // title: "Connect to your customers directly via WhatsApp!",
    // content:
    //   "Uchatglobal’s WhatsApp solution makes it easier for you to broadcast text via WhatsApp. Reach clients on WhatsApp with unparalleled connectivity and scalability. Utilize the WhatsApp Business Platform to create any customized client engagement solution with the WhatsApp solution from chat global.",
    content: <WhatsAppDescription/>
  },
  {
    name: "SMS",
    image: sms,
    title: "SMS broadcasting made easy",
    content:
      "It happens quickly. It's affordable. And it works well. You may transmit and receive crucial information practically instantaneously with a simple SMS text. UchatGlobal’s SMS solution makes it easy for you to send messages to a group of people easily. Businesses that need to interact with their clients or staff swiftly and effectively may find this to be very helpful. You may enhance your overall productivity and optimize your communication process using UchatGlobal's SMS service.",
  },
  {
    name: "Email",
    image: email,
    title: "Connect to your customers directly via Email",
    content:
      "The cornerstone of your consumer engagement is email. Email is a powerful tool for building relationships with your customers and keeping them informed about your products or services. It allows you to personalize your message and reach a large audience at once. But not just that, you can also target a smaller group of people and send them personalized emails. You may easily communicate with your consumers via email with the help of Uchatglobal’ s Email Solution. Get uninterrupted, quick delivery of all your emails to multiple recipients.",
  },
  {
    name: "Fax",
    image: fax,
    title: "Send your important documents via Fax",
    content:
      "Send your important documents and images to anyone on hardcopy securely."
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
              <p className="text-blue text-4xl font-bold font-Montserrat ">
                {platforms[activeIndex].name}
              </p>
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
