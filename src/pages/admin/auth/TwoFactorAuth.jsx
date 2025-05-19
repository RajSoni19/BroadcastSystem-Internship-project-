import React from 'react'
import img from '../../../assets/images/authimg.png'
import circlebig from "../../../assets/images/circle1.png"
import circlesmall from "../../../assets/images/circle2.png"

const TwoFactorAuth = () => {
  return (
    <>
      <div className='w-full h-screen bg-white relative overflow-hidden'>      
        <div className='flex justify-between z-0'>
          <img src={circlesmall}  className='w-[7%] h-[7%] rotate-90 ml-10 mt-[-110px]' />
          <img src={circlesmall}  className='w-[7%] h-[7%] rotate-90 mr-[40px] mt-[-110px]' />
          
        </div>
        <div className='z-0'>
          <img src={circlebig}  className='rotate-180 mt-[20%]' />
        </div>

        <div className='flex flex-col items-center justify-center h-[95%] mt-[-15%] px-6 z-10'>

          <div className=' w-full space-y-6 mt-[-85%] ml-[50%]'>
            <div className='flex justify-center flex-col'>
              <p className='text-2xl font-semibold'>Secure your account with two-factor authentication</p>
              <p className='text-sm text-gray-600 mt-2'>Enter a mobile phone you would like to use for SMS verification.</p>
            </div>

            <div className='space-y-2'>
              <label className='block text-sm font-medium text-gray-700'>Mobile No.</label>
              <div className='flex flex-col gap-4'>
                <input 
                type='number' 
                className='w-[30%] border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500' 
                placeholder='+1'
              />
              <button className='w-[10%] bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700'>Send Code via SMS</button>

              </div>
            </div>
          </div>
        </div>

        <div className=' w-full flex justify-end z-10 mt-[-60%] ml-[-5%]'>
            <img src={img} alt='' className='w-120 h-120' />
            </div>
        <div>
          <img src={circlesmall}  className='w-[7%] h-[7%] rotate-90 mt-[-0px] ml-10' />
        </div>
      </div>
    </>
  )
}

export default TwoFactorAuth
