import React from "react";
import udarrow from "../../assets/icons/updown.svg";
import downarrow from '../../assets/icons/downarrow.svg'

const Filter = ({
  selected,
  setSelected,
  isOpen,
  setIsOpen,
  options,
  selected1,
  setSelected1,
  isOpen1,
  setIsOpen1,
}) => {
  return (
    <>
      <div className="flex items-center justify-between p-[1%] w-full">
        <div className="flex w-full tablet:flex-col mobile:flex-col  laptop:flex-row tablet:w-full   items-center gap-6">
          <div className="flex justify-center mobile:flex-col tablet:flex-row laptop:gap-6 tablet:gap-4  ">
            {/*----------------------Status----------------------*/}
            <fieldset className="relative rounded  pt-1 mobile:w-70 375:w-85 425:w-100 tablet:w-70 875:w-90 laptop:w-35 1100:w-45 1408:w-80 1732:w-120 font-Montserrat ">
              <label className="text-s text-gray-500 px-1">Status</label>
              <div
                onClick={() => setIsOpen(!isOpen)}
                className="px-4 py-2 cursor-pointer flex border rounded justify-between items-center border-bordercolor bg-white"
              >
                <span className="font-Montserrat text-grey-font">
                  {selected}
                </span>
                <img src={downarrow} alt="Toggle dropdown" className="w-3 h-3" />
              </div>

              {isOpen && (
                <ul className="absolute z-20 w-full bg-liteblue border border-liteblue rounded-md mt-1 shadow-md h-60 overflow-y-auto">
                  {options.map((option) => (
                    <li
                      key={option}
                      onClick={() => {
                        setSelected(option);
                        setIsOpen(false);
                      }}
                      className="px-4 py-2 hover:bg-hoverblue cursor-pointer text-sm font-Montserrat"
                    >
                      {option}
                    </li>
                  ))}
                </ul>
              )}
            </fieldset>

            {/*----------------------Submitted----------------------*/}
            <fieldset className="relative rounded pt-1 pb-2 mobile:w-70 375:w-85 425:w-100  tablet:w-70 875:w-90 laptop:w-35 1100:w-45 1408:w-80 1732:w-120 font-Montserrat">
              <label className="text-s text-gray-500 px-1">Submitted</label>
              <div
                onClick={() => setIsOpen1(!isOpen1)}
                className="px-4 py-2 cursor-pointer flex border rounded justify-between items-center border-bordercolor bg-white"
              >
                <span className="font-Montserrat text-grey-font">
                  {selected1}
                </span>
                <img src={downarrow} alt="Toggle dropdown" className="w-3 h-3" />
              </div>

              {isOpen1 && (
                <ul className="absolute z-20 w-full bg-liteblue border border-liteblue rounded-md mt-1 shadow-md h-60 overflow-y-auto">
                  {options.map((option) => (
                    <li
                      key={option}
                      onClick={() => {
                        setSelected1(option);
                        setIsOpen1(false);
                      }}
                      className="px-4 py-2 hover:bg-hoverblue cursor-pointer text-sm font-Montserrat"
                    >
                      {option}
                    </li>
                  ))}
                </ul>
              )}
            </fieldset>
          </div>

          <div className="flex items-center justify-center tablet:justify-end gap-5 laptop:gap-6 laptop:mt-[19.5px] font-Montserrat">
            {/*----------------------Apply Button----------------------*/}
            <button className="bg-tertiary border-tertiary border-1 text-white px-6 py-1.5  font-[700] rounded text-lg">
              Apply Filters
            </button>
            {/*----------------------Clear All Button----------------------*/}
            <button className="border-tertiary border-1 text-tertiary px-5 py-1.5  rounded text-lg">
              Clear
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Filter;
