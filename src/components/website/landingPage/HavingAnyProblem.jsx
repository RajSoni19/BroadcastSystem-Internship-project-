import React from "react";
import BlueArrow from "../../../assets/icons/blueArrow.svg";
import BgProblem from "../../../assets/icons/havingProblemBg.svg";
import BgHavingProblem from "../../../assets/icons/havingProblem.svg";

const HavingAnyProblem = () => {
  return (
    <>
      <div className=" laptop:bg-[url(/src/assets/icons/anyProblem.svg)] laptop:bg-cover 320:bg-gradient-to-b from-[#3B82F6] relative  to-[#A855F7] flex flex-col items-center justify-center">
        <img
          className="laptop:hidden 320:absolute 320:bottom-0 320:left-0 320:h-[578px] 320:w-[768px]"
          src={BgHavingProblem}
          alt=""
        />
        <div className="laptop:w-[calc(100%-240px)] tablet:w-[calc(100%-64px)] 320:w-[calc(100%-32px)] flex flex-col justify-center]">
          <div className="flex gap-[30px] laptop:flex-row tablet:flex-col 320:flex-col">
            <div className="flex flex-col w-full laptop:py-[80px] tablet:py-[32px] 320:py-[32px] gap-[8px]">
              <div className="border-t-[5px] rounded-full w-[100px] border-[#FFFFFF]"></div>
              <div className="font-Montserrat laptop:font-ml laptop:text-5xl tablet:text-[clamp(24px,4.5vw,48px)] 320:text-[clamp(20px,4.5vw,24px)] tablet:font-bold 320:font-bold text-[#FFFFFF]">
                <p>Having Any Problem?</p>
              </div>
              <div className="font-Montserrat laptop:font-medium laptop:text-4xl tablet:text-[clamp(20px,4.5vw,36px)] tablet:font-medium 320:text-[clamp(18px,4.5vw,20px)] 320:font-medium text-[#FFFFFF]">
                <p>Contact us for any query</p>
              </div>
            </div>

            <div className="font-Montserrat laptop:font-normal laptop:text-base w-full py-[80px] pr-0 flex flex-col gap-[64px]">
              <form className=" text-black flex flex-col gap-[24px] ">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full px-4 py-3 bg-white rounded outline-none border h-[50px] border-blue "
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-3 bg-white rounded outline-none border h-[50px]  border-blue"
                />
                <input
                  type="text"
                  placeholder="Contact No."
                  className="w-full px-4 py-3 bg-white rounded outline-none border h-[50px]  border-blue"
                />
                <textarea
                  placeholder="Message"
                  className="w-full px-4 py-3 bg-white rounded outline-none border h-[200px] resize-none  border-blue"
                ></textarea>
                {/* <div className="flex laptop:justify-end tablet:justify-end 320:justify-center ">
                    <button
                      className="bg-[#FFFFFF] laptop:font-ml laptop:text-xl text-[#2464E4] px-6 py-3 rounded
                flex "
                    >
                      {" "}
                      Send <img className="pl-[16px]" src={BlueArrow} alt="" />
                    </button>
                  </div> */}
                <div className="flex laptop:justify-end tablet:justify-end 320:justify-center">
                  <div className="bg-[#FFFFFF] w-[173px]  border-blue pl-[40px] pr-[38px] pb-[13px] pt-[13px] rounded">
                    <button className=" font-ml laptop:text-xl 320:text-base text-[#2464E4] flex items-center gap-[16px]">
                      <p>Send</p>
                      <img src={BlueArrow} alt="" />
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HavingAnyProblem;
