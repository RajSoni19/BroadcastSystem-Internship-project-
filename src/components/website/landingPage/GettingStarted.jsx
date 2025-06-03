import React from "react";

const GettingStarted = () => {
  return (
    <>
      <div className="w-full flex flex-col items-center justify-center">
        <div className="laptop:w-[calc(100%-240px)] tablet:w-[calc(100%-64px)] 320:w-[calc(100%-32px)] flex flex-col justify-center">
          <div className="gap-[82px]">
            <div className="rounded-full laptop:w-[100px] laptop:border-[5px] tablet:w-[75px] tablet:border-[4px] 320:w-[50px] 320:border-[3px] text-tertiary">
              <hr />
            </div>
            <div className="font-Montserrat laptop:font-ml laptop:text-5xl tablet:text-[clamp(24px,3vw,48px)] 320:text-[clamp(20px,3.5vw,24px)] tablet:font-bold 320:font-bold text-tertiary">
              <p>Getting Started</p>
            </div>
            <div className="flex laptop:flex-row tablet:flex-col 320:flex-col laptop:gap-[135px] laptop:justify-between laptop:mt-[82px] tablet:mt-[27px] 320:mt-[32px]">
              <div className="laptop:w-full tablet:w-full tablet:justify-center">
                <iframe
                  className="laptop:w-full laptop:h-full tablet:w-full tablet:h-[395px] 320:w-full 320:h-[222.11px]"
                  src="https://www.youtube.com/embed/VaGsymiKZLg?si=z0YYMH4Fk8pY_3QU"
                  frameborder="0"
                ></iframe>
              </div>
              <div className="laptop:w-[40%] tablet:w-full  tablet:justify-center 320:w-full 320:justify-center font-Montserrat laptop:font-normal laptop:text-2xl tablet:font-normal tablet:text-[clamp(18px,3vw,24px)] 320:font-normal 320:text-[clamp(16px,3vw,18px)] flex flex-col gap-[16px] text-[#767676]">
                <div className="laptop:font-ml laptop:text-4xl tablet:font-ml tablet:text-[clamp(20px,3vw,36px)] 320:font-ml 320:text-[clamp(20px,3vw,20px)] tablet:mt-[32px] 320:mt-[24px] text-[#232323]">
                  <p>How we help?</p>
                </div>
                <div className="flex gap-[16px]">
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
          </div>

          <div className="flex flex-col laptop:gap-[64px] 320:gap-[24px] ">
            <div>
              <div>
                <p className="font-Montserrat laptop:font-ml laptop:text-4xl tablet:font-ml tablet:text-[clamp(20px,3vw,36px)] 320:font-ml 320:text-[clamp(20px,3vw,20px)] laptop:mt-[88px] tablet:[24px] 320:mt-[24px] text-tertiary">
                  Schedule your texts
                </p>
              </div>
              <div>
                <p className="font-Montserrat laptop:font-ml laptop:text-4xl tablet:font-ml tablet:text-[clamp(18px,3vw,36px)] 320:font-ml 320:text-[clamp(18px,3vw,18px)] laptop:mt-[16px] 320:mt-[8px] text-[#232323] ">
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
            <div className="font-Montserrat">
              <div className="laptop:font-ml laptop:text-4xl tablet:font-ml tablet:text-[clamp(18px,3vw,36px)] 320:font-ml 320:text-[clamp(18px,3vw,18px)] text-[#232323]">
                <p>Who are our customers?</p>
              </div>
              <div className="font-Montserrat laptop:font-normal laptop:text-2xl tablet:font-normal tablet:text-[clamp(18px,3vw,24px)] 320:font-normal 320:text-[clamp(16px,3vw,18px)] text-[#767676]">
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
    </>
  );
};

export default GettingStarted;
