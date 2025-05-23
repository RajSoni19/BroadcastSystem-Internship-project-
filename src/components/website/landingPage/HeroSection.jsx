import React from 'react'
import whietArrow from '../../../assets/icons/whiteArrow.svg'
import blueArrow from '../../../assets/icons/blueArrow.svg'
import MessageDetailsCard from '../../admin/dashboard/MessageDetailsCard'

const HeroSeection = () => {
  return (
    <>
    {/* // --------------------------------------main section-------------------------------------- */}
    <div className='relatitive h-[100vh] flex flex-col gap-[40px] bg-[url(/Users/yash/Documents/GitHub/uchatglobalfrontend/src/assets/images/heroBg.svg)] bg-no-repeat bg-cover'>
      <div className='w-full flex justify-center'>
        <div className="w-[calc(100%-576px)] pt-[70px]">
          <p className='font-Montserrat font-ml text-5xl text-center' >
              We provide the best customer engagement using the world’s most admired communications brand.
          </p>
        </div>
      </div>
      {/* -------------------------------------------buttons------------------------------------------------------ */}
          <div className='flex justify-center gap-[21px]'>
            <button className=' group bg-tertiary font-Montserrat rounded-[5px] flex items-center py-[13px] px-[32px] gap-[16px] border border-blue cursor-pointer'>
              <p className='text-white font-ml'>Get Started</p>
              <span className='transition-transform duration-750 group-hover:translate-x-4'>
              <img src={whietArrow}/>
              </span>
            </button>
            <button className='group font-Montserrat rounded-[5px] flex items-center  py-[13px] px-[32px] gap-[16px] border border-blue cursor-pointer'>
              <p className='text-blue font-ml'>See Pricing</p>
              <span className='transition-transform duration-750 group-hover:translate-x-4'>
              <img src={blueArrow}/>
              </span>
            </button>
            </div>
            {/* ---------------------------------------------main images------------------------------------------------- */}
            <div className ='absolute bottom-0 align-center w-full flex justify-center'>
              {/* <img src='src/assets/images/macbook.svg' alt='image'></img> */}
            {/* <img src='src/assets/images/sms.svg' alt='sms image' className='absolute bottom-0 '></img> */}
            
            <div className='absolute right-0 flex' >
              <MessageDetailsCard/>

            </div>
            </div>

    </div>
    </>
  )
}

export default HeroSeection
