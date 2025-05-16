import React from 'react'
import arrow from '../../assets/icons/Vector.svg';

const Header = ({left="Manage Users",right="Back"}) => {
  return (
    <>
        <div className="flex items-center justify-between mb-4">
                        <p className="text-xl font-medium text-black">{left}</p>
                        <div className="flex items-center gap-2 cursor-pointer text-tertiary">
                          <img src={arrow} alt="Back" />
                          <p className="text-sm font-medium">{right}</p>
                        </div>
          </div>
    </>
  );
}

export default Header;