import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Activitys from "../../../assets/images/activitys.svg";
import desktop from "../../../assets/images/desktop.svg";
// ---------------------------------------------------------------plugin----------------------------------------------------------------------
gsap.registerPlugin(ScrollTrigger);

const Technology = () => {
  const techText = useRef(null);
  const techImage = useRef(null);
  const consultText = useRef(null);
  const consultImage = useRef(null);
// -----------------------------------------------------------------------------------------tech effects----------------------------------------------------
  useEffect(() => {
    const techTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: techText.current,
        start: "top 85%",
      },
    });
// ----------------------------------------------------------------------tech text effect-------------------------------------------------------------------
    techTimeline.fromTo(
      techText.current,
      { y: 150, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: "power2.out" },
      0
    );
// ----------------------------------------------------------------------tech image effect-------------------------------------------------------------------
    techTimeline.fromTo(
      techImage.current,
      { x: 150, opacity: 0 },
      { x: 0, opacity: 1, duration: 1.2, ease: "power2.out" },
      0
    );
// -----------------------------------------------------------------------------------------consult effects----------------------------------------------------
    const consultTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: consultText.current,
        start: "top 85%",
      },
    });
// ----------------------------------------------------------------------consult image effect-------------------------------------------------------------------
    consultTimeline.fromTo(
      consultImage.current,
      { x: -150, opacity: 0 },
      { x: 0, opacity: 1, duration: 1.2, ease: "power2.out" },
      0
    );
// ----------------------------------------------------------------------consult text effect-------------------------------------------------------------------
    consultTimeline.fromTo(
      consultText.current,
      { y: 150, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: "power2.out" },
      0
    );
  }, []);

  return (
    <div className="w-full flex flex-col items-center laptop:py-[120px] gap-[50px] bg-[url(src/assets/images/BgTechnology.svg)] bg-cover bg-no-repeat justify-center">
      <div className="flex justify-center items-center 1800:w-[calc(100%-240px)] 1500:w-[calc(100%-170px)] 1350:w-[calc(100%-140px)] 1200:w-[calc(100%-110px)] 768:w-[calc(100%-64px)] 320:w-[calc(100%-32px)] laptop:w-[calc(100%-90px)] ">
        <div className="flex laptop:flex-row 320:flex-col 1400:gap-[121px] 1200:gap-[110px] laptop:gap-[80px] 768:gap-[32px] 320:gap-[32px] w-full justify-between items-center">
          {/* -------------------------------------------------------------------tech text--------------------------------------------------------------------------------- */}
          <div
            className="1350:w-[50%] 1600:w-[40%] laptop:w-[70%]"
            ref={techText}
          >
            <div className="flex flex-col laptop:gap-[20px] 768:gap-[16px] 320:gap-[8px]">
              <p className="text-blue font-Montserrat text-4xl font-ml text-[clamp(20px,1.8vw,36px)]">
                Technology
              </p>
              <div className="flex flex-col laptop:gap-[50px] 768:gap-[16px] 320:gap-[8px]">
                <p className="font-Montserrat text-4xl font-ml text-[clamp(18px,1.7vw,36px)]">
                  With our cutting-edge AI technology, which personalizes your
                  user portal and makes it easier for you to use.
                </p>
                <div className="flex flex-col laptop:gap-[24px] 768:gap-[16px] 320:gap-[8px] text-grey-font ">
                  <p className="font-Montserrat text-2xl font-normal text-[clamp(16px,1.5vw,24px)]">
                    Programmatically enabling and integrating cloud API, which
                    assists in conversationally communicating with the customer.
                  </p>
                  <p className="font-Montserrat text-2xl font-normal text-[clamp(16px,1.5vw,24px)]">
                    Our technology includes certified development resources and
                    provides solutions to modernize the global communication
                    system with high speed and reach out to broader and desired
                    audience.
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* ----------------------------------------------------------------------------------------tech image------------------------------------------------------------------------ */}
            <div>

            <img src={Activitys} ref={techImage} alt="activitys" className="768:w-full" />
            </div>
        </div>
      </div>
{/* --------------------------------------------------------------------------------------------------consult image--------------------------------------------------------------------- */}
      <div className="flex laptop:flex-row 320:flex-col-reverse justify-between laptop:gap-[185px] 768:gap-[32px] 320:gap-[32px] items-center 1800:w-[calc(100%-240px)] 1500:w-[calc(100%-170px)] 1350:w-[calc(100%-140px)] 1200:w-[calc(100%-110px)] laptop:w-[calc(100%-90px) 768:w-[calc(100%-64px)] 320:w-[calc(100%-32px)]">
        <div ref={consultImage} className=" laptop:w-[50%]">
          <img src={desktop} alt="desktop" className="w-full"/>
        </div>
        {/* ------------------------------------------------------------------------------------------------consult text--------------------------------------------------------------------------- */}
        <div
          className="flex flex-col laptop:gap-[20px] 768:gap-[16px] 320:gap-[8px] 320:w-full 1350:w-[50%] 1600:w-[40%] laptop:w-[70%]"
          ref={consultText}
        >
          <p className="text-blue font-Montserrat text-4xl font-ml text-[clamp(20px,1.8vw,36px)]">
            Customer Consultation
          </p>
          <div className="flex flex-col laptop:gap-[50px] 768:gap-[16px] 320:gap-[8px]">
            <p className="font-Montserrat text-4xl font-ml text-[clamp(16px,1.5vw,24px)]">
              We increase revenue and customer’s desired outcomes while reducing
              the customer’s efforts.
            </p>
            <div className="flex flex-col laptop:gap-[24px] 768:gap-[16px] 320:gap-[8px] text-grey-font">
              <p className="font-Montserrat text-2xl font-normal text-[clamp(16px,1.5vw,24px)]">
                Empower the customers by improving the contentment by reducing
                their endeavors.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Technology;
