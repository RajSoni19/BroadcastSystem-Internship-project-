import React from 'react';
import Infoicon2 from '../../../assets/icons/Infoicon2.svg';


const TwoFactorAuthPopUp = ({onClose}) => {
  return (
    <div className='w-full h-screen inset-0 absolute z-50'>
      <div className='w-full h-full relative bg-black/20 flex justify-center items-center'>

       {/*------------------------------Main Container----------------------------*/}
        <div className='laptop:w-[40%] desktop:w-[32%] laptop:h-[220px] mobile:w-[70%] mobile:h-[270px] tablet:w-[50%] bg-white rounded-2xl p-6 flex flex-col justify-between '> 

          <div className='flex items-start gap-4 mb-[-80%]'> 
             {/*------------------------------Info image----------------------------*/}

            <img src={Infoicon2} className='w-8 h-8 '></img>

            <div className='flex flex-col gap-2'>
              <div className='font-Montserrat text-xl font-medium text-tertiary'>Information</div>
              <div className='font-Montserrat text-base text-black '>
                Your OTP has been sent to your mobile phone. Please enter the OTP below.
              </div>
            </div>
          </div>

           {/*------------------------------Button----------------------------*/}

          <div className='flex justify-center  tablet:pt-0'>
            <button className='text-white bg-tertiary text-lg px-5 py-1.5 font-medium font-Montserrat rounded' onClick={onClose}>OK</button> 
          </div>
        </div>
      </div>
    </div>
  );
};

export default TwoFactorAuthPopUp;