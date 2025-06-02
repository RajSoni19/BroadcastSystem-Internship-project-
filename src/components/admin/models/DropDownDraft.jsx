import React from 'react';
import { Link } from 'react-router-dom';

{/*-------------------------------------------------DropDownDraft: Dropdown menu for draft actions-----------------------------------------------------*/}
const DropDownDraft = ({ OnEditDraft }) => {
  return (
    //{/*---------------------------------------------------Dropdown container----------------------------------------*/}
    <div className="absolute right-0 mt-2 w-56 bg-white border border-white rounded shadow z-50">
      <ul className="text-sm text-grey">
        {/*------------------------------------------------------Edit Message option with Link to editing page----------------------------------------*/}
        <li className="px-3  bg-midblue text-black py-2 cursor-pointer">
          <Link to="/admin/mess_email">
            Edit Message
          </Link>
        </li>
        <div ></div>
        {/*------------------------------------------------------Edit Draft Name------------------------------------------------------*/}
        <li
          className="border-t  border-popborder px-3 py-2 bg-liteblue text-black cursor-pointer"
          onClick={OnEditDraft}
        >
          Edit Draft Name
        </li>
        {/*--------------------------------------------------------------Delete Draft----------------------------------------------------*/}
        <li className="border-t border-popborder px-3 py-2 bg-liteblue text-red cursor-pointer">
          Delete Draft
        </li>
      </ul>
    </div>
  );
};

{/*-----------------------------------------------------Export DropDownDraft------------------------------------------------------*/}
export default DropDownDraft;
