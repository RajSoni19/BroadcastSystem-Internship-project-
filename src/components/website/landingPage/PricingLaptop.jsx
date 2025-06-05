import React from "react";
import checkpoint from "../../../assets/icons/true.svg";
import ibutton from "../../../assets/icons/ibutton.svg";

const PricingLaptop = ({
  cardName,
  cardlogo,
  price,
  unique_feature,
}) => {
  return (
    <div className="w-full border-[1px] border-[#C4C4C4] rounded-[10px] justify-center items-center bg-white">
      <div className="flex flex-col gap-[24px] justify-between items-center py-[16px]">
        <div className="flex gap-[6px] w-[calc(100%-32px)]">
          <div>
            <img src={cardlogo} className="w-[30px] h-[30px] " alt="" />
          </div>
          <div key={cardName}>
            <p className="font-Montserrat font-ml text-center text-black text-[clamp(16px,1.5vw,18px)]">
              {cardName}
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-[16px] w-[calc(100%-32px)]">
          <div className="flex flex-col gap-[16px]">
            {unique_feature?.map((feature, i) => (
              <div className="flex gap-[10px]">
                <img src={checkpoint} alt="" />
                {feature}
              </div>
            ))}
          </div>
          <li className="flex gap-[10px]">
            <img src={checkpoint} alt="" />
            <p className="text-[clamp(16px,1.5vw,18px)]">Inbound Price</p>
            <p className="text-[clamp(16px,1.5vw,18px)]"> Always Free</p>
          </li>
          <li className="flex gap-[10px]">
            <img src={checkpoint} alt="" />
            <p className="text-[clamp(16px,1.5vw,18px)]"> Outbound Price:</p>
            <p className="text-[clamp(16px,1.5vw,18px)]">{price}</p>
          </li>
          <li className="flex gap-[10px]">
            <img src={ibutton} alt="" />
            <p className="text-[clamp(16px,1.5vw,18px)]">
              {" "}
              Please note these charges are per messages, not per service.
            </p>
          </li>
        </div>
      </div>
    </div>
  );
};

export default PricingLaptop;
