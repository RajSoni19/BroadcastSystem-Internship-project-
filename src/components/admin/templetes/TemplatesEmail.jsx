import React from "react";
import Dropdown from "../../admin/Dropdown";
import Card from "./Card";
import CardGrid from "./CardGrid";
import Pagination from "../../common/Pagination";
// import Dropdown from "./Droupdown";

const TemplatesEmail = () => {
  return (
    //  -------------------------------Main Header--------------------------------
    <div className="h-full w-full font-Montserrat">
      <div className="pt-6 pb-4 font-medium">Templates</div>
      <div className="bg-white h-[calc(100%-18vh)] w-full pt-1 rounded-2xl overflow-scroll drop-shadow-[0_30px_50px_rgba(19,23,61,0.08)]">
        <div className="w-full h-[50px] mt-6 flex justify-between pl-5 pr-8">
          <div className="flex gap-5 w-full h-full mt-2">
           
            {/* ----------------------------------------Droup down-1----------------------------------------- */}
              <Dropdown
                title="Templatesets"
                options={["A", "B", "C", "D"]}
                placeholder="Email Template"
              />
            
            {/* ------------------------------------------------droup down-2---------------------------------------- */}
              <Dropdown
                title="Categories"
                options={["A", "B", "C", "D"]}
                placeholder="All"
              />
           
          </div>
      {/* ------------------------------------------------Two Buttons------------------------------------------------ */}
            <div className="gap-5 w-[60%] h-full flex justify-end mt-2">
              <button className="border bg-blue w-40 h-10 text-white font-bold text-[16px] rounded">
                <span className="text-[18px] leading-none">+</span> Add Category
              </button>
              <button className="border bg-blue w-40 h-10 text-white font-bold text-[16px] rounded">
                <span className="text-[18px] leading-none">+</span> Add Template
              </button>
            </div>
        
        </div> 

       {/* -----------------------------------------------Cards-------------------------------------------------------- */}
        <div><CardGrid/></div>
        {/* -----------------------------------------------Footer------------------------------------------------------- */}
        <div><Pagination/></div>
      </div>
    </div>
  );
}

export default TemplatesEmail;


 