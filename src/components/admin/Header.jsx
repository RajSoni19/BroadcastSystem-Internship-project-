import React from 'react'
import arrow from '../../assets/icons/back.svg';

const Header = ({ left = "Manage Users", right = "Back" }) => {
    return (
        <>
            <div className="flex items-center justify-between mb-4 mt-8 font-Montserrat">
                <p className="text-2xl font-medium text-black">{left}</p>
                <div className="flex items-center gap-2 cursor-pointer text-black">
                    <img src={arrow} alt="Back" />
                    <p className="text-lg font-medium">{right}</p>
                </div>
            </div>
        </>
    );
}

export default Header;