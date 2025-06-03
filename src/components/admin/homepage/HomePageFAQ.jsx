{
  /*------------------------------------------------ALL IMPORTS---------------------------------------*/
}
import React, { useState } from "react";
import uparrow from "../../../assets/icons/uparrow.svg";
import { faqData } from "../../../data/HomeDashboardData";

{
  /*------------------------------------------------FAQ DATA---------------------------------------*/
}

const HomePageFAQ = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  {
    /*-------------------------------------------Toggle function---------------------------------------*/
  }

  const toggleFAQ = (id) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  return (
    <>
      {/*-------------------------------------------Main Content---------------------------------------*/}
      <div className="w-full font-Montserrat">
        <div className="flex flex-col px-6  items-start text-lg">
          {faqData?.map((faq, index) => (
  <div
    key={faq.id}
    className={`flex flex-col w-full pt-6 pb-6 ${
      index !== faqData.length - 1 ? "border-b border-bordercolor" : ""
    }`}
  >
    <div
      className="flex flex-row justify-between cursor-pointer"
      onClick={() => toggleFAQ(faq.id)}
    >
      <div className="text-[clamp(16px,2.5vw,18px)] font-medium">
        {faq.question}
      </div>
      <img
        src={uparrow}
        alt="arrow"
        className={`w-5 h-5 transform transition-transform duration-300 ${
          openFAQ === faq.id ? "rotate-0" : "rotate-180"
        }`}
      />
    </div>
    {openFAQ === faq.id && (
      <div className="text-[clamp(14px,2.5vw,16px)] mb-4">
        {faq.answer}
      </div>
    )}
  </div>
))}

        </div>
      </div>
    </>
  );
};

export default HomePageFAQ;
