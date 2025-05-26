import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const ManageUsersPopup = ({ isOpen, onClose, onEnableAdmin, onDisableAdmin, onChannelPermission }) => {

    return (

        <div
            className=" absolute right-0 z-10 w-[240px] rounded-md bg-white shadow-md "
        >
            {/*---------------------------------------------------------------------Popup options container---------------------------------------------*/}
            <div className="py-1 text-sm text-black">
                {/*---------------------------------------------------------------------View Dashboard option---------------------------------------------*/}
                <div className="px-4 py-2 cursor-pointer bg-hoverblue">View Dashboard</div>
                <div className="border border-popborder" />
                {/*---------------------------------------------------------------------View Permission option---------------------------------------------*/}
                <Link
                    to="/admin/manage_userbroadcast"
                    className="block px-4 py-2 bg-tabrow  cursor-pointer"
                    onClick={() => setisOpen(false)}
                >
                    View Permission
                </Link>
                <div className="border border-popborder" />
                {/*---------------------------------------------------------------------Broadcast Permission option---------------------------------------------*/}
                <Link
                    to="/admin/user_grant"
                    className="block px-4 py-2 bg-tabrow  cursor-pointer"
                    onClick={() => setisOpen(false)}
                >
                    Broadcast Permission
                </Link>
                <div className="border border-popborder" />
                {/*---------------------------------------------------------------------Channel Permission option---------------------------------------------*/}
                <div className="px-4 py-2 bg-tabrow cursor-pointer " onClick={onChannelPermission}>Channel Permission</div>
                <div className="border border-popborder" />
                {/*---------------------------------------------------------------------Enable Users option---------------------------------------------*/}
                <div className="px-4 py-2 bg-tabrow cursor-pointer" onClick={onEnableAdmin}>Enable Users</div>
                <div className="border border-popborder" />
                {/*---------------------------------------------------------------------Disable Users option---------------------------------------------*/}
                <div className="px-4 py-2 bg-tabrow cursor-pointer  text-red" onClick={onDisableAdmin}>Disable Users</div>
            </div>

        </div>
    );
};

export default ManageUsersPopup;
