import React from "react";

const Faq = () => {
  return (
    <>
      <div className="w-full flex flex-col items-center justify-center">
        <div className="laptop:w-[calc(100%-240px)] tablet:w-[calc(100%-64px)] 320:w-[calc(100%-32px)] flex flex-col justify-center">
          <div className="mt-[77px]">
            <div className="rounded-full laptop:w-[100px] laptop:border-[5px] tablet:w-[75px] tablet:border-[4px] 320:w-[50px] 320:border-[3px] text-tertiary">
              <hr />
            </div>
            <div className="font-Montserrat laptop:font-ml laptop:text-5xl tablet:text-[clamp(24px,3vw,48px)] 320:text-[clamp(20px,3.5vw,24px)] tablet:font-bold 320:font-bold text-tertiary">
              <p>Frequently Asked Questions</p>
            </div>
          </div>
          <div className="font-Montserrat font-ml text-4xl mt-[17px]">
            <p>
              Can’t able to find answer you’re looking for? Reach out to {""}
              <a className="text-tertiary hover:underline" href="http://pcsionweb.com">
                our advisor
              </a>
            </p>
          </div>
          <div className="font-Montserrat flex flex-col gap-[24px] mt-[100px] pl-[283px] ">
            <div className="font-medium text-[36px]">
              <p>How do I signup for UChatGloabl?</p>
              <p className="font-normal text-2xl">
                Worem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
                vulputate libero et velit interdum, ac aliquet odio mattis.
              </p>
            </div>
            <div className="font-medium text-[36px]">
              <p>How do I import my contacts?</p>
            </div>
            <div className="font-medium text-[36px]">
              <p>How do I export my contacts?</p>
            </div>
            <div className="font-medium text-[36px]">
              <p>How can I pay for UchatGlobal?</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Faq;
