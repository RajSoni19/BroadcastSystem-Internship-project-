import React, { useState, useEffect, useRef } from "react";
import CeoImage from "../../../assets/images/ceoImage.jpg";
import AboutUsBg from "../../../assets/icons/aboutUsBg.svg";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const AboutUs = () => {
  const [isOpen, setIsOpen] = useState(false);
  const handleReadMore = () => {
    setIsOpen(!isOpen);
  };

  const titleRef = useRef(null);
  const textRef = useRef(null);
  const subSectionRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: titleRef.current,
        start: "top 85%",
      },
    });

    tl.fromTo(
      titleRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.3, ease: "power2.out" }
    )
      .fromTo(
        textRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power2.out" },
        "-=1"
      )
      .fromTo(
        subSectionRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power2.out" },
        "-=1"
      );
  }, []);

  return (
    <>
      <div className="w-full flex flex-col items-center justify-center text-justify mb-[60px] pt-[120px]">
        <div className=" flex flex-col justify-center gap-[40px] text-[#767676]">
          <div className="flex flex-col gap-[2px]" ref={titleRef}>
            <div className="rounded-full laptop:w-[100px] laptop:border-[5px] tablet:w-[75px] tablet:border-[4px] 320:w-[50px] 320:border-[3px] text-tertiary">
              <hr />
            </div>
            <div className="font-Montserrat laptop:font-ml laptop:text-5xl tablet:text-[clamp(24px,3vw,48px)] 320:text-[clamp(20px,3.5vw,24px)] tablet:font-bold 320:font-bold text-tertiary">
              <p>About Us</p>
            </div>
          </div>
          <div
            className="font-Montserrat laptop:font-normal laptop:text-2xl tablet:text-[clamp(18px,2.8vw,24px)] 320:text-[clamp(16px,2.8vw,18px)] tablet:font-normal 320:font-normal "
            ref={textRef}
          >
            <p>
              Our company is based in Iselin, New Jersey and since its
              establishment, in the year 2001, we as a company have strived to
              deliver IT solutions that make your life easier. Additionally, we
              have always worked hard to develop the education of the IT
              industry, which provides businesses with highly skilled workers.
              Our goal is to use cutting-edge technology to develop goods and
              services of the highest caliber. We work hard to be a highly
              productive, dynamic, and enthusiastic group that can adapt quickly
              to the changing IT industry. We strive to offer a blend of
              expertise, skill, and teamwork as a top provider of technological
              solutions—a combination we take great satisfaction in maintaining.
            </p>
            <div className=" font-Montserrat laptop:font-normal laptop:text-2xl 320:hidden tablet:hidden laptop:block mt-[20px]">
              <p>
                Our goal is to retain a unit business attitude, which is crucial
                for offering our clients high-quality services, regardless of
                how big our firm gets. We believe that by maintaining our unit
                business attitude, we can ensure that each client receives
                personalized attention and tailored solutions. This approach has
                helped us build long-term relationships with our clients and
                establish ourselves as a trusted partner in the industry. We
                believe that our success is not only measured by the quality of
                our services but also by the relationships we build with our
                clients. That's why we are committed to providing personalized
                attention and support to each of our clients, ensuring their
                satisfaction and loyalty.
              </p>

              <div
                className="w-full flex flex-col justify-center gap-[40px] text-[#767676]"
                ref={titleRef}
              >
                <div className="">
                  <div className="rounded-full laptop:w-[100px] laptop:border-[5px] tablet:w-[75px] tablet:border-[4px] 320:w-[50px] 320:border-[3px] text-tertiary mt-[40px]"></div>
                  <div className="font-Montserrat laptop:font-ml laptop:text-5xl tablet:text-[clamp(24px,3vw,48px)] 320:text-[clamp(20px,3.5vw,24px)] tablet:font-bold 320:font-bold text-tertiary mt-[6px]">
                    <p>UChatGlobal</p>
                  </div>
                </div>

                <div
                  className=" font-Montserrat laptop:font-normal laptop:text-2xl tablet:text-[clamp(16px,1.6vw,24px)] 320:text-[clamp(16px,1.6vw,18px)] tablet:font-normal 320:font-normal"
                  ref={textRef}
                >
                  <p className="w-full  ">
                    UChatGlobal, the innovative software that makes it easy for
                    users to reach out to more people in just a few clicks, was
                    created by Param Consulting Inc., The software is a solution
                    to the question of business communication. If you require a
                    corporate messaging provider for everything from mass
                    marketing to mission-critical solutions, you've come to the
                    right spot. The software's capacity to offer many platforms
                    as a broadcast medium—including WhatsApp, email, SMS, and
                    eventually fax—makes it adaptable for users to reach out to
                    additional clients. With its user-friendly interface and
                    customizable features, this corporate messaging provider can
                    help businesses streamline their communication processes and
                    improve their overall efficiency
                  </p>
                </div>
              </div>
            </div>

            <p
              onClick={handleReadMore}
              className="laptop:hidden font-Montserrat text-tertiary tablet:text-[18px] 320:text-[clamp(16px,2.9vw,18px)] "
            >
              {isOpen ? "Read Less" : "Read More"}
            </p>
          </div>

          <div
            className={`${
              isOpen ? "block" : "hidden"
            }   font-Montserrat laptop:hidden tablet:text-[clamp(18px,2.8vw,24px)] 320:text-[clamp(16px,2.8vw,18px)] tablet:font-normal 320:font-normal`}
            ref={subSectionRef}
          >
            <p>
              Our goal is to retain a unit business attitude, which is crucial
              for offering our clients high-quality services, regardless of how
              big our firm gets. We believe that by maintaining our unit
              business attitude, we can ensure that each client receives
              personalized attention and tailored solutions. This approach has
              helped us build long-term relationships with our clients and
              establish ourselves as a trusted partner in the industry. We
              believe that our success is not only measured by the quality of
              our services but also by the relationships we build with our
              clients. That's why we are committed to providing personalized
              attention and support to each of our clients, ensuring their
              satisfaction and loyalty.
            </p>
            <br />
            <div className="w-full flex flex-col justify-center gap-[39.73px] text-[#767676]">
              <div>
                <div className="rounded-full laptop:w-[100px] laptop:border-[5px] tablet:w-[75px] tablet:border-[4px] 320:w-[50px] 320:border-[3px] text-tertiary"></div>
                <div className="font-Montserrat laptop:font-ml laptop:text-5xl tablet:text-[clamp(24px,3vw,48px)] 320:text-[clamp(20px,3.5vw,24px)] tablet:font-bold 320:font-bold text-tertiary">
                  <p>UChatGlobal</p>
                </div>
              </div>

              <div className=" font-Montserrat laptop:font-normal laptop:text-2xl tablet:text-[clamp(18px,2.8vw,24px)] 320:text-[clamp(16px,2.8vw,18px)] tablet:font-normal 320:font-normal">
                <p className="w-full  ">
                  UChatGlobal, the innovative software that makes it easy for
                  users to reach out to more people in just a few clicks, was
                  created by Param Consulting Inc., The software is a solution
                  to the question of business communication. If you require a
                  corporate messaging provider for everything from mass
                  marketing to mission-critical solutions, you've come to the
                  right spot. The software's capacity to offer many platforms as
                  a broadcast medium—including WhatsApp, email, SMS, and
                  eventually fax—makes it adaptable for users to reach out to
                  additional clients. With its user-friendly interface and
                  customizable features, this corporate messaging provider can
                  help businesses streamline their communication processes and
                  improve their overall efficiency
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutUs;
