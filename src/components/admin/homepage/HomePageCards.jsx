import React from 'react';

export const HomePageCards = ({ imageSrc, title, description }) => {
  return (
    <li className='w-65 h-85 bg-white rounded-[10px] border-cardborder border-1'>
      <div>
        <div>
          <img src={imageSrc} alt={title} />
        </div>
        <div className='font-Montserrat p-2 py-4'>
          <p className='text-lg font-medium'>{title}</p>
          <p className='text-base text-graydot'>{description}</p>
        </div>
      </div>
    </li>
  );
};

export default HomePageCards;