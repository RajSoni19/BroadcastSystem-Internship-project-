import React from 'react';
import Leftarrow from '../../assets/images/Leftarrow.png';

const TitleWithBackButton = ({title}) => {
  return (
    <>
    <div className=''>
        <ul className="flex justify-between gap-130 font-Montserrat font-[500] text-2xl">
            <li>{title}</li>
            <li>
                <button className="text-lg flex gap-5 w-full cursor-pointer"> <img src={Leftarrow} className="w-2 h-3 mt-2"></img>Back</button>
            </li>
        </ul>
    </div>
    </>
  )
}

export default TitleWithBackButton;
