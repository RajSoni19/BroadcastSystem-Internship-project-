import React from 'react'
import stop from '../../assets/images/stop.png'

const UnauthorizedAccess = () => {
  return (
    <div className='bg-white h-full w-full flex justify-center flex-col items-center gap-11'>
      <div className=' mobile:h-[350px] mobile:w-[375px] 400:h-[400px] 400:w-[430px] laptop:h-[600px] laptop:w-[645px]'> 
        <img src={stop} alt=""/>
      </div>
     <div>
         <div className='text-tertiary font-Montserrat tablet:text-[36px] mobile:text-[24px] font-semibold'> Unauthorized Access</div>
       <div className='flex gap-1 justify-center pt-4'><p className='font-grey-font font-normal text-base font-Montserrat'>Back to </p> <span className='text-tertiary font-Montserrat text0base font-normal'> Sign In</span></div>
     </div>
    </div>
  )
}

export default UnauthorizedAccess


