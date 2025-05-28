import React from 'react'
import stop from '../../assets/images/stop.png'

const UnauthorizedAccess = () => {
  return (
    <div className='bg-white h-full w-full flex justify-center flex-col items-center gap-11'>
      <div className='mobile:h-[300px] mobile:w-[320px] 400:h-[400px] 400:w-[430px] laptop:h-[600px] laptop:w-[645px]'>
        <img src={stop} alt="Unauthorized" className='h-full w-full object-contain' />
      </div>
      <div>
        <div className='text-tertiary font-Montserrat mobile:text-[20px] 400:text-[24px] tablet:text-[36px] font-semibold text-center'>
          Unauthorized Access
        </div>
        <div className='flex gap-1 justify-center pt-4 text-center'>
          <p className='text-grey-font font-normal mobile:text-sm 400:text-base font-Montserrat'>Back to</p>
          <span className='text-tertiary font-Montserrat mobile:text-sm 400:text-base font-normal'>Sign In</span>
        </div>
      </div>
    </div>
  )
}

export default UnauthorizedAccess
