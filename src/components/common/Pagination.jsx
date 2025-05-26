import React from 'react'
import smallarr from '../../assets/icons/rightarr.svg';
import greatarr from '../../assets/icons/leftarr.svg';
const Pagination = () => {
  return (
        <div className="flex font-Montserrat justify-between items-center mt-6 text-base font-normal text-dgrey pb-24 pl-6 pr-6">
              <div>Showing 1 to 5 of 5 entries</div>
              <div className="flex items-center gap-6 text-base font-normal">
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
