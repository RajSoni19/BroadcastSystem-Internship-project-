import React from "react";
import smallarr from "../../assets/icons/rightarr.svg";
import greatarr from "../../assets/icons/leftarr.svg";
const Pagination = () => {
  return (
    <>
      <div className="flex justify-end items-center text-base text-graypagination font-Monteserrat">
        <div className="flex items-center gap-8">
          <img src={greatarr} className="w-4 h-4 cursor-pointer" />
          <button className="w-6 h-6 rounded bg-tertiary text-white">1</button>
          <button className="w-6 h-6 rounded hover:bg-gray-200 text-primary">
            2
          </button>
          <button className="w-6 h-6 rounded hover:bg-gray-200 text-primary">
            3
          </button>
          <span>...</span>
          <button className="w-6 h-6 rounded hover:bg-gray-200 text-primary">
            5
          </button>
          <img src={smallarr} className="w-4 h-4 cursor-pointer" />
        </div>
      </div>
    </>
  );
};

export default Pagination;
