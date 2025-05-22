import React, { useState } from 'react';
import Dropdown from "../../admin/Dropdown";
import Card from "./Card";
import CardGrid from "./CardGrid";
import Pagination from "../../common/Pagination";
import add from "../../../assets/icons/add.svg";
import AddEmailTempletesPopup from "../popupbuttons/AddEmailTemplatesPopup";
import AddCategoryPop from '../popupbuttons/AddCategoryPopup';


const TemplatesEmail = () => {
   const [isModalOpen, setIsModalOpen] = useState(false);
   const [showPopup, setShowPopup] = useState(false);
  return (

<>
    {showPopup && <AddCategoryPop onClose={() => setShowPopup(false)} />}
    {isModalOpen && <AddEmailTempletesPopup onClose={() => setIsModalOpen(false)} />}
    <div className="h-full w-full font-Montserrat">
       {/* -------------------------------Main Header-------------------------------- */}
      <div className="pt-6 pb-4 font-medium text-2xl">Templates</div>
      <div className="bg-white h-[calc(100%-18vh)] w-full pt-1 rounded-2xl overflow-scroll drop-shadow-[0_30px_50px_rgba(19,23,61,0.08)]">
        <div className="flex flex-col gap-5">
          <div className="w-full flex justify-between pl-5 pr-8">
          <div className="flex gap-5 w-full h-full items-center pb-4 font-normal text-base font-Montserrat text-black">
            {/* ----------------------------------------Droup down-1----------------------------------------- */}
            <Dropdown
              label="Templatesets"
              options={["Email Template", "B", "C", "D"]}
            />

            {/* ------------------------------------------------droup down-2---------------------------------------- */}
            <Dropdown
              label="Categories"
              options={["All", "B", "C", "D"]}
            />
          </div>
          {/* ------------------------------------------------Two Buttons------------------------------------------------ */}
          <div className="gap-5 w-[60%] h-full flex justify-end mt-6">
            <button className="flex items-center gap-3 bg-tertiary w-45 h-10 text-white font-bold text-base rounded px-3"onClick={() => setShowPopup(true)} >
              <img src={add} alt="Add" className="h-5 w-5" />
              <span>Add Category</span>
            </button>
           
             

            <button className="flex items-center gap-3 bg-tertiary w-45 h-10 text-white font-bold text-base rounded px-3"onClick={() => setIsModalOpen(true)} >
              <img src={add} alt="Add" className="h-5 w-5" />
              <span>Add Template</span>
              
            </button>
            

 
          </div>
        </div>

       <div className="px-[24px] flex flex-col gap-10 pb-3">

         {/* -----------------------------------------------Cards-------------------------------------------------------- */}
          <CardGrid />
        {/* -----------------------------------------------Footer------------------------------------------------------- */}
          <Pagination />
       </div>
        </div>
      </div>
    </div>
</>
  );
}

export default TemplatesEmail;


// {showPopup && <AddCategoryPop onClose={() => setShowPopup(false)} />}