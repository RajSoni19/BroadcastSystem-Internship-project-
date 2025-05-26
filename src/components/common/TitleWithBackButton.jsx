import React from 'react';
import LeftarrowBackButton from '../../assets/icons/LeftarrowBackButton.svg';

const TitleWithBackButton = ({title}) => {
  return (
    <>
    <div className='w-full'>
        <ul className="flex justify-between  font-Montserrat font-medium text-2xl">
            <li>{title}</li>
            <li>
                <button className="text-lg flex gap-2 w-full cursor-pointer"> <img src={LeftarrowBackButton} className="w-2 h-3 mt-2"></img>Back</button>
            </li>
        </ul>
    </div>
    </>
  )
}

export default TitleWithBackButton;
