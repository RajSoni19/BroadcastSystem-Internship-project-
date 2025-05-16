import React from "react";
import Logo from "../../assets/icons/logo.svg";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <>
      {/* ----------------- main section -------------------- */}
      <div className="flex w-full justify-center  py-[15px] shadow-[0px_20px_50px_0px_rgba(19,23,61,0.08)]">
        <div className="w-[calc(100%-240px)] flex justify-between items-center">
          {/* ----------------- logo section -------------------- */}
          <div>
            <Link>
              <img src={Logo} alt="" className="" />
            </Link>
          </div>
          {/* ----------------- page navigation----------------- */}
          <div className="flex gap-[50px] font-Montserrat font-medium text-xl text-black">
            <Link >About Us</Link>
            <Link >Platform</Link>
            <Link >Pricing</Link>
            <Link >Help Portal</Link>
            <Link >Contact Us</Link>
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
