import React from "react";
import checkpoint from "../../../assets/icons/true.svg";
import ibutton from "../../../assets/icons/ibutton.svg";


const PricingCard = ({ cardName, cardlogo, price, unique_feature, innerRef }) => {
  
  return (
    <div
      ref={innerRef}
      className=" w-full 2560:gap-[60px] 2450:gap-[58px] 2350:gap-[54px] 2250:gap-[52px] 2150:gap-[48px] 1920:gap-[43px] 1550:gap-[40px] 1350:gap-[30px] laptop:gap-[20px] py-[40px] bg-white rounded-xl shadow-lg top-[10px] border-blue border-[1px] bg-[url(src/assets/images/pricing1.svg)] flex flex-col items-center bg-contain bg-no-repeat"
    >
      <div className="w-full flex 2560:gap-[50px] 2450:gap-[45px] 2350:gap-[42px] 2250:gap-[39px] 2150:gap-[34px] 1920:gap-[28px] 1750:gap-[22px] 1650:gap-[15px] 1550:gap-[10px] 1450:gap-[10px] 1350:gap-[8px] 1250:gap-[6px] 1150:gap-[4px] laptop:gap-[2px] flex-col justify-center items-center">
        <div>
          <p className="font-Montserrat text-[clamp(20px,1.8vw,36px)] font-ml text-center text-white">
            {cardName}
          </p>
        </div>
        <div className="2560:w-[220px] 2560:h-[220px] 2450:w-[210px] 2450:h-[210px] 2350:w-[200px] 2350:h-[200px] 2250:w-[190px] 2250:h-[190px] 2150:w-[180px] 2150:h-[180px] 1920:h-[165px] 1920:w-[165px] 1650:w-[150px] 1650:h-[150px] 1550:w-[140px] 1550:h-[140px] 1450:w-[130px] 1450:h-[130px] 1350:w-[120px] 1350:h-[120px] 1250:w-[110px] 1250:h-[110px] 1150:w-[100px] 1150:h-[100px] laptop:w-[90px] laptop:h-[90px] rounded-full flex justify-center items-center bg-white ">
          <img src={cardlogo} className="absolute 2560:w-[150px] 2560:h-[150px] 2450:h-[140px] 2450:w-[140px] 2350:h-[130px] 2350:w-[130px] 2250:h-[120px] 2250:w-[120px] 2150:w-[110px] 2150:h-[110px] 1920:w-[95px] 1920:h-[95px] 1650:w-[100px] 1650:h-[100px] 1550:w-[90px] 1550:h-[90px] 1450:w-[80px] 1450:h-[80px] 1350:w-[70px] 1350:h-[70px] 1250:w-[60px] 1250:h-[60px] 1150:w-[50px] 1150:h-[50px] laptop:w-[45px] laptop:h-[45px] " alt="" />
        </div>
      </div>
      <div className="flex flex-col gap-[24px]">
        <div className="text-center font-Montserrat">
          <p className="text-[clamp(20px,1.7vw,26px)] font-bold text-black ">
            Outbound Price
          </p>
          <p className="text-blue text-[clamp(20px,1.7vw,26px)] font-bold font-Montserrat">
            {price}
          </p>
        </div>
        <div className="text-center font-Montserrat">
          <p className="text-[clamp(20px,1.7vw,26px)] font-bold text-black">
            Inbound Price
          </p>
          <p className="text-blue text-[clamp(20px,1.7vw,26px)] font-bold">
            Always Free
          </p>
        </div>
      </div>

      <div className="w-[calc(100%-108px)] flex flex-col justify-center items-center gap-[40px]">
        <hr className="text-blue w-full h-1" />
        <div className="flex flex-col 2560 1550:gap-[24px] 1250:gap-[20px] laptop:gap-[14px]">
          <ul className="font-Montserrat text-[clamp(18px,1.8vw,20px)] flex flex-col 1550:gap-[24px] 1350:gap-[18px] 1150:gap-[15px] laptop:gap-[12px] ">
            {unique_feature?.map((feature, i) => (
              <li className="flex 1550:gap-[16px] 1250:gap-[14px] laptop:gap-[12px]">
                <img src={checkpoint} alt="" />
                {feature}
              </li>
            ))}
          </ul>

          <div className="">
            <p className="text-[clamp(18px,1.5vw,22px)] text-grey-font mt-3 flex gap-[28px]">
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
