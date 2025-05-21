import React from "react";
import uparrow from "../../../assets/icons/uparrow.svg";
import darrow from "../../../assets/icons/downarrow.svg";

const HomePageFAQ = () => {
  return (
    <>
      {/*-------------------------------------------------------Main Container---------------------------------------*/}
      <div className="w-full font-Montserrat ">
        <div className="flex flex-col px-6 py-2 items-start text-lg ">
          <div className="flex flex-col border-b-[0.1px] border-bordercolor font-Montserrat gap-6">
            <div className="flex flex-row justify-between">
              {/*-------------------------------------------------------Title---------------------------------------*/}
              <div className="text-lg font-medium">
                How do I signup for UChatGloabl?
              </div>
              <div className="flex items-center">
                <img src={uparrow} />
              </div>
            </div>
            {/*-------------------------------------------------------Content---------------------------------------*/}
            <div className="text-base mb-6">
              Worem ipsum dolor sit amet, consectetur adipiscing elit. Nunc
              vulputate libero et velit interdum, ac aliquet odio mattis.
            </div>
          </div>
          <div className="flex flex-col border-b-[0.1px] border-bordercolor w-full mt-10 ">
            <div className="flex flex-row justify-between mb-6">
              {/*-------------------------------------------------------Title---------------------------------------*/}
              <div className="text-lg font-medium">
                How do I signup for UChatGloabl?
              </div>
              <div className="flex items-center">
                <img src={darrow} />
              </div>
            </div>
          </div>
          <div className="flex flex-col w-full mt-10 ">
            <div className="flex flex-row justify-between">
              {/*-------------------------------------------------------Title---------------------------------------*/}
              <div className="text-lg font-medium">
                How do I signup for UChatGloabl?
              </div>
              <div className="flex items-center">
                <img src={darrow} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HomePageFAQ;
