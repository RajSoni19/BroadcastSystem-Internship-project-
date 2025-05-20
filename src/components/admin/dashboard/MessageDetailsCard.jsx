import React from 'react';
import ChatIcon from '../../../assets/icons/ChatIcon.svg'

const MessageDetailsCard = ({
  title = "Total Messages",
  value = 56,
  bgcolor
  
}) => {
  return (
    <div className="font-Montserrat bg-gradient-to-br from-[#456AB3] to-[#007FFF] `${bgcolor}` rounded-lg p-4 text-white flex items-center justify-between w-[300px] h-[150px] ">
      
      
      <div className="flex flex-col justify-between h-full">
        
         <img src={ChatIcon} alt="chaticon" className='object-scale-down flex justify-start h-[90px] w-[100px]'/>
        <span className="text-lg font-medium">{title}</span>
      </div>

      
      <div className="relative pr-[68px] pt-[55px]">
       

        <div className="absolute inset-0 flex items-center justify-center text-xl font-bold">
          {value}
        </div>
      </div>
    </div>
  );
};

export default MessageDetailsCard;
