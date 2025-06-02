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
      <div className="relative flex flex-col items-center justify-center">
        {/* <div className="bg- bg-cover bg-center h-[659px] w-[659px]"></div> */}
        <div className="absolute left-0 top-[240px] 320:hidden tablet:hidden laptop:block">
          <img
            src={FaqBg}
            alt=""
            className=" h-[659px] w-[659px] left-0  top-0 flex"
          />
        </div>
        <div className="laptop:w-[calc(100%-240px)] tablet:w-[calc(100%-64px)] 320:w-[calc(100%-32px)] flex flex-col justify-center">
          {/* <div>
            <img
              src={FaqBg}
              alt=""
            //   className=" h-[659px] w-[659px] left-0  top-0 flex "
            />
          </div> */}
          <div className="mt-[77px]">
            <div className="border-t-[5px] rounded-full w-[100px] border-blue"></div>
            <div className="font-Montserrat laptop:font-bold laptop:text-5xl tablet:text-[clamp(24px,3vw,48px)] 320:text-[clamp(20px,3.5vw,24px)] tablet:font-bold 320:font-bold text-tertiary">
              <p>Frequently Asked Questions</p>
            </div>
          </div>
          <div className=" font-Montserrat laptop:font-medium mt-[17px] tablet:text-[clamp(18px,vw,36px)] tablet:font-normal 320:font-normal 320:text-[clamp(18px,3vw,18px)] text-[#232323]">
            <p className="laptop:text-4xl tablet:text-[clamp(18px,4vw,36px)] 320:text-[clamp(18px,3vw,18px)]">
              Can’t able to find answer you’re looking for? Reach out to {""}
              <a
                className="text-tertiary underline"
                href="http://pcsionweb.com"
              >
                our advisor
              </a>
            </p>
          </div>
          <div className=" w-[calc(100%-283px)] font-Montserrat text-[#232323] flex flex-col gap-[30px] laptop:mt-[100px] tablet:mt-[35px] 320:mt-[24px] 1200:pl-[200px] 1390:pl-[250px]  laptop:pl-[283px] tablet:pl-0 320:pl-0 1740:pr-[285px] 1200:pr-[180px] ">
            {Faqs.map((faq, index) => (
              <div key={index} className="flex flex-col gap-[3px]">
                <div
                  onClick={() => toggleFaq(index)}
                  className="cursor-pointer font-medium laptop:text-[36px] tablet:text-[clamp(18px,3vw,36px)] 320:text-[clamp(18px,3vw,18px)] flex justify-between items-center"
                >
                  <p>{faq.question}</p>
                  <img
                    className="h-[30px] w-[30px]"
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
    </>
  );
};

export default Faq;
