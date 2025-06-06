import React, { useState, useRef, useLayoutEffect, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import whatsapp from "../../../assets/icons/platfromwhatsapp.svg";
import sms from "../../../assets/icons/platfromsms.svg";
import email from "../../../assets/icons/platfromemail.svg";
import fax from "../../../assets/icons/platfromfax.svg";
import WhatsAppDescription from "./WhatsAppDescription";
import SmsDescription from "./SmsDescription";
import EmailDescription from "./EmailDescription";
import FaxDescription from "./FaxDescription";
import OurplatfromLaptop from "./OurplatfromLaptop";
// ----------------------------------------------------------plugin for scroll------------------------------------------------
gsap.registerPlugin(ScrollTrigger);
// -------------------------------------------------------------componets call and details--------------------------------------------------
const platforms = [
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
  {
    name: "Fax",
    image: fax,
    content: <FaxDescription />,
  },
];
// -------------------------------------------------------------use state--------------------------------------------------
const OurPlatform = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [prevIndex, setPrevIndex] = useState(null);
  const [showContent, setShowContent] = useState(true);
  const contentRef = useRef();

  const headingRef = useRef(null);
  const cardsRef = useRef(null);

  useEffect(() => {
    if (contentRef.current && showContent && prevIndex !== null) {
      const direction = activeIndex > prevIndex ? 1 : -1;
      // -------------------------------------------------------------content animation --------------------------------------------------
      gsap.fromTo(
        contentRef.current,
        { x: 100 * direction, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.4, ease: "power2.out" }
      );
    }
  }, [showContent]);

  // -------------------------------------------------------------layout animation--------------------------------------------------
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      tl.from(headingRef.current, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });

      tl.from(
        cardsRef.current,
        {
          y: 50,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.15,
        },
        "+=0.3"
      );
    });

    return () => ctx.revert();
  }, []);
  // -------------------------------------------------------------isactive states--------------------------------------------------
  const handleCardClick = (index) => {
    if (index !== activeIndex) {
      setShowContent(false);
      setPrevIndex(activeIndex);
      setTimeout(() => {
        setActiveIndex(index);
        setShowContent(true);
      });
    }
  };

  return (
    // -------------------------------------------------------------bg--------------------------------------------------
    <div
      className="w-full flex justify-center bg-[url('src/assets/images/platfrombg.png')] bg-cover bg-no-repeat py-[50px]"
      id="our-platform-section"
    >
      <div className="768:w-[calc(100%-64px)] 320:w-[calc(100%-32px)]">
        <div className="flex flex-col gap-[10px]" ref={headingRef}>
          {/* -------------------------------------------------------------border and title-------------------------------------------------- */}
          <div className="border-t-[5px] w-[100px] border-blue rounded-full"></div>
          <p className="text-blue font-Montserrat text-4xl font-bold pb-12 text-[clamp(20px,2.8vw,48px)]">
            Our Platform
          </p>
          <div className="320:block laptop:hidden">
            <OurplatfromLaptop />
          </div>
        </div>
        <div className="laptop:block 320:hidden">
          {activeIndex === null ? (
            <div className="grid grid-cols-4 gap-[64px]" ref={cardsRef}>
              {platforms.map((platform, index) => (
                <div
                  key={index}
                  onClick={() => handleCardClick(index)}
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
            <div className="flex 1750:gap-[114px] 1650:gap-[104px] 1550:gap-[94px] 1450:gap-[84px] 1350:gap-[74px] 1250:gap-[64px] 1150:gap-[54px] laptop:gap-[44px]">
              <div className="flex flex-col gap-[24px] w-[10%]">
                {platforms.map((platform, index) => (
                  <div
                    key={index}
                    onClick={() => handleCardClick(index)}
                    className={`cursor-pointer border rounded-xl p-6 flex flex-col items-center gap-[32px] shadow-md transition-transform duration-300
                    ${
                      activeIndex === index
                        ? "border-blue ring-2 ring-blue-300 scale-140 my-9"
                        : "border-gray-200"
                    }
                    ${
                      !(activeIndex === index)
                        ? "hover:shadow-xl hover:scale-105 hover:border-blue"
                        : " "
                    }`}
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

              <div className="w-full flex flex-col gap-[25px] overflow-hidden">
                <div
                  ref={contentRef}
                  className="text-black text-2xl font-normal font-Montserrat"
                  style={{
                    opacity: showContent ? 1 : 0,
                    transition: "opacity 0.3s ease",
                  }}
                >
                  {platforms[activeIndex].content}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OurPlatform;
