  import React from "react";

const ActivityCard = ({ title, legends }) => {
  return (
    <div className="font-Montserrat  p-4 rounded  ">
      <div className="flex flex-wrap justify-center pb-8 space-x-2 text-lg ">
        {legends.map((legend, index) => (
          <div className="flex  items-center gap-2" key={index}>
            <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: legend.color }}
            ></span>
            <span>{legend.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityCard;
