import React, { useRef, useEffect } from "react";
import PricingCard from "./PricingCard";
import messlogo from "../../../assets/images/messlogo.svg";
import email from "../../../assets/icons/emailpricing.svg";
import whatsapp from "../../../assets/icons/whatsapppricing.svg";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PricingLaptop from "./PricingLaptop";

gsap.registerPlugin(ScrollTrigger);

const Pricing = () => {
  const pricingcardArray = [
    {
      channel: "WhatsApp",
      icon: whatsapp,
      outbound_price: "$0.0300 / Per WhatsApp Message",
      unique_features: ["Images of size 16 megabytes"],
    },
    {
      channel: "Email",
      icon: email,
      outbound_price: "$0.0200 / Per Email",
      unique_features: [
        "You can send very large size and multiple images in one email",
        "Email service holds the most characters",
      ],
    },
    {
      channel: "SMS / MMS",
      icon: messlogo,
      outbound_price: "$0.0550 / Per Message",
      unique_features: [
        "Maximum number of characters in one message is 160",
        "All emojis consist of 4 characters",
        "A space is also considered a character",
        "Various characters like alphanumerical, symbols, and emojis may have different character allocations",
        "Once message reaches the maximum limit, it will split into more messages",
      ],
    },
  ];

  const cardRefs = useRef([]);

  useEffect(() => {
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: cardRefs.current[0],
        start: "top 85%",
      },
    });

    cardRefs.current.forEach((card, i) => {
      timeline.fromTo(
        card,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power2.out",
        },
        i * 0.8 
      );
    });
  }, []);


  return (
    <div className="w-full flex justify-center bg-[url(src/assets/images/pricingbg.svg)] bg-cover bg-no-repeat py-[50px]">
      <div className="2560:w-[calc(100%-330px)] 2450:w-[calc(100%-300px)] 2350:w-[calc(100%-270px)] 2250:w-[calc(100%-240px)] 2150:w-[calc(100%-250px)] 1920:w-[calc(100%-240px)] 1750:w-[calc(100%-220px)] 1650:w-[calc(100%-200px)] 1550:w-[calc(100%-170px)] 1450:w-[calc(100%-150px)] 1350:w-[calc(100%-130px)] 1250:w-[calc(100%-110px)] 1150:w-[calc(100%-90px)] 1050:w-[calc(100%-65px)] laptop:w-[calc(100%-45px)] 320:w-[calc(100%-64px)]">
        <div className="border-t-[5px] w-[100px] border-blue rounded-full"></div>
        <div className="flex flex-col 2350:gap-[60px] 2560:gap-[65px] 1920:gap-[50px] 1550:gap-[40px] 1350:gap-[32px] 1150:gap-[28px] laptop:gap-[25px]">
          <p className="text-blue font-Montserrat text-5xl font-bold leading-[70px] text-[clamp(20px,2.8vw,48px)]">
            Pricing
          </p>
          <div className="320:hidden laptop:block">
            <div className="grid grid-cols-3 2560:gap-[35px] 2350:gap-[30px] 2250:gap-[28px] 2150:gap-[24px] 1920:gap-[24px] 1550:gap-[20px] 1250:gap-[15px] laptop:gap-[12px]">
              {pricingcardArray.map((card, i) => (
                <PricingCard
                  key={i}
                  cardName={card.channel}
                  cardlogo={card.icon}
                  price={card.outbound_price}
                  unique_feature={card.unique_features}
                  innerRef={(el) => (cardRefs.current[i] = el)}
                />
              ))}
            </div>
          </div>
          <div className="laptop:hidden 320:block">
            <div className="flex flex-col gap-[24px] ">
              {pricingcardArray.map((card, i) => (
                <PricingLaptop
                  key={i}
                  cardName={card.channel}
                  cardlogo={card.icon}
                  price={card.outbound_price}
                  unique_feature={card.unique_features}
                  
                />
              ))}
              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
