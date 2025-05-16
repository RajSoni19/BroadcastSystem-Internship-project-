import React from 'react'
import smallarr from '../../assets/icons/rightarr.svg';
import greatarr from '../../assets/icons/leftarr.svg';
const Pagination = () => {
  return (
        <div className="flex justify-between items-center mt-6 text-sm text-gray-600">
              <div>Showing 1 to 5 of 5 entries</div>
              <div className="flex items-center gap-2">
                <img src={greatarr} className="w-4 h-4 cursor-pointer" />
                <button className="w-6 h-6 rounded bg-blue-600 text-white text-sm">1</button>
                <button className="w-6 h-6 rounded hover:bg-gray-200 text-sm">2</button>
                <button className="w-6 h-6 rounded hover:bg-gray-200 text-sm">3</button>
                <span>...</span>
                <button className="w-6 h-6 rounded hover:bg-gray-200 text-sm">5</button>
                <img src={smallarr} className="w-4 h-4 cursor-pointer" />
              </div>
            </div>
  );
};

export default Pagination;
