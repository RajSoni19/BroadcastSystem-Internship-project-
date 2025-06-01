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
  const messageRef = useRef(null);

  const animateMessage = () => {
    gsap.fromTo(
      messageRef.current,
      { opacity: 0, y: 70 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
    );
  };

  const handlePrev = () => {
    setActiveIndex(
      (prevIndex) =>
        (prevIndex - 1 + testimonialsData.length) % testimonialsData.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % testimonialsData.length);
  };

  useEffect(() => {
    animateMessage();
  }, [activeIndex]);

  return (
    <div className="w-full flex justify-center py-10">
      <div className="w-[calc(100%-200px)] max-w-[1000px] text-center relative">
        <div className="flex justify-center items-center gap-20 mb-6">
          <img
            src={TerrySiphon}
            className="w-16 h-16 rounded-full opacity-50"
            alt="Left profile"
          />
          <div>
            <img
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

        <div className="flex justify-center mt-6 flex-col gap-[54px]">
          <div className="flex gap-[320px]">
            <img src={symbol1} alt="Quote" className="w-[84px] h-[74px] mr-3" />
            <h2 className="text-[28px] font-Montserrat font-medium">
              {testimonialsData[activeIndex].name}
              <p className="text-2xl text-grey-font font-Montserrat font-medium">
                {testimonialsData[activeIndex].country}
              </p>
            </h2>
          </div>

          <div className="flex justify-center gap-[127px] items-center relative">
            <button
              onClick={handlePrev}
              className="absolute left-[-128px] bottom-[71px]"
            >
              <img src={textless} alt="Previous" />
            </button>

            <div className="w-full flex justify-start px-6">
              <p
                ref={messageRef}
                className="font-Montserrat text-grey-font text-[32px] text-left leading-relaxed"
              >
                {testimonialsData[activeIndex].message}
              </p>
            </div>

            <button
              onClick={handleNext}
              className="absolute right-[-126px] bottom-[71px]"
            >
              <img src={textgrate} alt="Next" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialsComponents;
