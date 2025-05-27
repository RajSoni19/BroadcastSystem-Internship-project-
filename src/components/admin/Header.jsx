import React from 'react'
import arrow from '../../assets/icons/back.svg';
import { Link } from 'react-router-dom';

const header = ({ left = "Manage Users", right = "Back" ,path="users" }) => {
    return (
        <>
                <div className="flex items-center justify-between mb-4 mt-[40px]">
                <p className="text-2xl font-medium text-black">{left}</p>
                <Link to={`/admin/${path}`}>
                <div className="flex items-center gap-2 cursor-pointer text-black">
                    <img src={arrow} alt="Back" />
                    <p className="text-lg font-medium">{right}</p>
                </div>
                </Link>
            </div>
        </>
    );
}

export default header;