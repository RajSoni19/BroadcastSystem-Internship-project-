import React, { useState } from "react";
import PlusIcon from "../../../assets/icons/PlusIcon.svg";
import MinusIcon from "../../../assets/icons/MinusIcon.svg";
import FaqBg from "../../../assets/images/faqBg.png";

const Faqs = [
  {
    question: "How do I signup for UChatGlobal?",
    answer:
      "To sign up for UChatGlobal, visit our website and click on the 'Sign Up' button. Fill in the required details and follow the prompts to create your account.",
  },
  {
    question: "How do I import my contacts?",
    answer:
      "To import your contacts, go to the 'Contact Us' section in your account settings. You can upload a CSV file or connect your email account to sync your contacts automatically.",
  },
  {
    question: "How do I export my contacts?",
    answer:
      "To export your contacts, navigate to the 'Contact Us' section and select the option to export. You can choose the format you prefer.",
  },
  {
    question: "How can I pay for UChatGlobal?",
    answer:
      "You can pay for UChatGlobal through various methods including credit/debit cards, PayPal, or bank transfers. Visit the 'Billing' section in your account for more details.",
  },
];
const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  return (
    <>
      <div className="relative 1750:w-[calc(100%-284px)] 1450:w-[calc(100%-274px)] 1350:w-[calc(100%-264px)] 1250:w-[calc(100%-254px)] 1200:w-[calc(100%-244px)] 1150:w-[calc(100%-234px)] flex flex-col pt-[120px] ">
        <div className="absolute left-0 top-[240px] 320:hidden tablet:hidden laptop:block">
          <img src={FaqBg} alt="" className=" left-0  top-0 flex" />
        </div>
        <div className="flex flex-col">
          {/* <div>
            <img
              src={FaqBg}
              alt=""
            //   className=" h-[659px] w-[659px] left-0  top-0 flex "
            />
          </div> */}
          <div className="mt-[77px]">
            <div className="border-t-[5px] rounded-full w-[100px] border-blue"></div>
            <div className="font-Montserrat laptop:font-bold laptop:text-5xl tablet:text-[clamp(24px,5vw,48px)] 320:text-[clamp(20px,5vw,24px)] tablet:font-bold 320:font-bold text-tertiary">
              <p>Frequently Asked Questions</p>
            </div>
          </div>
          <div className=" font-Montserrat laptop:font-medium mt-[17px] tablet:text-[clamp(18px,vw,36px)] tablet:font-normal 320:font-normal 320:text-[clamp(18px,3vw,18px)] text-[#232323]">
            <p className="laptop:text-4xl tablet:text-[clamp(18px,3.8vw,36px)] 320:text-[clamp(18px,3vw,18px)]">
              Can’t able to find answer you’re looking for? Reach out to {""}
              <a
                className="text-tertiary underline"
                href="http://pcsionweb.com"
              >
                our advisor
              </a>
            </p>
          </div>
          <div className="laptop:w-full flex laptop:justify-end laptop:items-center">
            <div className=" laptop:w-[calc(100%-326px)] 320:w-full  font-Montserrat text-[#232323] flex flex-col gap-[30px] laptop:mt-[100px] tablet:mt-[35px] 320:mt-[24px] ">
              {Faqs.map((faq, index) => (
                <div
                  key={index}
                  className="border-b border-[#C4C4C4] py-4 flex flex-col gap-[3px]"
                >
                  <div
                    onClick={() => toggleFaq(index)}
                    className="cursor-pointer font-medium laptop:text-[28px] tablet:text-[clamp(18px,3vw,30px)] 320:text-[clamp(18px,3vw,18px)] flex justify-between items-center"
                  >
                    <p>{faq.question}</p>
                    <img
                      className="h-[30px] w-[30px] flex shrink-0"
                      src={openIndex === index ? MinusIcon : PlusIcon}
                      alt="Toggle"
                    />
                  </div>
                  {openIndex === index && (
                    <p className="font-normal text-2xl 320:text-[clamp(16px,3vw,24px)] tablet:text-[clamp(16px,3vw,24px)] max-w-[90%]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Faq;
