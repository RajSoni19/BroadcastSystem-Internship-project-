//---------------------------------------ALL IMPORTS---------------------------------------------
import React from "react";
import playicon from "../../../assets/icons/playicon.svg";

export const HomePageCards = ({ imageSrc, title, description }) => {
  return (
    <>
      {/*-------------------------------------------------Main Container---------------------------------------*/}
      <ul className="gap-6 mb-6">
        <li className="w-70  bg-white rounded-[10px] border-cardborder border-1">
          <div className="w-full flex justify-center relative">
            {/*-------------------------------------------------Card image---------------------------------------*/}
            <img src={imageSrc} alt={title} />
            <div className="absolute top-[40%] cursor-pointer">
              {/*----------------------------------------------PLay icon---------------------------------------*/}
              <img src={playicon}></img>
            </div>
          </div>
          <div className="font-Montserrat px-4 py-6">
            {/*------------------------------------------------Card title---------------------------------------*/}
            <p className="text-[clamp(16px,2.5vw,18px)] font-medium">{title}</p>
            {/*------------------------------------------------Description---------------------------------------*/}
            <p className="text-sm font-normal text-graydot">{description}</p>
          </div>
        </li>
      </ul>
    </>
  );
};

export default HomePageCards;
