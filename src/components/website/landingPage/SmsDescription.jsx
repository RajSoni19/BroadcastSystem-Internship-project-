import React, { useState, useRef, useEffect } from "react";
import Features from "./Features";
import gsap from "gsap";

const SmsDescription = () => {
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
          SMS
        </p>
        <div className="flex flex-col 320:gap-[10px] 1750:gap-[40px] 1650:gap-[35px] 1550:gap-[30px] 1450:gap-[25px] 1350:gap-[20px] 1250:gap-[15px] laptop:gap-[10px]">
          <div className="flex flex-col 1350:gap-[10px] 1150:gap-[8px] laptop:gap-[6px]">
            <p className="text-black text-3xl font-Montserrat font-ml text-[clamp(20px,1.8vw,30px)]">
              SMS broadcasting made easy
            </p>
            <p className="font-Montserrat font-normal text-2xl text-black text-[clamp(18px,1.5vw,24px)] leading-[32px]">
              It happens quickly. It's affordable. And it works well. You may
              transmit and receive crucial information practically
              instantaneously with a simple SMS text. UchatGlobal’s SMS solution
              makes it easy for you to send messages to a group of people
              easily. Businesses that need to interact with their clients or
              staff swiftly and effectively may find this to be very helpful.
              You may enhance your overall productivity and optimize your
              communication process using UchatGlobal's SMS service.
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
                  Connect with global customers with our SMS solution!
                </p>
                <p className="font-Montserrat font-normal text-2xl text-black text-[clamp(18px,1.5vw,24px)] leading-[32px]">
                  Connecting with a customer across the globe? Don’t worry we
                  got you covered. With UChatGlobal’s SMS solution, you are just
                  a few clicks away from connecting to your customer. All to
                  accelerate your time to market and improve deliverability.
                </p>

                <p className="text-black text-3xl font-Montserrat font-ml text-[clamp(20px,1.8vw,30px)]">
                  Broadcast multimedia via MMS!
                </p>
                <p className="font-Montserrat font-normal text-2xl text-black text-[clamp(18px,1.5vw,24px)] leading-[32px]">
                  Want to provide your clients with multimedia? To deliver many
                  pieces of multimedia to your clients at once, use our MMS
                  service. Our MMS service allows you to send a combination of
                  text, images, and videos to your clients' mobile devices,
                  making it an effective way to engage with them. Additionally,
                  our service ensures that your multimedia messages are
                  delivered quickly and reliably.
                </p>

                <div className="laptop:hidden 320:block w-[calc(100%-16px)]">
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
            <div className="flex flex-col 320:gap-[16px] 1750:gap-[40px] 1650:gap-[35px] 1550:gap-[30px] 1450:gap-[25px] 1350:gap-[20px] 1250:gap-[15px] laptop:gap-[10px]">
              <p className="text-black text-3xl font-Montserrat font-ml text-[clamp(20px,1.8vw,30px)]">
                Connect with global customers with our SMS solution!
              </p>
              <p className="font-Montserrat font-normal text-2xl text-black text-[clamp(18px,1.5vw,24px)] leading-[32px]">
                Connecting with a customer across the globe? Don’t worry we got
                you covered. With UChatGlobal’s SMS solution, you are just a few
                clicks away from connecting to your customer. All to accelerate
                your time to market and improve deliverability.
              </p>

              <p className="text-black text-3xl font-Montserrat font-ml text-[clamp(20px,1.8vw,30px)]">
                Broadcast multimedia via MMS!
              </p>
              <p className="font-Montserrat font-normal text-2xl text-black text-[clamp(18px,1.5vw,24px)] leading-[32px]">
                Want to provide your clients with multimedia? To deliver many
                pieces of multimedia to your clients at once, use our MMS
                service. Our MMS service allows you to send a combination of
                text, images, and videos to your clients' mobile devices, making
                it an effective way to engage with them. Additionally, our
                service ensures that your multimedia messages are delivered
                quickly and reliably.
              </p>
            </div>
          </div>
        </div>

        
        <div className="laptop:w-[calc(100%-76px)] justify-between items-center laptop:block 320:hidden">
          <Features />
        </div>
      </div>
    </div>
  );
};

export default SmsDescription;
