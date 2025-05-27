import React from 'react'
import smallarr from '../../assets/icons/rightarr.svg';
import greatarr from '../../assets/icons/leftarr.svg';
const Pagination = () => {
  return (
        <div className="flex font-Montserrat justify-between items-center mt-6  font-normal text-dgrey mobile:pb-11 tablet:pb-13 laptop:pb-15 mobile:pl-3 mobile:pr-3 768:pl-6 768:pr-6">
              <div className='text-[clamp(14px,2.1vw,16px)]' >Showing 1 to 5 of 5 entries</div>
              <div className="flex items-center mobile:gap-2 tablet:gap-22px 1100:gap-32 text-base font-normal">
                <img src={greatarr} className="w-4 h-4 cursor-pointer" />
                <button className="w-6 h-6 rounded bg-tertiary text-white ">1</button>
                <button className="w-6 h-6 rounded hover:bg-gray  text-tertiary">2</button>
                <button className="w-6 h-6 rounded hover:bg-gray  text-tertiary">3</button>
                <span>...</span>
                <button className="w-6 h-6 rounded hover:bg-gray  text-tertiary">5</button>
                <img src={smallarr} className="w-4 h-4 cursor-pointer" />
              </div>
        </div>
  );
};

export default Pagination;
