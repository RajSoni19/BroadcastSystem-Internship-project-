import React from "react";

export const HomePageCards = ({ imageSrc, title, description }) => {
  return (
    <>
      <ul className="gap-6 mb-6">
        <li className="w-65  bg-white rounded-[10px] border-cardborder border-1">
          <div>
            <div>
              <img src={imageSrc} alt={title} />
            </div>
            <div className="font-Montserrat px-4 py-6">
              <p className="text-lg font-medium">{title}</p>
              <p className="text-base text-graydot">{description}</p>
            </div>
          </div>
        </li>
      </ul>
    </>
  );
};

export default HomePageCards;
