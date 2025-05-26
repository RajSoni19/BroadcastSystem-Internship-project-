import React from "react";
import { useState } from "react";
import Logo from "../../assets/icons/logo.svg";
import { Link } from "react-router-dom";
import longbluearrow from "../../assets/icons/longBlueArrow.svg";
import button1 from "../../assets/icons/button1.svg";
import button2 from "../../assets/icons/button2.svg";
import button3 from "../../assets/icons/button3.svg";
import whatsapp from "../../assets/icons/whatsapp.svg";
import email from "../../assets/icons/email.svg";
import sms from "../../assets/icons/sms.svg";
import fax from "../../assets/icons/fax.svg";
import hemburge from "../../assets/icons/hemburge.svg";
import Sidebar from "./Sidebar";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggleOpen = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* ----------------- main section -------------------- */}
      <div className="relative flex w-full justify-center items-center py-[15px] shadow-[0px_20px_50px_0px_rgba(19,23,61,0.08)] sticky top-0 bg-white">
        <div className="1400:w-[calc(100%-246px)] 1200:w-[calc(100%-160px)] 1100:w-[calc(100%-125px)] 700:w-[calc(100%-64px)] 320:w-[calc(100%-32px)] flex justify-between items-center">
          {/* ----------------- logo section -------------------- */}
          <div className="flex items-center gap-[20px] ">
            <img
              src={hemburge}
              className="laptop:hidden 320:block cursor-pointer "
              onClick={handleToggleOpen}
            />
            <Link>
              <img src={Logo} alt="" className=" laptop:block 320:hidden " />
            </Link>
          </div>
          {/* ----------------- page navigation----------------- */}
          <div className="flex justify-between items-center 1500:gap-[166px] 1250:gap-[100px] 1100:gap-[45px] laptop:gap-[40px] ">
            <div className="laptop:block 320:hidden ">

          <div className="flex 1500:gap-[50px] 1250:gap-[40px] 1100:gap-[30px] laptop:gap-[25px]">
            <div className="relative group inline-block cursor-pointer">
              <span className="group-hover:text-blue-500 text-[clamp(16px,2vw,20px)] font-500">About Us</span>
              <span className="absolute left-0 -bottom-1 h-[2px] bg-blue-500 duration-300 group-hover:w-full"></span>
            </div>
 
            <div className="relative group inline-block cursor-pointer">
              <span className="group-hover:text-blue-500 text-[20px]">Platform</span>
              <span className="absolute left-0 -bottom-1 h-[2px] bg-blue-500 duration-300 group-hover:w-full"></span>
            </div>
            

            <div className="relative group inline-block cursor-pointer">
              <span className="group-hover:text-blue-500 transition-colors duration-300 text-[20px]">
                Pricing
              </span>
              <span className="absolute left-0 -bottom-1 h-[2px] bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
            </div>

            <div className="relative group inline-block cursor-pointer">
              <span className="group-hover:text-blue-500 text-[20px]">Help Portal</span>
              <span className="absolute left-0 -bottom-1 h-[2px] bg-blue-500 duration-300 group-hover:w-full"></span>
            </div>

            <div className="relative group inline-block cursor-pointer">
              <span className="group-hover:text-blue-500 text-[20px]">Contact Us</span>
              <span className="absolute left-0 -bottom-1 h-[2px] bg-blue-500 duration-300 group-hover:w-full"></span>
            </div>
          </div>
            </div>
          {/* ----------------- buttons ----------------- */}
          <div className="flex gap-[20px]">
            <button className="border-tertiary border rounded-[5px] text-tertiary py-[13px] px-[40px] decoration-blue-600 font-semibold cursor-pointer">
              Sign In
            </button>
            <button className="border-tertiary border rounded-[5px] text-white bg-tertiary font-semibold py-[13px] px-[40px] cursor-pointer">
              Sign Up
            </button>
          </div>

          </div>
        </div>
      </div>

      <div className="absolute top-0">
        {isOpen && <Sidebar close={handleToggleOpen} />}
      </div>
    </>
  );
};

export default Header;
