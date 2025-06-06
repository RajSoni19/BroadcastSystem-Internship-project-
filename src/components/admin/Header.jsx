import React from 'react'
import arrow from '../../assets/icons/back.svg';
import { Link } from 'react-router-dom';

const Header = ({ left = "Manage Users", right = "Back" ,path="users" }) => {
    return (
        <>
                <div className="flex items-center justify-between mb-4 mt-8 mobile:px-4 laptop:px-0 tablet:px-8">
                <p className="font-medium text-black text-[clamp(18px,2.1vw,24px)]">{left}</p>
                <Link to={`/admin/${path}`}>
                <div className="flex items-center gap-2 cursor-pointer text-black">
                    <img src={arrow} alt="Back" />
                    <p className="text-[clamp(16px,2.1vw,18px)] font-medium">{right}</p>
                </div>
                </Link>
            </div>
        </>
    );
}

export default Header;