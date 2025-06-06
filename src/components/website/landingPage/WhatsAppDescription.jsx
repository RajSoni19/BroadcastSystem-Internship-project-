import React, { useState, useRef, useEffect } from "react";
import Features from "./Features";
import gsap from "gsap";

const WhatsAppDescription = () => {
  const [isOpen, setIsOpen] = useState(false);
  const readMoreRef = useRef(null);

  const handleReadMore = () => {
    setIsOpen((prev) => !prev);
  };

  useEffect(() => {
    if (isOpen && readMoreRef.current) {
      gsap.fromTo(
        readMoreRef.current,
        { height: 0, opacity: 0 },
        {
          height: "auto",
          opacity: 1,
          duration: 0.5,
          ease: "power2.out",
        }
      );
    } else if (!isOpen && readMoreRef.current) {
      gsap.to(readMoreRef.current, {
        height: 0,
        opacity: 0,
        duration: 0.5,
        ease: "power2.inOut",
      });
    }
  }, [isOpen]);

  return (
    <div className="flex flex-col 320:gap-[16px] 1850:gap-[64px] 1750:gap-[60px] 1650:gap-[55px] 1550:gap-[50px] 1450:gap-[45px] 1350:gap-[40px] 1250:gap-[35px] 1150:gap-[30px] laptop:gap-[25px] w-[calc(100%-76px)] justify-center items-center">
      <div className="flex flex-col 320:gap-[16px] 1750:gap-[40px] 1650:gap-[35px] 1550:gap-[30px] 1450:gap-[25px] 1350:gap-[20px] 1250:gap-[15px] laptop:gap-[10px]">
        <p className="text-blue text-4xl font-Montserrat font-bold text-[clamp(24px,2vw,36px)]">
          WhatsApp
        </p>
        <div className="flex flex-col 320:gap-[10px] 1750:gap-[40px] 1650:gap-[35px] 1550:gap-[30px] 1450:gap-[25px] 1350:gap-[20px] 1250:gap-[15px] laptop:gap-[10px]">
          <div className="flex flex-col 1350:gap-[10px] 1150:gap-[8px] laptop:gap-[6px]">
            <p className="text-black text-3xl font-Montserrat font-ml text-[clamp(20px,1.8vw,30px)]">
              Connect to your customers directly via WhatsApp!
            </p>
            <p className="font-Montserrat font-normal text-2xl text-black text-[clamp(18px,1.5vw,24px)] leading-[32px]">
              Uchatglobal’s WhatsApp solution makes it easier for you to
              broadcast text via WhatsApp. Reach clients on WhatsApp with
              unparalleled connectivity and scalability. Utilize the WhatsApp
              Business Platform to create any customized client engagement
              solution with the WhatsApp solution from chat global.
            </p>
          </div>

         
          <div className="laptop:hidden 320:block">
            <div
              ref={readMoreRef}
              className="overflow-hidden"
              style={{ height: 0, opacity: 0 }}
            >
              <div className="flex flex-col 320:gap-[10px] 1750:gap-[40px] 1650:gap-[35px] 1550:gap-[30px] 1450:gap-[25px] 1350:gap-[20px] 1250:gap-[15px] laptop:gap-[10px]">
                <p className="text-black text-3xl font-Montserrat font-ml text-[clamp(20px,1.8vw,30px)]">
                  Sending approved templates
                </p>
                <p className="font-Montserrat font-normal text-2xl text-black text-[clamp(18px,1.5vw,24px)] leading-[32px]">
                  Users must first get their messages approved before sending
                  WhatsApp messages through Uchatglobal. Only approved message
                  templates can be sent by users. By ensuring that messages sent
                  through Uchatglobal are pertinent and helpful for the
                  recipients, this feature helps to prevent spam. The approval
                  procedure also contributes to maintaining the caliber of
                  messages sent via the platform.
                </p>
                <div className="laptop:hidden 320:block w-[calc(100%-16px)] flex flex-col gap-[24px]">
                  <Features />
                </div>
              </div>
            </div>
            <p
              onClick={handleReadMore}
              className="font-Montserrat font-ml text-[16px] text-blue underline cursor-pointer"
            >
              {isOpen ? "Less" : "Read More"}
            </p>
          </div>

        
          <div className="laptop:block 320:hidden">
            <p className="text-black text-3xl font-Montserrat font-ml text-[clamp(20px,1.8vw,30px)]">
              Sending approved templates
            </p>
            <p className="font-Montserrat font-normal text-2xl text-black text-[clamp(18px,1.5vw,24px)] leading-[32px]">
              Users must first get their messages approved before sending
              WhatsApp messages through Uchatglobal. Only approved message
              templates can be sent by users. By ensuring that messages sent
              through Uchatglobal are pertinent and helpful for the recipients,
              this feature helps to prevent spam. The approval procedure also
              contributes to maintaining the caliber of messages sent via the
              platform.
            </p>
          </div>
        </div>
      </div>

      
      <div className="laptop:w-[calc(100%-76px)] justify-between items-center laptop:block 320:hidden">
        <Features />
      </div>
    </div>
  );
};

export default WhatsAppDescription;
