import React from "react";
import LeftarrowBackButton from "../../assets/icons/LeftarrowBackButton.svg";

const TitleWithBackButton = ({ title }) => {
  return (
    <>
      <div className="w-full mobile:px-4 laptop:px-5 tablet:px-8">
        <ul className="flex justify-between font-Montserrat font-medium items-center">
          <li className="text-[clamp(18px,2.61vw,24px)]">{title}</li>
          <li>
            <button className="text-[clamp(18px,2.61vw,24px)] flex items-center mobile:gap-1 tablet:gap-2 cursor-pointer">
              <img
                src={LeftarrowBackButton}
                className="w-3 h-3 object-contain"
                alt="Back"
              />
              Back
            </button>
          </li>
        </ul>
      </div>
    </>
  );
};

export default TitleWithBackButton;
