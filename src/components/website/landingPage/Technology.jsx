import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Activitys from "../../../assets/images/activitys.svg";
import desktop from "../../../assets/images/desktop.svg";

gsap.registerPlugin(ScrollTrigger);

const Technology = () => {
  const techText = useRef(null);
  const techImage = useRef(null);
  const consultText = useRef(null);
  const consultImage = useRef(null);

  useEffect(() => {
    const techTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: techText.current,
        start: "top 85%",
      },
    });

    techTimeline.fromTo(
      techText.current,
      { y: 150, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: "power2.out" },
      0
    );

    techTimeline.fromTo(
      techImage.current,
      { x: 150, opacity: 0 },
      { x: 0, opacity: 1, duration: 1.2, ease: "power2.out" },
      0
    );

    const consultTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: consultText.current,
        start: "top 85%",
      },
    });

    consultTimeline.fromTo(
      consultImage.current,
      { x: -150, opacity: 0 },
      { x: 0, opacity: 1, duration: 1.2, ease: "power2.out" },
      0
    );

    consultTimeline.fromTo(
      consultText.current,
      { y: 150, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: "power2.out" },
      0
    );
  }, []);

  return (
    <div className="w-full flex flex-col items-center py-[120px] gap-[50px] bg-[url(src/assets/images/BgTechnology.svg)] bg-cover bg-no-repeat">
      <div className="flex justify-center items-center w-[calc(100%-240px)]">
        <div className="flex laptop:gap-[121px] w-full justify-between items-center">
          <div className="w-[40%]" ref={techText}>
            <div className="flex flex-col gap-[20px]">
              <p className="text-blue font-Montserrat text-4xl font-ml text-[clamp(20px,1.8vw,36px)]">
                Technology
              </p>
              <div className="flex flex-col gap-[50px]">
                <p className="font-Montserrat text-4xl font-ml text-[clamp(18px,1.7vw,36px)]">
                  With our cutting-edge AI technology, which personalizes your
                  user portal and makes it easier for you to use.
                </p>
                <div className="flex flex-col gap-[24px] text-grey-font ">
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
          <div ref={techImage}>
            <img src={Activitys} alt="activitys" />
          </div>
        </div>
      </div>

      <div className="flex justify-between  gap-[185px] items-center w-[calc(100%-240px)]">
        <div ref={consultImage}>
          <img src={desktop} alt="desktop" />
        </div>
        <div className="flex flex-col gap-[20px] w-[40%]" ref={consultText}>
          <p className="text-blue font-Montserrat text-4xl font-ml text-[clamp(20px,1.8vw,36px)]">
            Customer Consultation
          </p>
          <div className="flex flex-col gap-[50px]">
            <p className="font-Montserrat text-4xl font-ml text-[clamp(16px,1.5vw,24px)]">
              We increase revenue and customer’s desired outcomes while reducing
              the customer’s efforts.
            </p>
            <div className="flex flex-col gap-[24px] text-grey-font">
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
