import React from 'react'
import UChatGlobal from '../../assets/icons/UChatGlobal.png'
import bellicon from '../../assets/icons/bellicon.png'
import ProfileImage from '../../assets/icons/ProfileImage.png'
import uchatLogo from '../../assets/icons/uchatLogo.png'
function Parent() {
  return (
    <>
    <div className='w-full flex h-[100vh]'>
        <div className='w-[325px] flex flex-col items-center  bg-gradient-to-b from-[#00DCF0] to-[#3221A1]'>
            <img src={uchatLogo} className='w-[91px] h-[98px]' />
            <div>
              <img  />
              <p></p>
            </div>
        </div>
        <div className='flex-1 flex flex-col'>
          <div className='h-[100px] py-[18px] w-full bg-white flex justify-center items-center'>
            <div className='w-[90%] flex justify-between'>
                <div></div>
                <div className='flex items-center'>
                  <img src={UChatGlobal} />
                </div>
                <div className='flex items-center'>
                  <img src={bellicon} className='h-[30px] w-[30px]' />
                  <img src={ProfileImage} />
                  <div>
                    <p>Tiana Levin</p>
                    <p>Super Admin</p>
                    <p>ID: 1234</p>
                  </div>
                </div>
            </div>  
          </div>
            <div className='overflow-auto'></div>
        </div>
    </div>
    </>
  )
}

export default Parent