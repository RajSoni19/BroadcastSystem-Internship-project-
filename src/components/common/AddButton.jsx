// import React, { useState,useEffect,useRef } from 'react'
import React from 'react'
import Plusicon from '../../assets/icons/Plus.svg'
import { Link } from 'react-router-dom'

const AddButton = ({content,to,onClick}) => {
//     const modalRef = useRef(null);
// useEffect(() => {

// const handleClickOutside = (event) => {
// if (modalRef.current && !modalRef.current.contains(event.target)) {
// onClose();
// }
// };
// document.addEventListener("mousedown", handleClickOutside);
// return () => {
// document.removeEventListener("mousedown", handleClickOutside);
// };
// }, [onClose]);

    return (
        <div className='font-Montserrat'>
            <button onClick={onClick} className="border bg-blue-600 px-6 py-2.5 text-white text-[16px] rounded-lg flex"  >
                
                <Link to={to} className="flex">
                <img src={Plusicon} alt='plus' className=' pr-5 ' />
                {content}
                </Link>
            </button>
        </div>
    )
}

export default AddButton
