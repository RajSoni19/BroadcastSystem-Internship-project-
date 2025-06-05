import React from "react";
import supportIcon from "../../../assets/icons/support.svg";
import encryptedIcon from "../../../assets/icons/encrypted.svg";
import fastIcon from "../../../assets/icons/fast.svg";

const Features = () => {
  return (
    <div>
      <div>
        <div className="laptop:hidden 320:block">
          <div className="flex flex-col gap-[16px] ">
            <div className="flex gap-[16px]">
              <img
                src={supportIcon}
                className="w-[38px] h-[30px]"
                alt="Support"
              />
              <div className="flex flex-col gap-[4px]">

              <p className="font-Montserrat text-2xl font-medium text-[clamp(18px,1.5vw,24px)]">
                Email support 24/7
              </p>
              <p className="font-Montserrat text-2xl font-normal text-grey-font text-[clamp(16px,1.5vw,24px)]">
                Contact us anytime via email for any queries.
              </p>
              </div>
            </div>

            <div className="flex gap-[16px]">
              <img
                src={encryptedIcon}
                className="w-[38px] h-[30px]"
                alt="Encrypted"
              />
              <div className="flex flex-col gap-[4px]">

              <p className="font-Montserrat text-2xl font-medium text-[clamp(18px,1.5vw,24px)]">
                Encrypted Texts
              </p>
              <p className="font-Montserrat text-2xl font-normal text-grey-font text-[clamp(16px,1.5vw,24px)]">
                Our platform uses SSL and TLS encryption of the texts sent.
              </p>
              </div>
            </div>

            <div className="flex gap-[16px]">
              <img
                src={fastIcon}
                className="w-[38px] h-[30px]"
                alt="Fast Delivery"
              />
              <div className="flex flex-col gap-[4px]"> 

              <p className="font-Montserrat text-2xl font-medium text-[clamp(18px,1.5vw,24px)]">
                Fast Delivery
              </p>
              <p className="font-Montserrat text-2xl font-normal text-grey-font text-[clamp(16px,1.5vw,24px)]">
                Messages are sent in a speedy and timely manner.
              </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="laptop:block 320:hidden">
        <div className="flex 1750:gap-[64px] 1650:gap-[60px] 1550:gap-[55px] 1450:gap-[50px] 1350:gap-[45px] 1250:gap-[40px] 1150:gap-[35px] laptop:gap-[30px]">
          <div className="flex 1650:gap-[16px] 1550:gap-[14px] 1450:gap-[12px] 1350:gap-[10px] 1250:gap-[8px] laptop:gap-[6px] flex-col ">
            <img
              src={supportIcon}
              className="1650:w-[75px] 1650:h-[60px] 1550:w-[70px] 1550:h-[55px] 1450:w-[65px] 1450:h-[50px] 1250:w-[60px] 1250:h-[55px] 1150:w-[55px] 1150:h-[50px] laptop:w-[50px] laptop:h-[45px]"
              alt="Support"
            />
            <p className="font-Montserrat text-2xl font-medium text-[clamp(18px,1.5vw,24px)]">
              Email support 24/7
            </p>
            <p className="font-Montserrat text-2xl font-normal text-grey-font text-[clamp(16px,1.5vw,24px)]">
              Contact us anytime via email for any queries.
            </p>
          </div>

          <div className="h- border-l border-[#C7C7C7]"></div>

          <div className="flex 1650:gap-[16px] 1550:gap-[14px] 1450:gap-[12px] 1350:gap-[10px] 1250:gap-[8px] laptop:gap-[6px] flex-col">
            <img
              src={encryptedIcon}
              className="1650:w-[75px] 1650:h-[60px] 1550:w-[70px] 1550:h-[55px] 1450:w-[65px] 1450:h-[50px] 1250:w-[60px] 1250:h-[55px] 1150:w-[55px] 1150:h-[50px] laptop:w-[50px] laptop:h-[45px]"
              alt="Encrypted"
            />
            <p className="font-Montserrat text-2xl font-medium text-[clamp(18px,1.5vw,24px)]">
              Encrypted Texts
            </p>
            <p className="font-Montserrat text-2xl font-normal text-grey-font text-[clamp(16px,1.5vw,24px)]">
              Our platform uses SSL and TLS encryption of the texts sent.
            </p>
          </div>
          <div className="h- border-l border-[#C7C7C7]"></div>
          <div className="flex 1650:gap-[16px] 1550:gap-[14px] 1450:gap-[12px] 1350:gap-[10px] 1250:gap-[8px] laptop:gap-[6px] flex-col ">
            <img
              src={fastIcon}
              className="1650:w-[75px] 1650:h-[60px] 1550:w-[70px] 1550:h-[55px] 1450:w-[65px] 1450:h-[50px] 1250:w-[60px] 1250:h-[55px] 1150:w-[55px] 1150:h-[50px] laptop:w-[50px] laptop:h-[45px]"
              alt="Fast Delivery"
            />
            <p className="font-Montserrat text-2xl font-medium text-[clamp(18px,1.5vw,24px)]">
              Fast Delivery
            </p>
            <p className="font-Montserrat text-2xl font-normal text-grey-font text-[clamp(16px,1.5vw,24px)]">
              Messages are sent in a speedy and timely manner.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;
