import React from 'react'

const Pagination = () => {
  return (
    <div className="flex items-center justify-between px-4 py-3">
      {/* -------------------------------------------Left Text-------------------------- */}
      <div className="text-[16px] text-graypagination font-family-montserrat" >

        Showing 1 to 5 of 5 entries
      </div>

      {/* -------------------------------------------Pagination----------------------------- */}
      <div className="flex items-center gap-[31.83px] font-family-montserrat">
        <button className="text-blue  ">
            &lt;
        </button>
        <button className="bg-blue text-white px-[9px] py-[1px] rounded">1</button>
        <button className="text-blue ">2</button>
        <button className="text-blue ">3</button>
        <span className="text-blue">...</span>
        <button className="text-blue">5</button>
        <button className="text-blue ">
            &gt;
        </button>
      </div>
    </div>
  );
};

export default Pagination;
