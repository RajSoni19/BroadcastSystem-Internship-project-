import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

const ManageAdminPopup = ({ isOpen, onClose, onEnableAdmin , onDisableAdmin}) => {
  
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  if(!isOpen) return null;

  return (
    <div className="absolute right-0 z-10 w-[240px] rounded-md bg-white shadow-md" ref={menuRef}>
      
          <div className="py-1 text-sm text-black ">
            <div
              className="px-4 py-2  cursor-pointer bg-hoverblue"
            >
              View Dashboard
            </div>
            <div className='border border-popborder'/>

            <Link
              to="/admin/manage_users"
              className="block px-4 py-2 bg-tabrow  cursor-pointer"
              onClick={() => setIsOpen(false)} 
            >
              View Users
            </Link>

            <div className='border border-popborder'/>
            <div
              className="px-4 py-2 bg-tabrow cursor-pointer"
              onClick={onEnableAdmin}
            >
              Enable Admin
            </div>
            <div className='border border-popborder'/>
            <div
              className=" px-4 py-2 bg-tabrow cursor-pointer text-red"
              onClick={onDisableAdmin}
            >
              Disable Admin
            </div>
          </div>
        </div>
  );
};

export default ManageAdminPopup;
