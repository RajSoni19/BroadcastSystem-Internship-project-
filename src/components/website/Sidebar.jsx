import React from "react";
import bgsidebar from "../../assets/images/bgsidebar.svg";
import Logo from "../../assets/icons/logo.svg";
import { Link } from "react-router-dom";
import cross from "../../assets/icons/cross.svg";
import Arrowg from "../../assets/icons/Arrowg.svg";
const Sidebar = ({close}) => {
  return (
    <div className="flex items-center flex-col bg-white w-[300px] bg-[url(/src/assets/images/bgsidebar.svg)] bg-no-repeat bg-cover h-screen gap-[50px] w-[556px]">
      <div className=" ">
      <img
        src={Logo}
        alt="logo"
        className="flex "
      />
      <div className="absolute top-[20px] right-[20px] cursor-pointer" onClick={close}>
        <img src={cross} />
      </div>
      </div>


      <div className=" font-Montserrat font-medium text-xl text-black flex flex-col gap-[40px] w-[calc(100%-56px)]">
        <Link className="relative group inline-block cursor-pointer">
          <span className="group-hover:text-blue-500 transition-colors duration-300">
            About Us
          </span>
        </Link>

        <Link className="relative group inline-block cursor-pointer">
          <span className="group-hover:text-blue-500 transition-colors duration-300">
            Platfrom
            <img
              src={Arrowg}
              alt="arrow"
              className="absolute top-1.5 right-0 w-4 h-4 " />
          </span>
        </Link>
        <Link className="relative group inline-block cursor-pointer">
          <span className="group-hover:text-blue-500 transition-colors duration-300">
            Pricing
          </span>
        </Link>

        <Link className="relative group inline-block cursor-pointer">
          <span className="group-hover:text-blue-500 transition-colors duration-300">
            Help Portal
            <img
              src={Arrowg}
              alt="arrow"
              className="absolute top-1.5 right-0 w-4 h-4 " />
          </span>
        </Link>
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
