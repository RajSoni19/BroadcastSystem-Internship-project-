import React from 'react'
import stop from '../../assets/images/stop.png'

const UnauthorizedAccess = () => {
  return (
    <div className='bg-white h-full w-full flex justify-center flex-col items-center gap-11'>
      <div> 
        <img src={stop} alt=""/>
      </div>
     <div>
         <div className='text-tertiary font-Montserrat text-4xl font-semibold'> Unauthorized Access</div>
       <div className='flex gap-1 justify-center pt-4'><p className='font-grey-font font-normal text-base font-Montserrat'>Back to </p> <span className='text-tertiary font-Montserrat text0base font-normal'> Sign In</span></div>
     </div>
    </div>
  )
}

export default UnauthorizedAccess
