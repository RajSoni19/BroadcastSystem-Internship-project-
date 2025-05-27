import React from "react";
import Icon from "../assets/icons/footerBg.svg";
import Logo from "../assets/icons/Logo.svg";
import FaceBook from "../assets/icons/facebook.svg";
import Instagram from "../assets/icons/instagram.svg";
import CallLogo from "../assets/icons/callIcon.svg";
import EmailLogo from "../assets/icons/FooterMailicon.svg";
import Dot1 from "../assets/icons/Ellipse.svg";
import CopyRight from "../assets/icons/CopyRightIcon.svg";

const Footer = () => {
  return (
    <>
      <div className="relative w-full flex items-center justify-center pb-[66px] laptop:pt-[97px]">
        {/* <div className='w-full'> */}
        <img src={Icon} alt="" className="absolute right-0  top-0 flex " />
        {/* </div> */}
        <div className="1500:w-[calc(100%-240px)] laptop:w-[calc(100%-120px)] flex flex-col gap-40px">
          <div className="1150:hidden 320:flex 320:flex-col 320:gap-[24px] ">
            <div className="w-full flex items-center justify-center">
              <img className="w-[96px] h-[100px] " src={Logo} alt="logo" />
            </div>
            <div className="flex-col flex items-center gap-[24px]">
              <p className="flex items-center text-2xl font-medium font-Montserrat">
                Empowering Your Future with Innovative IT Solutions
              </p>
              <p className="w-[50%] flex items-center text-center text-xl font-normal font-Montserrat">
                Uchat Global -Connecting You with Your Audience. Broadcast Your
                Messages, Engage with Clients, and Expand Your Impact
                effortlessly. Your platform for seamless communication and
                connection.
              </p>
              <div className="flex items-center gap-[24px]">
                <img src={FaceBook} alt="facebook" />
                <img src={Instagram} alt="instagram" />
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-[32px]">
            <div>
              <img
                className="320:hidden 1150:h-[125px] 1150:w-[120px] 1150:flex"
                src={Logo}
                alt="logo"
              />
            </div>

            <div className="320:w-full flex justify-between 1500:gap-[89px] 1150:gap-[60px]">
              <div className="320:hidden laptop:w-[25%] 1150:flex 1150:flex-col 1150:gap-[32px]">
                <div className="flex flex-col gap-[8px]">
                  <p className="font-medium 1500:text-2xl 320:text-[clamp(20px,1.6vw,24px)] font-Montserrat leading-[40px] tracking-[1px]">
                    Empowering Your Future with Innovative IT Solutions
                  </p>

                  <p className="font-normal 1500:text-lg 320:text-[clamp(16px,1.6vw,18px)] font-Montserrat leading-[30px] tracking-[1px]">
                    Uchat Global -Connecting You with Your Audience. Broadcast
                    Your Messages, Engage with Clients, and Expand Your Impact
                    effortlessly. Your platform for seamless communication and
                    connection.{" "}
                  </p>
                </div>
                <div className="flex items-center gap-[24px]">
                  <img src={FaceBook} alt="facebook" />
                  <img src={Instagram} alt="instagram" />
                </div>
              </div>
              <div className="laptop:w-[100%] 320:w-[calc(100%-64px)] flex 320:gap-[100px] 1200:gap-[70px] laptop:gap-[50px] 1500:gap-[100px] font-Montserrat 320:gap[32px]">
                <div className="flex flex-col gap-[32px] font-normal 1500:text-xl 320:text-[clamp(16px,1.6vw,20px)] ">
                  <p className="font-ml 1500:text-3xl font-Montserrat 320:text-[clamp(20px,2vw,30px)]">
                    Platform
                  </p>
                  <p className="">SMS</p>
                  <p className="">Email</p>
                  <p className="">Fax</p>
                  <p className="">Whatsapp</p>
                </div>
                <div className="flex flex-col gap-[32px] font-Montserrat font-normal 1500:text-xl 320:text-[clamp(16px,1.6vw,20px)]">
                  <p className="font-ml 1500:text-3xl 320:text-[clamp(20px,2vw,30px)] font-Montserrat">
                    Information
                  </p>
                  <p>About Us</p>
                  <p>Pricing</p>
                  <p>Getting Started</p>
                </div>
                <div className="flex flex-col gap-[32px] font-Montserrat font-normal 1500:text-xl 320:text-[clamp(16px,1.6vw,20px)]">
                  <p className="font-ml 1500:text-3xl 320:text-[clamp(20px,2vw,30px)]">
                    Help
                  </p>
                  <p>FAQ</p>
                  <p>Talk To Advisor</p>
                </div>
                <div className="flex flex-col gap-[32px] font-Montserrat font-normal 320:text-[clamp(16px,1.6vw,20px)]">
                  <p className="font-ml 1500:text-3xl 320:text-[clamp(20px,2vw,30px)]">
                    Contact
                  </p>
                  <p className="font-normal 1500:text-xl)]">
                    200 Middlesex Turnpike #110, Iselin, NJ 08830, United States
                  </p>
                  <div className="flex items-center gap-[16px]">
                    <img src={CallLogo} alt="calllogo" />
                    <p>+1 732-404-0466 </p>
                  </div>
                  <div className="flex items-center gap-[16px]">
                    <img src={EmailLogo} alt="email" />
                    <p> info@pcsionweb. com </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <hr className="color-litegray" />
          <div className="flex justify-between 320:items-center 320:flex ">
            <div className="1500:flex 1500:flex-row 1500:gap-[8px] 320:hidden ">
              <img src={CopyRight} alt="copyright" />
              <p className="font-normal 1500:text-lg font-Montserrat 320:text-[clamp(14px,1.5vw,18px)]">
                2023 Param Group of Companies
              </p>
            </div>
            <div className="320:flex 320:flex-row 1500:flex 1500:flex-row 1500:justify-center 1500:items-center gap-[24px] font-weight:400 text-lg">
              <p className="font-normal 1500:text-lg font-Montserrat 320:text-[clamp(14px,1.5vw,18px)]">
                Terms And Conditions
              </p>
              <img src={Dot1} alt="" />
              <p className="font-normal 1500:text-lg font-Montserrat 320:text-[clamp(14px,1.5vw,18px)]">
                Privacy Policy
              </p>
              <img src={Dot1} alt="" />
              <p className="font-normal text-lg underline font-Montserrat 320:text-[clamp(14px,1.5vw,18px)]">
                Images by storyset on Freepik
              </p>
              <div className="320:flex 320:flex-row 320:gap-[8px] 1500:hidden ">
                <img src={CopyRight} alt="copyright" />
                <p className="font-normal 1500:text-lg font-Montserrat 320:text-[clamp(14px,1.5vw,18px)]">
                  2023 Param Group of Companies
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
