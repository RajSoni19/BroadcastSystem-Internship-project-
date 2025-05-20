import React from "react";
import eye from "../../../assets/icons/eye.png";
import edit from "../../../assets/icons/edit.png";
import delet from "../../../assets/icons/delet.png";

const Card = ({image,title,subtitle}) => {
  return (
     <div className="relative rounded-xl overflow-hidden shadow-md group border border-gray-300 bg-white font-Montserrat">
      {/* -----------------------------------------------Image--------------------------------------- */}
      <img
        src={image}
        alt={title}
        className="w-full h-[200px] object-cover p-4 border-xl border-litegray"
      />

      {/* ---------------------------------------------Content----------------------------------------- */}
      <div className="pl-4 pb-5">
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
        <p className="text-sm text-gray-500">{subtitle}</p>
      </div>

      {/* ---------------------------------------Hover Actions----------------------------------- */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-black/70 via-black/30 to-transparent rounded-xl flex items-end justify-end">
        <div className="flex gap-3 p-4">
          <div className="w-7 h-7 mt-2 rounded-full bg-white flex items-center justify-center">
            <img src={eye} alt="view" className="w-5 h-5" />
          </div>
          <div className="w-7 h-7 mt-2 rounded-full bg-white flex items-center justify-center">
            <img src={edit} alt="edit" className="w-5 h-5" />
          </div>
          <div className="w-7 h-7 mt-2 rounded-full bg-white flex items-center justify-center">
            <img src={delet} alt="delete" className="w-5 h-5" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Card

