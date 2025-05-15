import React from 'react';

const ContactUsAddress = ({ img, title, details }) => {
  return (
    <div className="p-4 w-full md:w-1/3">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 mt-1">
          {/*-----------------------------------Location Icon-----------------------------------*/}
          <img src={img} alt="Location Icon" className="w-6 h-7 text-tertiary" /> 
        </div>

        {/*-----------------------------------Text section-----------------------------------*/}
        <div>
          <h1 className="text-lg font-semibold   text-tertiary">{title}</h1>
          <p className="text-black text-[16px] whitespace-pre-wrap">{details}</p>
        </div>
      </div>
    </div>
  );
}

export default ContactUsAddress;