import React, { useState } from "react";
import textless from "../../../assets/icons/textless.svg";
import textgrate from "../../../assets/icons/textgrate.svg";
import symbol1 from '../../../assets/icons/symbol1.svg'
import RaynaMango from "../../../assets/icons/rayna mango.svg";

const testimonialsData = [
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
  return (
    <div className="w-full flex justify-center ">
      <div className="w-[calc(100%-520px)] text-center relative">
        <button className="absolute text-3xl font-bold text-gray-400 bottom-[61px] left-[20px] cursor-pointer">
          <img src={textless} alt="" />
        </button>
        <button className="absolute right-0 text-3xl font-bold text-gray-400 bottom-[71px] cursor-pointer">
          <img src={textgrate} alt="" />
        </button>
          <div className="bottom-0">

            <img src={symbol1} className="bottom-2" />
          </div>

        <div className="flex justify-center items-center gap-4">
          {testimonialsData.map((item, index) => (
            <button key={index} onClick={() => setActiveIndex(index)}></button>
          ))}
        </div>

        <div className="flex flex-col items-center">
          <div className="relative w-32 h-32 border-[6px] border-blue-500 rounded-full">
            <img
              src={testimonialsData[activeIndex].image}
              alt={testimonialsData[activeIndex].name}
              className="rounded-full w-full h-full object-cover"
            />
          </div>
          <h2 className="mt-4 text-[32px]  font-medium">
            {testimonialsData[activeIndex].name}
          </h2>
          <p className="font-Montserrat text-grey-font text-2xl font-medium">
            {testimonialsData[activeIndex].country}
          </p>
          <p className="mt-4 max-w-2xl text-black text-[32px] font-normal font-Montserrat">
            {testimonialsData[activeIndex].message}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialsComponents;
