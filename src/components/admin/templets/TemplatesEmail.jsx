import React from "react";
import Dropdown from "./Droupdown";
import Card from "./Card";
import CardGrid from "./CardGrid";

function TemplatesEmail() {
  return (
    <div className="h-full w-full bg-amber-300">
      <div>Templates</div>
      <div className="bg-white h-full w-full">
        <div className="w-full h-[50px] bg-amber-700 mt-10 flex justify-between ">
          <div className="flex gap-20 w-full h-full bg-sky-400">
            <div className="flex gap-20 w-full h-full bg-red-400">
              <Dropdown
                title="Templatesets"
                options={["A", "B", "C", "D"]}
                placeholder="Email Template"
              />
            </div>
            <div className="flex gap-20 w-full h-full bg-green-400">
              <Dropdown
                title="Categories"
                options={["A", "B", "C", "D"]}
                placeholder="All"
              />
            </div>
          </div>

          <div className=" w-full h-full bg-sky-400">
            <div className="flex gap-20 w-full h-full bg-orange-400 flex justify-end">
              <button className="border bg-blue w-40 h-10  text-white font-bold text-[16px] rounded">
                <span className="text-[18px] leading-none">+</span> Add Category
              </button>
              <button className="border bg-blue w-[20%] h-10 text-white font-bold text-[16px] rounded">
                <span className="text-[18px] leading-none">+</span> Add Template
              </button>
            </div>
          </div>
        </div>
        <div><CardGrid/></div>
      </div>
    </div>
  );
}

export default TemplatesEmail;
