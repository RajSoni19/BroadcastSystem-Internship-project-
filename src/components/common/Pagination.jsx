// import React from 'react'
// import smallarr from '../../assets/icons/rightarr.svg';
// import greatarr from '../../assets/icons/leftarr.svg';
// const Pagination = () => {
//   return (
//         <div className="flex font-Montserrat justify-between items-center mt-21 font-normal text-dgrey mobile:pl-3 mobile:pr-3 768:pl-6 768:pr-6 laptop:mb-14 mobile:mb-11">
//               <div className='text-[clamp(14px,2.1vw,16px)]' >Showing 1 to 5 of 5 entries</div>
//               <div className="flex items-center mobile:gap-2 tablet:gap-22px 1100:gap-32 text-base font-normal">
//                 <img src={greatarr} className="w-4 h-4 cursor-pointer" />
//                 <button className="w-6 h-6 rounded bg-tertiary text-white ">1</button>
//                 <button className="w-6 h-6 rounded hover:bg-gray  text-tertiary">2</button>
//                 <button className="w-6 h-6 rounded hover:bg-gray  text-tertiary">3</button>
//                 <span>...</span>
//                 <button className="w-6 h-6 rounded hover:bg-gray  text-tertiary">5</button>
//                 <img src={smallarr} className="w-4 h-4 cursor-pointer" />
//               </div>
//         </div>
//   );
// };

// export default Pagination;

import React from 'react';
import smallarr from '../../assets/icons/rightarr.svg';
import greatarr from '../../assets/icons/leftarr.svg';

const Pagination = ({ paginationData, onPageChange }) => {
    if (
    !paginationData ||
    typeof paginationData.current_page !== 'number' ||
    typeof paginationData.last_page !== 'number'
  ) {
    return null; // Or return a loading spinner or placeholder if desired
  }
  const {
current_page,
    last_page,
    from,
    to,
    total,
    previous,
    next,
  } = paginationData;

  // Create page buttons
  const getPages = () => {
    const pages = [];
    for (let i = 1; i <= last_page; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <div className="flex font-Montserrat justify-between items-center mt-21 font-normal text-dgrey mobile:pl-3 mobile:pr-3 768:pl-6 768:pr-6 laptop:mb-14 mobile:mb-11">
      <div className='text-[clamp(14px,2.1vw,16px)]'>
        Showing {from} to {to} of {total} entries
      </div>
      <div className="flex items-center mobile:gap-2 tablet:gap-22px 1100:gap-32 text-base font-normal">
        
        {/* Previous Arrow */}
        <img
          src={greatarr}
          className={`w-4 h-4 cursor-pointer ${!previous ? 'opacity-50 cursor-not-allowed' : ''}`}
          onClick={() => previous && onPageChange(current_page - 1)}
        />

        {/* Page Buttons */}
        {getPages().map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`w-6 h-6 rounded ${
              page === current_page ? 'bg-tertiary text-white' : 'hover:bg-gray text-tertiary'
            }`}
          >
            {page}
          </button>
        ))}

        {/* Next Arrow */}
        <img
          src={smallarr}
          className={`w-4 h-4 cursor-pointer ${!next ? 'opacity-50 cursor-not-allowed' : ''}`}
          onClick={() => next && onPageChange(current_page + 1)}
        />
      </div>
    </div>
  );
};

export default Pagination;
