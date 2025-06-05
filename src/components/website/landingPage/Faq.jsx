import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PlusIcon from "../../../assets/icons/PlusIcon.svg";
import MinusIcon from "../../../assets/icons/MinusIcon.svg";
import FaqBg from "../../../assets/images/faqBg.png";

gsap.registerPlugin(ScrollTrigger);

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
  const sectionRef = useRef(null);
  const answerRefs = useRef([]);
  const faqListRef = useRef(null); //FAQ list

  const toggleFaq = (index) => {
    const el = answerRefs.current[index];

    if (openIndex === index) {
      // closing
      gsap.to(el, {
        height: 0,
        opacity: 0,
        duration: 0.4,
        ease: "power2.inOut",
        onComplete: () => setOpenIndex(null),
      });
    } else {
      // closing previous one if any
      if (openIndex !== null && answerRefs.current[openIndex]) {
        gsap.to(answerRefs.current[openIndex], {
          height: 0,
          opacity: 0,
          duration: 0.3,
          ease: "power2.inOut",
        });
      }

      // opening new
      setOpenIndex(index);
      gsap.fromTo(
        el,
        { height: 0, opacity: 0 },
        {
          height: "auto",
          opacity: 1,
          duration: 0.5,
          ease: "power2.out",
        }
      );
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading
      gsap.from(".faq-title", {
        scrollTrigger: {
          trigger: ".faq-title",
          start: "top 90%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
      });

      // Subtitle
      gsap.from(".faq-subtitle", {
        scrollTrigger: {
          trigger: ".faq-subtitle",
          start: "top 90%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
        delay: 0.2,
      });

      //Q/A part
      gsap.from(faqListRef.current, {
        scrollTrigger: {
          trigger: faqListRef.current,
          start: "top 85%",
        },
        x: 100,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
        delay: 0.4,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={sectionRef}
          className="relative laptop:w-full items-center justify-center flex flex-col pt-[120px]"
    >
      <div className="laptop:w-[calc(100%-240px)] tablet:w-[calc(100%-64px)] 320:w-[calc(100%-32px)]">
        <div className="absolute left-0 top-[240px] 320:hidden tablet:hidden laptop:block">
          <img src={FaqBg} alt="faq background" />
        </div>

        <div className="flex flex-col">
          <div>
            <div className="border-t-[5px] rounded-full w-[100px] border-blue"></div>
            <div className="faq-title font-Montserrat font-bold laptop:text-5xl tablet:text-[clamp(24px,5vw,48px)] 320:text-[clamp(20px,5vw,24px)] text-tertiary">
              <p>Frequently Asked Questions</p>
            </div>
          </div>

          <div className="faq-subtitle font-Montserrat laptop:font-medium mt-[30px] tablet:text-[clamp(18px,vw,36px)] text-[#232323]">
            <p className="laptop:text-4xl tablet:text-[clamp(18px,3.8vw,36px)] 320:text-[clamp(18px,3vw,18px)]">
              Can’t able to find answer you’re looking for? Reach out to{" "}
              <a
                className="text-tertiary underline"
                href="http://pcsionweb.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                our advisor
              </a>
            </p>
          </div>

          <div className="laptop:w-full flex laptop:justify-end laptop:items-center">
            <div
              ref={faqListRef}
              className="laptop:w-[calc(100%-326px)] 320:w-full font-Montserrat text-[#232323] flex flex-col gap-[30px] laptop:mt-[100px] tablet:mt-[35px] 320:mt-[24px]"
            >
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
                  <div
                    ref={(el) => (answerRefs.current[index] = el)}
                    className={`overflow-hidden`}
                    style={{
                      height: openIndex === index ? "auto" : 0,
                      opacity: openIndex === index ? 1 : 0,
                    }}
                  >
                    <p className="font-normal text-2xl 320:text-[clamp(16px,3vw,24px)] tablet:text-[clamp(16px,3vw,24px)] max-w-[90%] mt-2">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Faq;
