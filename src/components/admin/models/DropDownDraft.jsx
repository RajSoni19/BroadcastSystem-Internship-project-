import React from 'react';

{/*----------DropDownViewBroadcast: Dropdown menu for broadcast permission actions------*/}
const DropDownViewBroadcast = ({ onRevokeClick ,onPermit}) => {
  return (
    //{/*----------Dropdown container------*/}
    <div className="absolute right-0 mt-2 w-56 bg-white border border-white rounded shadow z-50">
      <ul className="text-sm text-grey">
        {/*----------Revoke Permission option------*/}
        <li
          className="px-3 bg-midblue text-black py-1 cursor-pointer"
          
        >
          Edit Message
        </li>
        {/*----------Update Broadcast Permission option------*/}
        <li className="px-3 py-1  bg-liteblue text-black  cursor-pointer"
        onClick={onPermit}
        >
          Edit Draft Name
        </li>
        <li className="px-3 py-1  bg-liteblue text-black  cursor-pointer"
        onClick={onPermit}
        >
          Delete Draf
        </li>
      </ul>
    </div>
  );
};

{/*----------Export DropDownViewBroadcast------*/}
export default DropDownViewBroadcast;
