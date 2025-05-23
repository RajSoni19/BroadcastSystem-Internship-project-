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
      <div className="relative w-full flex items-center justify-center pb-[66px] pt-[97px]">
        {/* <div className='w-full'> */}
        <img src={Icon} alt="" className="absolute right-0  top-0 flex 700: " />
        {/* </div> */}
        <div className="w-[calc(100%-240px)] flex flex-col gap-40px">
          <div className="flex flex-col gap-[32px]">
            <div className="laptop: flex items-center justify-center">
              <img className="h-[125px] w-[120px] " src={Logo} alt="logo" />
            </div>

            <div className="flex justify-between gap-[89px] display:block flex-wrap 1320:gap-[32px]">
              <div className="w-[25%] flex display:block flex-col flex-wrap gap-[32px] 1320:w-[100%] items-center justify-center">
                <div className="flex flex-col gap-[8px] 1320: items-center justify-center w-[100%] ">
                  <p className="font-medium text-2xl font-Montserrat leading-[40px] tracking-[1px]" >
                    Empowering Your Future with Innovative IT Solutions
                  </p>

                  <p className="font-normal text-lg font-Montserrat leading-[30px] tracking-[1px]">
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
              <div className="w-[70%] flex gap-[100px] 1320:[80px] font-Montserrat">
                <div className="flex flex-col gap-[32px] font-normal text-xl">
                  <p className="font-ml text-3xl font-Montserrat">Platform</p>
                  <p className="">SMS</p>
                  <p className="">Email</p>
                  <p className="">Fax</p>
                  <p className="">Whatsapp</p>
                </div>
                <div className="flex flex-col gap-[32px] font-Montserrat font-normal text-xl">
                  <p className="font-ml text-3xl font-Montserrat">
                    Information
                  </p>
                  <p>About Us</p>
                  <p>Pricing</p>
                  <p>Getting Started</p>
                </div>
                <div className="flex flex-col gap-[32px] font-Montserrat font-normal text-xl">
                  <p className="font-ml text-3xl">Help</p>
                  <p>FAQ</p>
                  <p>Talk To Advisor</p>
                </div>
                <div className="flex flex-col gap-[32px] font-Montserrat">
                  <p className="font-ml text-3xl">Contact</p>
                  <p className="font-normal text-xl">
                    200 Middlesex Turnpike #110, Iselin, NJ 08830, United States
                  </p>
                  <div className="flex items-center gap-[16px]">
                    <img src={CallLogo} alt="calllogo" />
                    <p>+1 732-404-0466 </p>
                  </div>
                  <div className="flex items-center gap-[16px]">
                    <img src={EmailLogo} alt="email" />
                    <p> info@pcsionweb.com </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <hr className="color-litegray" />
          <div className="flex justify-between">
            <div className="flex flex-row gap-[8px]">
              <img src={CopyRight} alt="copyright" />
              <p className="font-normal text-lg font-Montserrat">
                {" "}
                2023 Param Group of Companies
              </p>
            </div>
            <div className="flex flex-row gap-[24px] font-weight:400 text-lg">
              <p className="font-normal text-lg font-Montserrat">
                Terms And Conditions
              </p>
              <img src={Dot1} alt="" />
              <p className="font-normal text-lg font-Montserrat">
                Privacy Policy
              </p>
              <img src={Dot1} alt="" />
              <p className="font-normal text-lg underline font-Montserrat">
                Images by storyset on Freepik
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
