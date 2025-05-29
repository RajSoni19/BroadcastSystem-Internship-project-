import React, { useState } from "react";
import bgsidebar from "../../assets/images/bgsidebar.svg";
import Logo from "../../assets/icons/logo.svg";
import { Link } from "react-router-dom";
import cross from "../../assets/icons/cross.svg";
import Arrowg from "../../assets/icons/Arrowg.svg";
const Sidebar = ({ close }) => {
  const [openMenus, setOpenMenus] = useState(false);
  
  const toggleMenu = (menuId) => {
    setOpenMenus((prev) => ({
      ...prev,
      [menuId]: !prev[menuId],
    }));
  };

  return (
    <div className="flex items-center flex-col bg-white w-[320px] bg-[url(/src/assets/images/bgsidebar.svg)] bg-no-repeat bg-cover h-screen gap-[50px] w-[556px] z-50">
      <div className="pt-[40pxq]">
        <img src={Logo} alt="logo" className="flex " />
        <div
          className="absolute top-[20px] right-[20px]  cursor-pointer"
          onClick={close}
        >
          <img src={cross} />
        </div>
      </div>

      <div className=" font-Montserrat font-medium text-xl text-black flex flex-col gap-[40px] w-[calc(100%-56px)]">
        <Link className="relative group inline-block cursor-pointer">
          <span className="group-hover:text-blue-500 transition-colors duration-300">
            About Us
          </span>
        </Link>

        <div className="relative group cursor-pointer flex flex-col " onClick={() => toggleMenu('platform')}>
            <div className="" >
              <span
                className="group-hover:text-blue-500 transition-colors duration-300 "
                onClick={() => toggleMenu('platform')}
              >
                <p className=""onClick={() => toggleMenu('platform')}>Platform</p>
                <img
                  src={Arrowg}
                  alt="arrow"
                  onClick={() => toggleMenu('platform')}
                  className={`absolute top-1.5 right-0 w-4 h-4 transition-transform duration-500 ${
               openMenus.platform ? "rotate-90" : "" 
              }`} 
                  
                />
              </span>
              
            </div>
            
            <div 
            className={`overflow-hidden transition-all duration-500 ease-in-out ${
           openMenus.platform ? "max-h-[500px]" : "max-h-0"
             }`}>

            <div className="flex flex-col gap-[40px] mt-[40px]">
              <p className="group-hover:text-blue-500 transition-colors duration-300">
                Getting Started
              </p>
              <p className="group-hover:text-blue-500 transition-colors duration-300">
                Get in touch with an advisor
              </p>
              <p className="group-hover:text-blue-500 transition-colors duration-300">
                Frequently Ask Question
              </p>
              </div>
            </div>
            
          </div>
        
        <Link className="relative group inline-block cursor-pointer">
          <span className="group-hover:text-blue-500 transition-colors duration-300">
            Pricing
          </span>
        </Link>

        
          <div className="relative group cursor-pointer flex flex-col " onClick={() => toggleMenu('helpPortal')}>
            <div>
              <span
                className="group-hover:text-blue-500 transition-colors duration-300 "
                onClick={() => toggleMenu('helpPortal')}
              >
                <p className=""onClick={() => toggleMenu('helpPortal')}>Help Portal</p>
                <img
                  src={Arrowg}
                  alt="arrow"
                  onClick={() => toggleMenu('helpPortal')}
                  className={`absolute top-1.5 right-0 w-4 h-4 transition-transform duration-500 ${
               openMenus.helpPortal ? "rotate-90" : ""
              }`} 
                  
                />
              </span>
            </div>
            
            <div 
            className={`overflow-hidden transition-all duration-500 ease-in-out ${
           openMenus.helpPortal ? "max-h-[500px]" : "max-h-0"
             }`}>

            <div className="flex flex-col gap-[40px] mt-[40px]">
              <p className="group-hover:text-blue-500 transition-colors duration-300">
                Getting Started
              </p>
              <p className="group-hover:text-blue-500 transition-colors duration-300">
                Get in touch with an advisor
              </p>
              <p className="group-hover:text-blue-500 transition-colors duration-300">
                Frequently Ask Question
              </p>
              </div>
            </div>
            
          </div>
        
        <Link className="relative group inline-block cursor-pointer">
          <span className="group-hover:text-blue-500 transition-colors duration-300">
            Contact Us
          </span>
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;
