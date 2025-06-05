import React, { useState } from "react";
import Card from "./Card";
import CardGrid from "./CardGrid";
import Pagination from "../../common/Pagination";
import add from "../../../assets/icons/add.svg";
import AddEmailTempletesPopup from "../popupbuttons/AddEmailTemplatesPopup";
import AddCategoryPop from "../popupbuttons/AddCategoryPopup";
import EmailTemplatesDropdown from "./EmailTemplatesDropdown";

const TemplatesEmail = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  return (
    <>
      {showPopup && <AddCategoryPop onClose={() => setShowPopup(false)} />}
      {isModalOpen && (
        <AddEmailTempletesPopup onClose={() => setIsModalOpen(false)} />
      )}
      <div className="h-full w-full font-Montserrat">
        {/* -------------------------------Main Header-------------------------------- */}
        <div className="pt-10 pb-4 font-medium text-[clamp(20px,2.1vw,24px)] mobile:pl-8 laptop:pl-0">
          Templates
        </div>
        <div className="bg-white  mobile:h-[calc(100%-15vh)] tablet:h-[calc(100%-16vh)] w-full pt-1 desktop:rounded-lg overflow-scroll drop-shadow-[0_30px_50px_rgba(19,23,61,0.08)]">
          <div className="flex flex-col gap-5">
            <div className="w-full flex px-6 space-x-18 1585:flex-row mobile:flex-col">
              <div className="flex gap-5 w-full h-full items-center pb-4 font-normal text-base font-Montserrat text-black mobile:flex-col 550:flex-row">
                {/* ----------------------------------------Droup down-1----------------------------------------- */}
                <EmailTemplatesDropdown
                  label="Templatesets"
                  options={["Email Template", "B", "C", "D"]}
                />

                {/* ------------------------------------------------droup down-2---------------------------------------- */}
                <EmailTemplatesDropdown
                  label="Categories"
                  options={["All", "B", "C", "D"]}
                />
              </div>
              {/* ------------------------------------------------Two Buttons------------------------------------------------ */}
              <div className="gap-5 h-full flex justify-end 550:ml-5 1585:mt-6 mobile:flex-col 550:flex-row 550:justify-end 550:py-0 mobile:py-5">
                <button
                  className="flex items-center justify-center gap-3 bg-tertiary h-10 px-6 py-6 text-white font-bold text-lg rounded 1585:w-60"
                  onClick={() => setShowPopup(true)}
                >
                  <img src={add} alt="Add" className="h-5 w-5 -mt-1" />
                  <span>Add Category</span>
                </button>

                <button
                  className="flex items-center justify-center gap-3 bg-tertiary px-6 h-10 py-6 text-white font-bold text-lg rounded 1585:w-60"
                  onClick={() => setIsModalOpen(true)}
                >
                  <img src={add} alt="Add" className="h-5 w-5 -mt-1" />
                  <span>Add Template</span>
                </button>
              </div>
            </div>

            <div className="px-[24px] flex flex-col gap-10 pb-3">
              {/* -----------------------------------------------Cards-------------------------------------------------------- */}
              <CardGrid />
              {/* -----------------------------------------------Footer------------------------------------------------------- */}
             <div className="pb-8"> <Pagination/></div>
             
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TemplatesEmail;

// {showPopup && <AddCategoryPop onClose={() => setShowPopup(false)} />}
