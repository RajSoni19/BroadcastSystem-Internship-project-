import React from 'react';

const ContactUsAddress = ({ img, title, details }) => {
  return (
    <div className="py-4 w-full">
      <div className="flex items-start gap-4">
        <div className=" mt-1">
          {/*-----------------------------------Location Icon-----------------------------------*/}
          <img src={img} alt="Location Icon" className="w-6 h-7 text-tertiary" /> 
        </div>

        {/*-----------------------------------Text section-----------------------------------*/}
        <div>
          <h1 className="text-[clamp(16px,2vw,18px)] font-semibold   text-tertiary">{title}</h1>
          <p className="text-black text-[clamp(14px,2vw,16px)] whitespace-pre-wrap">{details}</p>
        </div>
      </div>
    </div>
  );
}

export default ContactUsAddress;