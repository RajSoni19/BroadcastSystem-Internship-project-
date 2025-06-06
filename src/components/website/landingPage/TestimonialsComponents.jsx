import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import textless from "../../../assets/icons/textless.svg";
import textgrate from "../../../assets/icons/textgrate.svg";
import symbol1 from "../../../assets/icons/symbol1.svg";
import RaynaMango from "../../../assets/icons/rayna mango.svg";
import TerrySiphon from "../../../assets/icons/terry sefron.svg";

const testimonialsData = [
  {
    name: "Terry Siphon",
    country: "USA",
    image: TerrySiphon,
    message:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.",
  },
  {
    name: "Rayna Mango",
    country: "USA",
    image: RaynaMango,
    message:
      "Norem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.",
  },
];

const TestimonialsComponents = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState("right");

  const messageRef = useRef(null);
  const imageRef = useRef(null);
  const messageinfo = useRef(null);


  const animateMessage = () => {
    gsap.fromTo(
      messageRef.current,
      { opacity: 0, y: 70 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
    );
  };

  const animateinfo = () => {
    gsap.fromTo(
      messageinfo.current,
      { opacity: 0, y: 70 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
    );
  };

  const animateImage = () => {
    gsap.fromTo(
      imageRef.current,
      {
        x: direction === "right" ? 200 : -200,
        opacity: 0,
        scale: 0.9,
      },
      {
        x: 0,
        opacity: 1,
        scale: 1.5,
        duration: 1,
        ease: "power3.out",
      }
    );
  };

  const handlePrev = () => {
    setDirection("left");
    setActiveIndex(
      (prevIndex) =>
        (prevIndex - 1 + testimonialsData.length) % testimonialsData.length
    );
  };

  const handleNext = () => {
    setDirection("right");
    setActiveIndex((prevIndex) => (prevIndex + 1) % testimonialsData.length);
  };

  useEffect(() => {
    animateMessage();
    animateImage();
    animateinfo();
  }, [activeIndex, direction]);

  return (
    <div className="w-full flex justify-center py-10">
      <div className="laptop:w-[calc(100%-200px)] 768:w-[calc(100%-64px)] 320:w-[calc(100%-32px)] max-w-[1000px] text-center relative">
        <div className="flex justify-center items-center gap-20 pb-6">
          <img
            src={TerrySiphon}
            className="w-16 h-16 rounded-full opacity-50"
            alt="Left profile"
          />
          <div className="w-[150px] h-[150px]">
            <img
              ref={imageRef}
              src={testimonialsData[activeIndex].image}
              alt={testimonialsData[activeIndex].name}
              className="rounded-full w-full h-full object-cover"
            />
          </div>
          <img
            src={
              testimonialsData[(activeIndex + 1) % testimonialsData.length]
                .image
            }
            className="w-16 h-16 rounded-full opacity-50"
            alt="Right profile"
          />
        </div>

        <div className="flex justify-center pt-6 flex-col 1250::gap-[54px] laptop:gap-[45px] 768:gap-[35px] 320:gap-[25px]">
          <div className="flex 1550:gap-[325px] 1250:gap-[325px] 1150:gap-[319px] 1088:gap-[305px] laptop:gap-[280px] 1000:gap-[320px] 950:gap-[320px] 900:gap-[280px] 830:gap-[260px] 768:gap-[220px] 700:gap-[210px] teblet:gap-[200px] 550:gap-[110px] 320:gap-[90px] 320:px-6">
            <img src={symbol1} alt="Quote" className="1250:w-[84px] 1250:h-[74px] laptop:w-[74px] laptop:h-[64px] 768:w-[64px] 768:h-[54px] 320:w-[46px] 320:h-[40px]" />
            <div className="" ref={messageinfo}>
              <h2 className="font-Montserrat font-medium text-[clamp(20px,1.8vw,28px)]">
                {testimonialsData[activeIndex].name}
              </h2>
              <p className="text-2xl text-grey-font font-Montserrat font-medium text-[clamp(16px,1.5vw,24px)]">
                {testimonialsData[activeIndex].country}
              </p>
            </div>
          </div>

          <div className="flex justify-center gap-[127px] items-center relative">
            <button
              onClick={handlePrev}
              className="absolute 1750:left-[-128px] 1650:left-[-128px] 1550:left-[-128px] 1450:left-[-88px] 1350:left-[-68px] 1250:left-[-48px] 1150:left-[-28px] laptop:left-[-25px] 768:left-[-18px] 1550:bottom-[71px] 1450:bottom-[40px] 1350:bottom-[30px] 1250:bottom-[20px] 1150:bottom-[10px] laptop:bottom-[9px] 768:bottom-[5px] cursor-pointer"
            >
              <img
                src={textless}
                alt="Previous"
                className="cursor-pointer 320:hidden laptop:block"
              />
            </button>

            <div className="w-full flex justify-start px-6">
              <p
                ref={messageRef}
                className="font-Montserrat text-grey-font laptop:text-left leading-relaxed text-[clamp(16px,1.7vw,32px)] 320:text-center"
              >
                {testimonialsData[activeIndex].message}
              </p>
            </div>

            <button
              onClick={handleNext}
              className="absolute 1750:right-[-126px] 1650:right-[-86px] 1550:right-[-56px] 1450:right-[-46px] 1350:right-[-36px] 1250:right-[-16px] 1150:right-[-6px] laptop:right-[-5px] 768:right-[-16px] 1550:bottom-[71px] 1450:bottom-[40px] 1350:bottom-[30px] 1250:bottom-[20px] 1150:bottom-[18px] laptop:bottom-[19px] cursor-pointer"
            >
              <img
                src={textgrate}
                alt="Next"
                className="cursor-pointer 320:hidden laptop:block"
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialsComponents;
