// ---------------------------------------------------------------- AuthLayout.jsx ----------------------------------------------------------------
import { Outlet } from "react-router-dom";
import Logo from "../assets/icons/Logo.png";
import AuthImage from "../assets/icons/authImage.svg";
import FacebookIcon from "../assets/icons/facebook.svg";
import InstaIcon from "../assets/icons/instagram.svg";

const AuthLayout = ({ children }) => (
  <div className="h-screen  justify-center flex items-center bg-gray-100 mobile:flex-col laptop:flex-row laptop:w-full">
    <div className="bg-[#ffffff] mobile:w-full mobile:h-[80%] mobile:pt-15 550:pt-45 laptop:pt-0 laptop:w-[40%] laptop:h-[100%] flex laptop:flex-col mobile:flex-row mobile:justify-between laptop:justify-between laptop:items-center">
      <div className="flex justify-center items-center h-auto max-w-[17%] max-h-[15%]">
        <img
          src={Logo}
          className="mobile:w-[75px] mobile:h-[70px] laptop:w-[100%] flex justify-center mobile:mt-10 tablet:mt-15"
        />
      </div>
      <img src={AuthImage} className="mobile:w-[50%] laptop:w-[75%] laptop:h-auto" />
      <div className="flex justify-center items-center h-auto max-w-[17%] max-h-[15%] mt-8 ">
        <div className="flex flex-col justify-start px-2 mobile:-ml-8 550:-ml-10 laptop:ml-0">
          <p className="text-[#767676] text-[clamp(14px,1.9vw,20px)] font-[600] font-Montserrat laptop:flex laptop:justify-center whitespace-nowrap">
            Contact Us
          </p>
          <div className="flex items-center justify-center gap-[16px] py-[16px]">
            <img src={InstaIcon} className="mobile:w-[20px]  mobile:h-[20px] laptop:w-[32px] laptop:h-[32px]"/>
            <img src={FacebookIcon} className="mobile:w-[20px] mobile:h-[20px] laptop:w-[32px] laptop:h-[32px]"/>
          </div>
        </div>
      </div>
    </div>
    <div className="mobile:w-full laptop:w-[60%] p-6 h-full bg-[linear-gradient(180deg,_#00D3B0_-32.22%,_#2464E4_83.33%)] flex justify-center">
      <div className="w-[100%] flex justify-center">
        <div className="w-[90%] flex flex-col items-center">
          <p className="text-[#FFFFFF] text-[clamp(24px,4vw,50px)] font-Montserrat font-[700]">
            UCHATGLOBAL
          </p>
          <Outlet />
        </div>
      </div>
    </div>
  </div>
);

export default AuthLayout;
