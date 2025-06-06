import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const GettingStarted = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // fade-in-up
      gsap.utils.toArray(".fade-in-up").forEach((el) => {
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            toggleActions: "play none none none",
          },
          y: 50,
          opacity: 0,
          duration: 1,
          ease: "power2.out",
        });
      });

      // Slide from right for "How we help"
      gsap.from(".how-we-help", {
        scrollTrigger: {
          trigger: ".how-we-help",
          start: "top 80%",
          toggleActions: "play none none none",
        },
        x: 100,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
      });

      // Slide from bottom for "Schedule your texts"
      gsap.from(".schedule-texts", {
        scrollTrigger: {
          trigger: ".schedule-texts",
          start: "top 80%",
          toggleActions: "play none none none",
        },
        y: 100,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="w-full flex flex-col items-center justify-center"
    >
      <div className="laptop:w-[calc(100%-240px)] tablet:w-[calc(100%-64px)] 320:w-[calc(100%-32px)]">
        <div className=" flex flex-col justify-center pt-[120px]">
          <div className="gap-[82px] fade-in-up">
            <div className="rounded-full laptop:w-[100px] laptop:border-[5px] tablet:w-[75px] tablet:border-[4px] 320:w-[50px] 320:border-[3px] text-tertiary">
              <hr />
            </div>
            <div className="font-Montserrat laptop:font-ml laptop:text-5xl tablet:text-[clamp(24px,4.5vw,48px)] 320:text-[clamp(20px,4vw,24px)] tablet:font-bold 320:font-bold text-tertiary">
              <p>Getting Started</p>
            </div>

            <div className="flex laptop:flex-row tablet:flex-col 320:flex-col 1650:gap-[135px] 1550:gap-[130px] 1450:gap-[125px] 1350:gap-[120px] 1250:gap-[115px] 1150:gap-[110px] laptop:gap-[100px] laptop:justify-between laptop:mt-[82px] tablet:mt-[27px] 320:mt-[32px]">
              <div className="laptop:w-full tablet:w-full tablet:justify-center fade-in-up">
                <iframe
                  className="laptop:w-full laptop:h-full tablet:w-full tablet:h-[395px] 320:w-full 320:h-[222.11px]"
                  src="https://www.youtube.com/embed/VaGsymiKZLg?si=z0YYMH4Fk8pY_3QU"
                  frameBorder="0"
                ></iframe>
              </div>
              <div className="laptop:w-[40%] tablet:w-full tablet:justify-center 320:w-full 320:justify-center font-Montserrat laptop:font-normal laptop:text-2xl tablet:font-normal tablet:text-[clamp(18px,3vw,24px)] 320:font-normal 320:text-[clamp(16px,3vw,18px)] flex flex-col gap-[16px] text-[#767676] how-we-help">
                <div className="laptop:font-ml laptop:text-4xl tablet:font-ml tablet:text-[clamp(20px,3vw,36px)] 320:font-ml 320:text-[clamp(20px,3vw,20px)] tablet:mt-[32px] 320:mt-[24px] text-[#232323]">
                  <p>How we help?</p>
                </div>
                <ul className="flex flex-col gap-[15px] list-disc pl-[30px]">
                  <li>
                    <p>Reach more people at once.</p>
                  </li>
                  <li>
                    <p>Increase business communication.</p>
                  </li>
                  <li>
                    <p>Cost-effective solutions</p>
                  </li>
                  <li>
                    <p>Stay with up-to-date IT solution!</p>
                  </li>
                  <li>
                    <p>Streamline or personalize communication.</p>
                  </li>
                  <li>
                    <p>Secured channels to communicate.</p>
                  </li>
                  <li>
                    <p>Time effective communication.</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-col laptop:gap-[64px] 320:gap-[24px]">
            <div className="schedule-texts">
              <div>
                <p className="font-Montserrat laptop:font-ml laptop:text-4xl tablet:font-ml tablet:text-[clamp(20px,3.8vw,36px)] 320:font-ml 320:text-[clamp(20px,3.5vw,20px)] laptop:mt-[88px] tablet:[24px] 320:mt-[24px] text-tertiary">
                  Schedule your texts
                </p>
              </div>
              <div>
                <p className="font-Montserrat laptop:font-ml laptop:text-4xl tablet:font-ml tablet:text-[clamp(18px,3.5vw,36px)] 320:font-ml 320:text-[clamp(18px,3.3vw,18px)] laptop:mt-[16px] 320:mt-[8px] text-[#232323]">
                  Deliver timely messages to your clients by sending them
                  scheduled messages.
                </p>
              </div>
              <div>
                <p className="font-Montserrat laptop:font-normal laptop:text-2xl tablet:font-normal tablet:text-[clamp(18px,3vw,24px)] 320:font-normal 320:text-[clamp(16px,3vw,18px)] mt-[16px] text-[#767676]">
                  Get in touch with your clients promptly by scheduling texts.
                  This feature can help you maintain a consistent communication
                  flow with your clients and ensure that important messages are
                  not missed. Additionally, scheduling texts can save you time
                  and effort by allowing you to plan and prepare messages in
                  advance. Users can schedule messages 15 mins after the current
                  time and up to 7 days in the future.
                </p>
              </div>
            </div>

            <div className="font-Montserrat fade-in-up">
              <div className="laptop:font-ml laptop:text-4xl tablet:font-ml tablet:text-[clamp(18px,3.5vw,36px)] 320:font-ml 320:text-[clamp(18px,3.3vw,18px)] text-[#232323]">
                <p>Who are our customers?</p>
              </div>
              <div className="laptop:font-normal laptop:text-2xl tablet:font-normal tablet:text-[clamp(18px,3vw,24px)] 320:font-normal 320:text-[clamp(16px,3vw,18px)] text-[#767676]">
                <p>
                  Anybody who wants to simultaneously communicate with a group
                  of individuals! The ability to communicate with multiple
                  people at once has become increasingly important in today's
                  fast-paced and interconnected world. We are the go-to medium
                  whether it's communicating instructions to your staff or
                  reaching out to a patient at a certain moment to remind them
                  to take their medication.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GettingStarted;
