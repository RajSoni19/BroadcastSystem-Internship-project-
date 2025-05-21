import React from 'react';

const DropDownViewBroadcast = ({ onRevokeClick ,onPermit}) => {
  return (
    <div className="absolute right-0 mt-2 w-56 bg-white border border-white rounded shadow z-50">
      <ul className="text-sm text-grey">
        <li
          className="px-3 bg-midblue text-black py-1 cursor-pointer"
          onClick={onRevokeClick}
        >
          Revoke Permission
        </li>


        <li className="px-3 py-1  bg-liteblue text-black  cursor-pointer"
        onClick={onPermit}
        >


          Update Broadcast Permission
        </li>
      </ul>
    </div>
  );
};

export default DropDownViewBroadcast;
