{
  /*------------------------------------------------ALL IMPORTS---------------------------------------*/
}
import React, { useState } from "react";
import uparrow from "../../../assets/icons/uparrow.svg";

{
  /*------------------------------------------------FAQ DATA---------------------------------------*/
}

const faqData = [
  {
    id: 1,
    question: "How do I signup for UChatGlobal?",
    answer:
      "Worem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.",
  },
  {
    id: 2,
    question: "How do I signup for UChatGlobal?",
    answer:
      "Worem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.",
  },
  {
    id: 3,
    question: "How do I signup for UChatGlobal?",
    answer: "Worem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.",
  },
];

const HomePageFAQ = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const toggleFAQ = (id) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  return (
    <>
      {/*-------------------------------------------Main Content---------------------------------------*/}
      <div className="w-full font-Montserrat">
        <div className="flex flex-col px-6 py-2 items-start text-lg">
          {faqData.map((faq) => (
            <div
              key={faq.id}
              className="flex flex-col w-full border-b border-bordercolor py-4 gap-4"
            >
              <div
                className="flex flex-row justify-between cursor-pointer"
                onClick={() => toggleFAQ(faq.id)}
              >
                {/*---------------------------------------------Questions---------------------------------------*/}
                <div className="text-[clamp(16px,2.5vw,18px)] font-medium">{faq.question}</div>
                {/*------------------------------------------------Arrow Image---------------------------------------*/}
                <img
                  src={uparrow}
                  alt="arrow"
                  className={`w-5 h-5 transform transition-transform duration-300 ${
                    openFAQ === faq.id ? "rotate-0" : "rotate-180"
                  }`}
                />
              </div>
              {/*------------------------------------------------Answers---------------------------------------*/}
              {openFAQ === faq.id && (
                <div className="text-[clamp(14px,2.5vw,16px)] mb-4">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default HomePageFAQ;
