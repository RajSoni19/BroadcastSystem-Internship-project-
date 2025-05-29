import React from "react";
import checkpoint from "../../../assets/icons/true.svg";


import ibutton from "../../../assets/icons/ibutton.svg";


const PricingCard = ({ cardName, cardlogo, price, unique_feature }) => {
  return (
    <div className=" w-full gap-[40px] py-[40px] bg-white rounded-xl shadow-lg top-[10px] border-blue border-[1px] bg-[url(src/assets/images/pricing1.svg)] flex flex-col items-center bg-contain bg-no-repeat">
      <div className="w-full flex gap-[34px] flex-col justify-center items-center">
        <div>
          <p className="font-Montserrat text-[32px] font-ml text-center text-white">
            {cardName}
          </p>
        </div>
        <div className="w-[150px] h-[150px] rounded-full flex justify-center items-center bg-white ">
          <img src={cardlogo} className="absolute" alt="" />
        </div>
      </div>
      <div className="flex flex-col gap-[24px]">
        <div className="text-center font-Montserrat">
          <p className="text-2xl font-bold text-black ">Outbound Price</p>
          <p className="text-blue text-2xl font-bold font-Montserrat">
            {price}
          </p>
        </div>
        <div className="text-center font-Montserrat">
          <p className="text-2xl font-bold text-black">Inbound Price</p>
          <p className="text-blue text-2xl font-bold">Always Free</p>
        </div>
      </div>

      <div className="w-[calc(100%-108px)] flex flex-col justify-center items-center gap-[40px]">
        <hr className="text-blue w-full h-1" />
        <div className="flex flex-col gap-[24px]">
                  <ul className="font-Montserrat text-[20px] flex flex-col gap-[24px] ">
                      {unique_feature?.map((feature, i) => (             
                        <li className="flex gap-[16px]">
                        <img src={checkpoint} alt="" />
                            {feature}
                        </li>
                      ))}
          </ul>

          <div className="">
            <p className="text-[20px] text-blue mt-3 flex gap-[28px]">
              <img src={ibutton} alt="" />
              Please note these charges are per messages, not per service.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingCard;
