import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const ManageUsersPopup = ({ isOpen, onClose , onEnableAdmin , onDisableAdmin , onChannelPermission }) => {
    const popupRef = useRef(null);
    //   const [issOpen, setIssOpen] = useState(false);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                popupRef.current &&
                !popupRef.current.contains(event.target)
            ) {
                onClose();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [onClose]);

    // if (!isOpen) return null;

    return (

        <div
            ref={popupRef}
            className=" absolute right-0 z-10 w-[240px] rounded-md bg-white shadow-md"
        >
            <div className="py-1 text-sm text-black">
                <div className="px-4 py-2 cursor-pointer bg-hoverblue">View Dashboard</div>
                <div className="border border-popborder" />
                <Link
                    to="/admin/manage_userbroadcast"
                    className="block px-4 py-2 bg-tabrow  cursor-pointer"
                    onClick={() => setisOpen(false)}
                >
                    View Permission
                </Link>
                
                <div className="border border-popborder" />
                <Link
                    to="/admin/user_grant"
                    className="block px-4 py-2 bg-tabrow  cursor-pointer"
                    onClick={() => setisOpen(false)}
                >
                    Broadcast Permission
                </Link>
                <div className="border border-popborder" />
                <div className="px-4 py-2 bg-tabrow cursor-pointer " onClick={onChannelPermission}>Channel Permission</div>
                <div className="border border-popborder" />
                <div className="px-4 py-2 bg-tabrow cursor-pointer" ref={popupRef} onClick={onEnableAdmin}>Enable Users</div>
                <div className="border border-popborder" />
                <div className="px-4 py-2 bg-tabrow cursor-pointer  text-red" onClick={onDisableAdmin}>Disable Users</div>
            </div>

        </div>
    );
};

export default ManageUsersPopup;
