import React from "react";
import TestimonialsComponents from "./TestimonialsComponents";

const Testimonials = () => {
  return (
    <div>
      <div className="w-full flex justify-center bg-[url(src/assets/images/pricingbg.svg)] bg-cover bg-no-repeat py-[50px]">
        <div className="1850:w-[calc(100%-240px)] 1750:w-[calc(100%-220px)] 1650:w-[calc(100%-200px)] 1550:w-[calc(100%-170px)] 1450:w-[calc(100%-150px)] 1350:w-[calc(100%-130px)] 1250:w-[calc(100%-110px)] 1150:w-[calc(100%-90px)] 1050:w-[calc(100%-65px)] laptop:w-[calc(100%-45px)] 768:w-[calc(100%-64px)] 320:w-[calc(100%-32px)]">
          <div className="border-t-[5px] w-[100px] border-blue rounded-full"></div>
          <div className="flex flex-col 1550:gap-[40px] 1350:gap-[32px] 1150:gap-[28px] laptop:gap-[25px]">
            <p className="text-blue font-Montserrat text-5xl font-bold leading-[70px] text-[clamp(20px,2.8vw,48px)]">
              Testimonials
            </p>
          </div>
        </div>
      </div>
      <TestimonialsComponents />
    </div>
  );
};

export default Testimonials;
