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


const Header = () => {
  return (
    <>
      {/* ----------------- main section -------------------- */}
      <div className="flex w-full justify-center  py-[15px] shadow-[0px_20px_50px_0px_rgba(19,23,61,0.08)] sticky top-0 bg-white">
        <div className="w-[calc(100%-240px)] flex justify-between items-center">
          {/* ----------------- logo section -------------------- */}
          <div>
            <Link>
              <img src={Logo} alt="" className="" />
            </Link>
          </div>
          {/* ----------------- page navigation----------------- */}
          <div className="flex gap-[50px] font-Montserrat font-medium text-xl text-black">
                  <Link className="relative group inline-block cursor-pointer">
                    <span className="group-hover:text-blue-500 transition-colors duration-300">
                      About Us
                    </span>
                    <span className="absolute left-0 -bottom-1 h-[2px] bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                  </Link>
            
             <div className="relative">

             <Link className="relative group inline-block cursor-pointer">
                    <span className="group-hover:text-blue-500 transition-colors duration-300">
                      Platfrom
                    </span>
                    <span className="absolute left-0 -bottom-1 h-[2px] bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                  </Link>

              <div className="hidden absolute w-[1100px] bg-white flex justify-center shadow-[0px_20px_50px_0px_rgba(23,15,73,0.05)] border-[1px] rounded-[22px] border-white">
                <div className="w-[calc(100%-80px)]  flex bg-white">
                  <div className="flex justify-center">
                    <div className="flex flex-col gap-[40px] py-[40px]">
{/* -------------------------------------------------------whatsapp-------------------------------------- */}
                    <div className="flex items-center cursor-pointer group">
                      <img src={whatsapp} />
                      <div className="flex flex-col ">
                        <div className="flex gap-[12px] items-center">
                          <p className="text-[rgba(36,100,228,1)]">
                            WhatsApp
                          </p>
                          <div>
                            <span className="transition-transform duration-750 group- hover:translate-x-4 ">
                              <img src={longbluearrow} className=""></img>
                            </span>
                          </div>
                        </div>
                        <div className=" ">       
                          <p className="text-[rgba(111,108,144,1)] whight-[400] ">         
                            Experience live chatting worldwide with the most popular chat App.
                          </p>
                        </div>
                      </div>
                    </div>
                    {/* ---------------------------------email-------------------------------------- */}
                    <div className="flex items-center cursor-pointer group">
                      <img src={email} />
                      <div className="flex flex-col ">
                        <div className="flex gap-[12px] items-center">
                          <p className="text-[rgba(36,100,228,1)]">
                            Email
                          </p>
                          <div>
                            <span className="transition-transform duration-750 group- hover:translate-x-4 ">
                              <img src={longbluearrow} className=""></img>
                            </span>
                          </div>
                        </div>
                        <div className=" ">       
                          <p className="text-[rgba(111,108,144,1)] whight-[400] ">         
                            Deliver professional-quality emails for your business.
                          </p>
                        </div>
                      </div>
                    </div>
                    </div>
                    {/* --------------------------------------sms-------------------------------------- */}
                    <div className="flex flex-col gap-[40px] py-[40px]">
                    <div className="flex items-center cursor-pointer group">
                      <img src={sms} />
                      <div className="flex flex-col ">
                        <div className="flex gap-[12px] items-center">
                          <p className="text-[rgba(36,100,228,1)]">
                            SMS
                          </p>
                          <div>
                            <span className="transition-transform duration-750 group- hover:translate-x-4 ">
                              <img src={longbluearrow} className=""></img>
                            </span>
                          </div>
                        </div>
                        <div className=" ">       
                          <p className="text-[rgba(111,108,144,1)] whight-[400] ">         
                            Direct an instant text message to everyone with just a click.
                          </p>
                        </div>
                      </div>
                    </div>
                    {/* -----------------------------------------fax-------------------------------------- */} 
                    <div className="flex items-center cursor-pointer group">
                      <img src={fax} />
                      <div className="flex flex-col ">
                        <div className="flex gap-[12px] items-center">
                          <p className="text-[rgba(36,100,228,1)]">
                            Fax
                          </p>
                          <div>
                            <span className="transition-transform duration-750 group- hover:translate-x-4 ">
                              <img src={longbluearrow} className=""></img>
                            </span>
                          </div>
                        </div>
                        <div className=" ">       
                          <p className="text-[rgba(111,108,144,1)] whight-[400] ">         
                            Send your important documents or images safely.
                          </p>
                        </div>
                      </div>
                    </div>
                    </div>
                    
{/* -------------------------------------------------------- */}
                  </div>
                </div>
              </div>
            </div>
            
            <Link className="relative group inline-block cursor-pointer">
                    <span className="group-hover:text-blue-500 transition-colors duration-300">
                      Pricing
                    </span>
                    <span className="absolute left-0 -bottom-1 h-[2px] bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                  </Link>

            <div className="relative">

              <Link className="relative group inline-block cursor-pointer">
                    <span className="group-hover:text-blue-500 transition-colors duration-300">
                      Help Portal
                    </span>
                    <span className="absolute left-0 -bottom-1 h-[2px] bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                  </Link>

              <div className="hidden absolute w-[783px] bg-white flex justify-center shadow-[0px_20px_50px_0px_rgba(23,15,73,0.05)] border-[1px] rounded-[22px] border-white rounded-">
                <div className="w-[calc(100%-80px)] flex bg-white justify-center">
                  <div>
{/* -------------------------------------------------------button1-------------------------------------- */}
                    <div className="flex items-center cursor-pointer group">
                      <img src={button1} />
                      <div className="flex flex-col ">
                        <div className="flex gap-[12px] items-center">
                          <p className="text-[rgba(36,100,228,1)]">
                            Getting Started
                          </p>
                          <div>
                            <span className="inline-block transform transition-transform duration-400 group-hover:translate-x-6 ">
                              <img src={longbluearrow} className=""></img>
                            </span>
                          </div>
                        </div>
                        <div className=" ">       
                          <p className="text-[rgba(111,108,144,1)] whight-[400] ">         
                            Setup in few easy steps.
                          </p>
                        </div>
                      </div>
                    </div>
                    {/* --------------------------------button2--------------------------------------  */}
                     <div className="flex items-center cursor-pointer group">
                      <img src={button2} />
                      <div className="flex flex-col ">
                        <div className="flex gap-[12px] items-center">
                          <p className="text-[rgba(36,100,228,1)]">
                            Get in touch with an Advisor
                          </p>
                          <div>
                            <span className="inline-block transform transition-transform duration-400 group-hover:translate-x-6 ">
                              <img src={longbluearrow} className=""></img>
                            </span>
                          </div>
                        </div>
                        <div className=" ">       
                          <p className="text-[rgba(111,108,144,1)] whight-[400] ">         
                           Having any problems? Email us your query, and we will get back to you soon.
                          </p>
                        </div>
                      </div>
                    </div>
{/* ----------------------------------------------------button3--------------------------------------------- */}
                     <div className="flex items-center cursor-pointer group">
                      <img src={button3} />
                      <div className="flex flex-col ">
                        <div className="flex gap-[12px] items-center">
                          <p className="text-[rgba(36,100,228,1)]">
                            Frequently Asked Questions
                          </p>
                          <div>
                            <span className="inline-block transform transition-transform duration-400 group-hover:translate-x-6 ">
                              <img src={longbluearrow} className=""></img>
                            </span>
                          </div>
                        </div>
                        <div className=" ">       
                          <p className="text-[rgba(111,108,144,1)] whight-[400] ">         
                            Here are some common questions about UChatGlobal.
                          </p>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </div>

            <Link className="relative group inline-block cursor-pointer">
                    <span className="group-hover:text-blue-500 transition-colors duration-300">
                      Contact Us
                    </span>
                    <span className="absolute left-0 -bottom-1 h-[2px] bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                  </Link>
            {/* ------------------------------------------effects------------------------------- */}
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
    </>
  );
};

export default Header;
